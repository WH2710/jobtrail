# Environment Configuration

## 1. Overview

JobTrail uses environment variables to separate application
configuration from source code.

This allows the application to run across development,
testing, staging and production environments without
hardcoding environment-specific values.

## 2. Local Setup

Create a local environment file from the template.

### Windows PowerShell

```powershell
Copy-Item .env.example .env
```

### Linux and macOS

```bash
cp .env.example .env
```

Replace placeholder credentials with your own local
development credentials.

Never commit the .env file to version control.

## 3. Environment Variables

### Application

| Variable | Default     | Description                     |
| -------- | ----------- | ------------------------------- |
| NODE_ENV | development | Application runtime environment |

### Frontend

| Variable            | Default               | Description            |
| ------------------- | --------------------- | ---------------------- |
| FRONTEND_PORT       | 3000                  | Frontend host port     |
| NEXT_PUBLIC_API_URL | http://localhost:4000 | Public backend API URL |

### Backend

| Variable     | Default | Description       |
| ------------ | ------- | ----------------- |
| BACKEND_PORT | 4000    | Backend host port |

### PostgreSQL

| Variable          | Example                     | Description               |
| ----------------- | --------------------------- | ------------------------- |
| POSTGRES_HOST     | postgres                    | Database service hostname |
| POSTGRES_PORT     | 5432                        | Database port             |
| POSTGRES_DB       | jobtrail_dev                | Database name             |
| POSTGRES_USER     | jobtrail_user               | Database username         |
| POSTGRES_PASSWORD | replace_with_local_password | Database password         |

## 4. Service Configuration

Docker Compose will use the root .env file for variable
substitution and explicitly pass configuration to each service.

| Service    | Configuration                                      |
| ---------- | -------------------------------------------------- |
| Frontend   | Public API URL and frontend port                   |
| Backend    | Runtime environment, port and database credentials |
| PostgreSQL | Database name, username and password               |

The backend reads PORT from its process environment.
Docker Compose will map the backend host port to the
container's listening port.

NEXT_PUBLIC_API_URL must be available when building
the frontend for browser use.

## 5. Database Hostname

When running inside Docker Compose, the backend will
connect to PostgreSQL using its service name.

```dotenv
POSTGRES_HOST=postgres
```

When running the backend directly on the host machine
with PostgreSQL exposed locally, use:

```dotenv
POSTGRES_HOST=localhost
```

## 6. Security Practices

- Never commit actual credentials.
- Keep placeholder values in .env.example.
- Never expose database credentials to the frontend.
- Never prefix secrets with NEXT_PUBLIC_.
- Exclude local environment files from Docker build contexts.
- Use separate credentials for each environment.
- Avoid logging sensitive environment variables.

## 7. Future Secret Management

Future deployment environments may integrate centralized
secret management using HashiCorp Vault.

Potential capabilities include:

- Centralized secret storage.
- Dynamic database credentials.
- Automatic credential rotation.
- Access control policies.
- Secret access auditing.
- Runtime secret injection.

Application configuration should remain independent
of the underlying secret storage provider.
