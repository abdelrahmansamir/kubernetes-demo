from node:18-alpine as base

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

USER node

EXPOSE 3001
ENV NODE_ENV=production

CMD ["npm", "start"]