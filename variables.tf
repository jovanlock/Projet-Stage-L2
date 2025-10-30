variable "postgres_user" {
  description = "Nom d'utilisateur PostgreSQL"
  type        = string
  default     = "postgres"
}

variable "postgres_password" {
  description = "Mot de passe PostgreSQL"
  type        = string
  default     = "postgres123"
  sensitive   = true
}

variable "postgres_db" {
  description = "Nom de la base de données"
  type        = string
  default     = "entreprise"
}

variable "backend_port" {
  description = "Port externe pour le backend"
  type        = number
  default     = 5000
}

variable "frontend_port" {
  description = "Port externe pour le frontend"
  type        = number
  default     = 3000
}

variable "postgres_port" {
  description = "Port externe pour PostgreSQL"
  type        = number
  default     = 5432
}

variable "network_name" {
  description = "Nom du réseau Docker"
  type        = string
  default     = "stagiaires_network"
}

variable "environment" {
  description = "Environnement de déploiement"
  type        = string
  default     = "development"
}
