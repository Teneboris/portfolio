# ---------------------------------------------------------------------------
# Chat-Backend: Lambda mit Function URL (Response-Streaming) hinter CloudFront
# ---------------------------------------------------------------------------

# Geheimnis, das CloudFront als Header mitschickt. Die Lambda lehnt Aufrufe ohne dieses
# Geheimnis ab, damit niemand die Function URL an CloudFront vorbei benutzt.
resource "random_password" "origin_verify" {
  length  = 48
  special = false
}

data "aws_iam_policy_document" "lambda_assume" {
  statement {
    actions = ["sts:AssumeRole"]
    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "chat" {
  name               = "${local.name}-chat-lambda"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume.json
}

resource "aws_iam_role_policy_attachment" "chat_logs" {
  role       = aws_iam_role.chat.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

# Minimale Rechte: nur dieses eine Modell. Das EU-Profil verteilt Anfragen auf EU-Regionen,
# daher muss das Foundation Model in allen Regionen erlaubt sein.
data "aws_iam_policy_document" "chat_bedrock" {
  statement {
    sid     = "InvokeSingleModel"
    actions = ["bedrock:InvokeModel", "bedrock:InvokeModelWithResponseStream"]
    resources = [
      "arn:aws:bedrock:${var.aws_region}:${data.aws_caller_identity.current.account_id}:inference-profile/${var.bedrock_model_id}",
      "arn:aws:bedrock:*::foundation-model/${var.bedrock_foundation_model_id}",
    ]
  }
}

resource "aws_iam_role_policy" "chat_bedrock" {
  name   = "bedrock-invoke"
  role   = aws_iam_role.chat.id
  policy = data.aws_iam_policy_document.chat_bedrock.json
}

resource "aws_cloudwatch_log_group" "chat" {
  name              = "/aws/lambda/${local.name}-chat"
  retention_in_days = var.log_retention_days
}

# Voraussetzung: `npm run build:lambda` (erzeugt backend/dist/index.mjs).
data "archive_file" "chat" {
  type        = "zip"
  source_file = "${path.module}/../backend/dist/index.mjs"
  output_path = "${path.module}/.build/chat.zip"
}

resource "aws_lambda_function" "chat" {
  function_name    = "${local.name}-chat"
  role             = aws_iam_role.chat.arn
  runtime          = "nodejs22.x"
  handler          = "index.handler"
  architectures    = ["arm64"]
  memory_size      = var.lambda_memory_mb
  timeout          = var.lambda_timeout_seconds
  filename         = data.archive_file.chat.output_path
  source_code_hash = data.archive_file.chat.output_base64sha256

  environment {
    variables = {
      ORIGIN_VERIFY_SECRET = random_password.origin_verify.result
      BEDROCK_MODEL_ID     = var.bedrock_model_id
    }
  }

  # Den Code aktualisiert danach die GitHub-Actions-Pipeline (aws lambda update-function-code).
  lifecycle {
    ignore_changes = [filename, source_code_hash]
  }

  depends_on = [aws_cloudwatch_log_group.chat, aws_iam_role_policy_attachment.chat_logs]
}

# authorization_type NONE: Der Provider legt die nötigen Lambda-Berechtigungen
# (lambda:InvokeFunctionUrl und lambda:InvokeFunction) selbst an. Geschützt wird
# der Zugriff durch das Origin-Geheimnis (siehe lambda.tf oben und backend/lambda.ts).
resource "aws_lambda_function_url" "chat" {
  function_name      = aws_lambda_function.chat.function_name
  authorization_type = "NONE"
  invoke_mode        = "RESPONSE_STREAM"
}
