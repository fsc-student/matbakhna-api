# syntax=docker/dockerfile:1
FROM mirror.gcr.io/library/node:26-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json prisma.config.ts ./
COPY prisma ./prisma
# prisma generate (postinstall) only needs a URL shape, not a real database
RUN DATABASE_URL=postgresql://build:build@localhost:5432/build npm ci

FROM deps AS build
COPY . .
RUN npm run build && npm prune --omit=dev

FROM mirror.gcr.io/library/node:26-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --from=build --chown=node:node /app/package.json ./
USER node
EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:4000/api/v1/health || exit 1
CMD ["node", "dist/server.js"]
