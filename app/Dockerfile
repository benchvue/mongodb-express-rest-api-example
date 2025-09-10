# ---------- build stage ----------
FROM node:18-alpine AS build
WORKDIR /usr/src/app

# Ensure CRA/webpack can hash with OpenSSL in this container
ENV NODE_OPTIONS=--openssl-legacy-provider

# Install deps first for better caching
COPY package*.json ./
RUN npm ci

# Pass your API base URL at build time; CRA only exposes vars prefixed with REACT_APP_
ARG REACT_APP_API_URL=http://localhost:5050
ENV REACT_APP_API_URL=$REACT_APP_API_URL

# Copy source and build
COPY . .
RUN npm run build

# ---------- runtime stage ----------
FROM nginx:1.27-alpine AS runtime
COPY --from=build /usr/src/app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
