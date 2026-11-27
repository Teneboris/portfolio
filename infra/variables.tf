variable "aws_region" {
  description = "Region für S3, Lambda und Bedrock (Nova Lite EU-Profil verlangt eine EU-Region)."
  type        = string
  default     = "eu-central-1"
}

variable "project_name" {
  description = "Präfix für Ressourcennamen."
  type        = string
  default     = "portfolio"
}

variable "github_repository" {
  description = "GitHub-Repository im Format owner/name. Nur dieses Repository darf deployen."
  type        = string
  default     = "Teneboris/portfolio"
}

variable "github_owner_id" {
  description = "Numerische ID des GitHub-Owners (https://api.github.com/repos/OWNER/NAME -> owner.id). Für das neue OIDC-sub-Format."
  type        = string
  default     = "26570443"
}

variable "github_repository_id" {
  description = "Numerische ID des Repositorys (https://api.github.com/repos/OWNER/NAME -> id). Für das neue OIDC-sub-Format."
  type        = string
  default     = "1474633326"
}

variable "github_branch" {
  description = "Nur Workflows auf diesem Branch dürfen deployen."
  type        = string
  default     = "main"
}

variable "create_github_oidc_provider" {
  description = "false setzen, falls im AWS-Konto bereits ein OIDC-Provider für token.actions.githubusercontent.com existiert (pro Konto nur einer erlaubt)."
  type        = bool
  default     = true
}

variable "bedrock_model_id" {
  description = "Bedrock Inference-Profile-ID, die die Lambda aufruft."
  type        = string
  default     = "eu.amazon.nova-lite-v1:0"
}

variable "bedrock_foundation_model_id" {
  description = "Zugrunde liegendes Foundation Model (für die IAM-Policy des EU-Profils)."
  type        = string
  default     = "amazon.nova-lite-v1:0"
}

variable "lambda_memory_mb" {
  description = "Arbeitsspeicher der Chat-Lambda."
  type        = number
  default     = 512
}

variable "lambda_timeout_seconds" {
  description = "Zeitlimit der Chat-Lambda (Antworten werden gestreamt)."
  type        = number
  default     = 30
}

variable "log_retention_days" {
  description = "Aufbewahrung der Lambda-Logs in CloudWatch."
  type        = number
  default     = 30
}

variable "cloudfront_price_class" {
  description = "PriceClass_100 = Europa und Nordamerika (günstigste Stufe)."
  type        = string
  default     = "PriceClass_100"
}
