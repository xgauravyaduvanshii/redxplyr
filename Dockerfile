FROM node:24-alpine AS build

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml build.json gulpfile.js ./
COPY tasks ./tasks
COPY src ./src
COPY demo/package.json demo/pnpm-lock.yaml demo/pnpm-workspace.yaml ./demo/

RUN pnpm install --frozen-lockfile
RUN pnpm --dir demo install --frozen-lockfile --ignore-workspace

COPY demo/index.html demo/error.html demo/ai.html demo/llms.txt ./demo/
COPY demo/media ./demo/media
COPY demo/src ./demo/src
COPY demo/v1 ./demo/v1

RUN pnpm run build

FROM nginx:1.27-alpine

COPY --from=build /app/demo/index.html /usr/share/nginx/html/index.html
COPY --from=build /app/demo/error.html /usr/share/nginx/html/error.html
COPY --from=build /app/demo/ai.html /usr/share/nginx/html/ai.html
COPY --from=build /app/demo/llms.txt /usr/share/nginx/html/llms.txt
COPY --from=build /app/demo/media /usr/share/nginx/html/media
COPY --from=build /app/demo/dist /usr/share/nginx/html/dist
COPY --from=build /app/demo/v1 /usr/share/nginx/html/v1

EXPOSE 80
