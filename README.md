# JobTrail

A full-stack job application management platform designed
to help job seekers organize, track, and manage their
job applications.

## Project Status

Currently under development.

## Planned Technology Stack

- Frontend: Next.js, TypeScript, Tailwind CSS
- Backend: Express.js, TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Validation: Zod
- Package Manager: pnpm
- Containerization: Docker and Docker Compose
- CI/CD: GitHub Actions
- Project Management: Jira

## Documentation

- [Project Requirements](docs/requirements.md)
- [Contributing Guidelines](CONTRIBUTING.md)
- [Environment Configuration](docs/environment.md)

## Project Structure

```text
jobtrail/
├── apps/
│   ├── frontend/       # Next.js frontend
│   └── backend/        # Express.js backend
├── packages/
│   └── shared/         # Shared types, schemas and utilities
├── docs/               # Project documentation
├── .gitignore
├── CONTRIBUTING.md
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── README.md
```

## Prerequisites

- Node.js >= 22.18.0
- pnpm 12.31.0
- Git

## Getting Started

Clone the repository:

```bash
git clone https://github.com/WH2710/jobtrail.git
cd jobtrail
```

Install workspace dependencies:

```bash
pnpm install
```

Verify workspace packages:

```bash
pnpm -r list --depth -1
```

## Workspace Packages

| Package            | Purpose                             |
| ------------------ | ----------------------------------- |
| @jobtrail/frontend | Frontend web application            |
| @jobtrail/backend  | Backend REST API                    |
| @jobtrail/shared   | Shared types, schemas and utilities |
