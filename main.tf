terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {
  host = "unix:///var/run/docker.sock"
}

# Réseau Docker pour la communication entre conteneurs
resource "docker_network" "app_network" {
  name = "stagiaires_network"
  driver = "bridge"
}

# Volume pour la persistance des données PostgreSQL
resource "docker_volume" "postgres_data" {
  name = "postgres_data"
}

# Conteneur PostgreSQL
resource "docker_image" "postgres" {
  name = "postgres:15-alpine"
}

resource "docker_container" "postgres" {
  name  = "postgres_db"
  image = docker_image.postgres.image_id

  env = [
    "POSTGRES_USER=postgres",
    "POSTGRES_PASSWORD=postgres123",
    "POSTGRES_DB=entreprise"
  ]

  ports {
    internal = 5432
    external = 5432
  }

  volumes {
    volume_name    = docker_volume.postgres_data.name
    container_path = "/var/lib/postgresql/data"
  }

  volumes {
    host_path      = "/home/jo/projetTerraform/react-nodes/init.sql"
    container_path = "/docker-entrypoint-initdb.d/init.sql"
    read_only      = true
  }

  networks_advanced {
    name = docker_network.app_network.name
  }

  healthcheck {
    test     = ["CMD-SHELL", "pg_isready -U postgres"]
    interval = "10s"
    timeout  = "5s"
    retries  = 5
  }

  restart = "unless-stopped"
}

# Build de l'image Backend
resource "docker_image" "backend" {
  name = "stagiaires-backend:latest"
  build {
    context    = "./backend"
    dockerfile = "Dockerfile"
  }
  triggers = {
    dir_sha1 = sha1(join("", [for f in fileset(path.module, "backend/**") : filesha1(f)]))
  }
}

# Conteneur Backend (Node.js + Express)
resource "docker_container" "backend" {
  name  = "backend_api"
  image = docker_image.backend.image_id

  env = [
    "DB_HOST=postgres_db",
    "DB_USER=postgres",
    "DB_PASS=postgres123",
    "DB_NAME=entreprise",
    "DB_PORT=5432",
    "PORT=5000"
  ]

  ports {
    internal = 5000
    external = 5000
  }

  networks_advanced {
    name = docker_network.app_network.name
  }

  depends_on = [docker_container.postgres]

  restart = "unless-stopped"
}

# Build de l'image Frontend
resource "docker_image" "frontend" {
  name = "stagiaires-frontend:latest"
  build {
    context    = "./frontend"
    dockerfile = "Dockerfile"
  }
  triggers = {
    dir_sha1 = sha1(join("", [for f in fileset(path.module, "frontend/**") : filesha1(f)]))
  }
}

# Conteneur Frontend (React + NGINX)
resource "docker_container" "frontend" {
  name  = "frontend_web"
  image = docker_image.frontend.image_id

  ports {
    internal = 80
    external = 3000
  }

  networks_advanced {
    name = docker_network.app_network.name
  }

  depends_on = [docker_container.backend]

  restart = "unless-stopped"
}

# Outputs pour afficher les informations importantes
output "frontend_url" {
  value       = "http://localhost:3000"
  description = "URL d'accès au frontend"
}

output "backend_url" {
  value       = "http://localhost:5000"
  description = "URL d'accès au backend API"
}

output "postgres_connection" {
  value       = "postgresql://postgres:postgres123@localhost:5432/entreprise"
  description = "Chaîne de connexion PostgreSQL"
  sensitive   = true
}

output "network_name" {
  value       = docker_network.app_network.name
  description = "Nom du réseau Docker créé"
}
