FROM mirror.gcr.io/library/node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install --production
COPY . .
RUN npm run build
EXPOSE 3000
USER node
CMD ["npm", "start"]