FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --fetch-retries=5 --fetch-timeout=300000

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start:prod"]