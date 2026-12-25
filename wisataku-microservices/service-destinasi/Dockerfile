FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --fetch-retries=5 --fetch-timeout=300000

COPY . .

RUN npx prisma generate

RUN npm run build

EXPOSE 5001

CMD ["npm", "run", "start:prod"]