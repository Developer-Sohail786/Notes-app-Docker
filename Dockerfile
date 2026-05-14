
FROM node:22
WORKDIR /app

# copying package files
COPY package.json package-lock.json ./

RUN npm install

# copying project files
COPY . .
# building nextJs app
RUN npm run build

# App runs on
EXPOSE 3000

# starting app
CMD ["npm","start"]