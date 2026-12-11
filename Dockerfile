# syntax=docker/dockerfile:1.7
# Production image for the Plan My Admission website (Next.js standalone + Payload).

FROM node:24-alpine AS base
RUN apk add --no-cache libc6-compat vips
RUN corepack enable && corepack prepare pnpm@10 --activate
WORKDIR /app

# ---- deps ----
FROM base AS deps
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# ---- build ----
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Baked into the client bundle at build time.
ARG NEXT_PUBLIC_SERVER_URL=https://www.planmyadmission.com
ENV NEXT_PUBLIC_SERVER_URL=$NEXT_PUBLIC_SERVER_URL
ARG NEXT_PUBLIC_SENTRY_DSN
ENV NEXT_PUBLIC_SENTRY_DSN=$NEXT_PUBLIC_SENTRY_DSN
ARG CI_COMMIT_SHA
# Payload needs a secret to build its config; the real one is injected at runtime.
ARG PAYLOAD_SECRET=build-only-secret
ENV PAYLOAD_SECRET=$PAYLOAD_SECRET
ENV NEXT_TELEMETRY_DISABLED=1

RUN --mount=type=secret,id=sentry_auth_token \
    SENTRY_AUTH_TOKEN="$(cat /run/secrets/sentry_auth_token 2>/dev/null)" pnpm build

# ---- runner ----
FROM base AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup -g 1001 nodejs && adduser -S -u 1001 nextjs

# Next.js writes its ISR/prerender cache here at runtime; it must be owned
# by the runtime user before anything is copied in, or every write fails
# with EACCES since COPY defaults to root:root ownership.
RUN mkdir -p .next && chown nextjs:nodejs .next

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 3000

CMD ["node", "server.js"]
