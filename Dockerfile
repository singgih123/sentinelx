FROM node:20-alpine AS frontend-builder
WORKDIR /app
COPY package.json turbo.json ./
COPY apps/landing/package.json apps/landing/
COPY apps/dashboard/package.json apps/dashboard/
COPY packages/sdk/package.json packages/sdk/
RUN npm install
COPY . .
RUN npm run build

FROM python:3.11-slim AS backend
WORKDIR /app
COPY packages/core/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY packages/core/ ./core/

FROM node:20-alpine AS production
WORKDIR /app
COPY --from=frontend-builder /app/apps/landing/.next ./apps/landing/.next
COPY --from=frontend-builder /app/apps/dashboard/.next ./apps/dashboard/.next
COPY --from=frontend-builder /app/node_modules ./node_modules
COPY --from=frontend-builder /app/package.json .
EXPOSE 3000 3001
CMD ["npm", "run", "start"]
