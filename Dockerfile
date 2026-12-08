# ---- Stage 1: build CSS Tailwind ----
FROM node:20-alpine AS build
WORKDIR /app
COPY tailwind.config.js index.html ./
COPY src ./src
RUN npx --yes tailwindcss@3.4.17 -i ./src/input.css -o ./css/styles.css --minify

# ---- Stage 2: sajikan dengan Nginx ----
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html robots.txt sitemap.xml /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
COPY --from=build /app/css /usr/share/nginx/html/css
EXPOSE 80
