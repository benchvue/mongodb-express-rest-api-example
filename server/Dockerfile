# ---- base (install deps) ----
FROM node:18-alpine AS deps
WORKDIR /usr/src/app

# Disable husky/prepare during install
ENV HUSKY=0 \
    NPM_CONFIG_FUND=false \
    NPM_CONFIG_AUDIT=false

# Copy manifests first for caching
COPY package*.json ./

# Install prod deps without running scripts
RUN npm ci --omit=dev --ignore-scripts

# ---- runner (production) ----
FROM node:18-alpine AS runner
WORKDIR /usr/src/app

ENV NODE_ENV=production
ENV PORT=5050

# Copy deps and source
COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY . .

EXPOSE 5050
CMD ["npm", "start"]
