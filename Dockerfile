# Dockerfile
FROM node:24-alpine

RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

EXPOSE 3000

CMD ["pnpm", "dev", "--host", "0.0.0.0"]