FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5173

# Expose Vite to the network so docker-compose mapping works
CMD ["npm", "run", "dev", "--", "--host"]
