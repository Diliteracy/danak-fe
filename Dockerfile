FROM node:22.5.1-alpine3.19

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install --save --legacy-peer-deps
RUN npm ci --save --legacy-peer-deps

COPY . .

EXPOSE 4201

CMD ["npm", "start", "--port", "4201", "--host", "0.0.0.0", "--disable-host-check"]
