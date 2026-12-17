FROM node:24-alpine
RUN apk add --no-cache libreoffice
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
CMD ["npm", "start"]
