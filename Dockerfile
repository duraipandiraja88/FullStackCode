# Stage 1: Builder Image
FROM node:20-slim AS builder
WORKDIR /ams-rest-data-access-container

COPY package.json .

RUN npm install -f

# Stage 2: Production Image
FROM node:20-slim
WORKDIR /ams-rest-data-access-container

# Set NODE_ENV to production for runtime
ENV NODE_ENV=production

# Install PM2 globally for process management
RUN npm install pm2 -g

# Labels for metadata
LABEL maintainer="Dinesh"
LABEL email="dinesh@baas-360.com"
LABEL release-date="2024-12-13"

# Copy necessary files from the builder stage
COPY --from=builder /ams-rest-data-access-container/node_modules ./node_modules
COPY . .

# Install OpenSSL and run necessary npm commands
RUN apt-get update && \
    apt-get install -y openssl && \
    npm run schema-generate && \
    npm run schema-push

# Expose the required port for the app
EXPOSE 3000

# Start the application with PM2 in cluster mode
CMD ["pm2-runtime", "npm", "--", "start"]
