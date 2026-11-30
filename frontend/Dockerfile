
# ---------- Build stage ----------
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build


# ---------- Runtime stage ----------
FROM nginx:alpine AS runtime

LABEL org.opencontainers.image.title="shopnova-frontend" \
      org.opencontainers.image.description="Production frontend for ShopNova" \
      org.opencontainers.image.version="1.0.0"

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy production React build
COPY --from=builder /app/dist /usr/share/nginx/html

# Prepare writable directories for non-root Nginx
RUN mkdir -p /tmp/client_temp \
             /tmp/proxy_temp \
             /tmp/fastcgi_temp \
             /tmp/uwsgi_temp \
             /tmp/scgi_temp \
    && chown -R nginx:nginx /usr/share/nginx/html \
    && chown -R nginx:nginx /tmp/client_temp \
                              /tmp/proxy_temp \
                              /tmp/fastcgi_temp \
                              /tmp/uwsgi_temp \
                              /tmp/scgi_temp
# Run as non-root
USER nginx

EXPOSE 8080

# HTTP health check
HEALTHCHECK --interval=30s \
            --timeout=5s \
            --start-period=10s \
            --retries=3 \
            CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:8080/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
