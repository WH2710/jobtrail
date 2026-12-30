# Stage 1: Base environment
FROM node:22-bookworm-slim AS base

WORKDIR /app

RUN npm install -g pnpm@12.31.0

ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/frontend/package.json ./apps/frontend/package.json


# Stage 2: Build Next.js
FROM base AS build

RUN pnpm --filter @jobtrail/frontend install --frozen-lockfile

COPY apps/frontend ./apps/frontend

RUN pnpm --filter @jobtrail/frontend build


# Stage 3: Production runtime
FROM node:22-bookworm-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=build --chown=node:node /app/apps/frontend/.next/standalone ./
COPY --from=build --chown=node:node /app/apps/frontend/.next/static ./apps/frontend/.next/static

USER node

EXPOSE 3000

CMD ["node", "apps/frontend/server.js"]