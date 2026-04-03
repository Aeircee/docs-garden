FROM node:18-alpine

WORKDIR /app

# Copy strictly backend stuff
COPY backend/package*.json ./
RUN npm install --production

COPY backend/ .

EXPOSE 8080

# Environment variables can be provided during runtime
# ENV MONGODB_URI=...

CMD ["node", "server.js"]
