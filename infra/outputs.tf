output "site_url" {
  description = "Adresse der Seite (als GitHub-Variable SITE_URL verwenden)."
  value       = "https://${aws_cloudfront_distribution.site.domain_name}"
}

output "bucket_name" {
  description = "S3-Bucket (GitHub-Variable S3_BUCKET)."
  value       = aws_s3_bucket.site.bucket
}

output "cloudfront_distribution_id" {
  description = "CloudFront-ID (GitHub-Variable CLOUDFRONT_DISTRIBUTION_ID)."
  value       = aws_cloudfront_distribution.site.id
}

output "lambda_function_name" {
  description = "Name der Chat-Lambda (GitHub-Variable LAMBDA_FUNCTION_NAME)."
  value       = aws_lambda_function.chat.function_name
}

output "github_deploy_role_arn" {
  description = "IAM-Rolle für GitHub Actions (GitHub-Variable AWS_ROLE_ARN)."
  value       = aws_iam_role.github_deploy.arn
}

output "aws_region" {
  description = "Region (GitHub-Variable AWS_REGION)."
  value       = var.aws_region
}
