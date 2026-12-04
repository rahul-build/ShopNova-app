# ShopNova Application

A three-tier application deployed on AWS EKS using DevOps automation.

## Technology Stack

- Frontend: React
- Backend: Python FastAPI
- Database: PostgreSQL 18
- Containerization: Docker, Docker Compose
- CI/CD: GitHub Actions
- Security: Trivy
- Container Registry: Docker Hub
- Orchestration: Kubernetes (AWS EKS)
- GitOps: ArgoCD
- Monitoring: Prometheus and Grafana
- Infrastructure as Code: Terraform

## Architecture

React Frontend
       |
       v
FastAPI Backend
       |
       v
PostgreSQL Database

## Repository Structure

- backend/: FastAPI application and Dockerfile
- frontend/: React application and Dockerfile
- database/: PostgreSQL initialization scripts
- .github/workflows/: CI/CD pipeline
- compose.yaml: Local multi-container deployment

## Local Development

Create a `.env` file:

    DB_PASSWORD=your-database-password

Start the application:

    docker compose up -d

Check containers:

    docker compose ps

Access:
- Frontend: http://localhost:8080
- Backend: http://localhost:8000
- API documentation: http://localhost:8000/docs

Stop containers:

    docker compose down

## Backend Health Endpoints

- `/health/live`: Application liveness
- `/health/ready`: Database readiness
- `/metrics`: Prometheus metrics

## CI/CD Pipeline

GitHub Actions performs:

1. Frontend dependency installation.
2. Frontend linting and build.
3. Backend dependency installation and validation.
4. Trivy filesystem vulnerability scanning.
5. Trivy secret scanning.
6. Docker image builds.
7. Trivy image scanning.
8. Docker Hub image publishing.
9. GitOps repository image-tag updates.

Images use immutable Git commit SHA tags.

## GitOps Deployment

The ShopNova-gitops repository manages Kubernetes deployment manifests.

ArgoCD monitors Git changes and automatically deploys updated application images to AWS EKS.

## Observability

Prometheus collects infrastructure and application metrics.

Grafana provides dashboards for:

- HTTP request counts and rates
- Backend availability
- HTTP status codes
- HTTP 5xx errors
- P95 request latency

## Security Practices

- Non-root container execution
- Multi-stage Docker builds
- Trivy vulnerability scanning
- Secret scanning
- Credentials excluded from Git
- Immutable Docker image tags

## Project Scope

The application is intentionally minimal. The primary focus is DevOps engineering: infrastructure automation, containerization, CI/CD, Kubernetes, GitOps, security and observability.

This is a production-style DevOps learning project, not a fully production-hardened commercial platform.