FROM node:24-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build \
    && INDEX_FILE="$(find dist -type f -name index.html -print -quit)" \
    && test -n "$INDEX_FILE" \
    && mkdir -p /app/build-output \
    && cp -a "$(dirname "$INDEX_FILE")"/. /app/build-output/

FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build-output/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
