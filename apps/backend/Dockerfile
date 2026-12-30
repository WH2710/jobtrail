# Stage 1: Base environment
FROM node:22-bookworm-slim AS base

WORKDIR /app

RUN npm install -g pnpm@12.31.0

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/backend/package.json ./apps/backend/package.json


# Stage 2: Build TypeScript
FROM base AS build

RUN pnpm --filter @jobtrail/backend install --frozen-lockfile

COPY apps/backend/tsconfig.json ./apps/backend/
COPY apps/backend/src ./apps/backend/src

RUN pnpm --filter @jobtrail/backend build


# Stage 3: Production dependencies
FROM base AS prod-deps

RUN pnpm --filter @jobtrail/backend install --prod --frozen-lockfile


# Stage 4: Production runtime
FROM node:22-bookworm-slim AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=prod-deps /app/apps/backend/node_modules ./apps/backend/node_modules
COPY --from=build /app/apps/backend/dist ./apps/backend/dist
COPY --from=build /app/apps/backend/package.json ./apps/backend/package.json

USER node

EXPOSE 4000

CMD ["node", "apps/backend/dist/server.js"]