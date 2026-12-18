FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
COPY src ./src
USER node
ENTRYPOINT ["node", "bin/youtube-transcript-api-cloud-migrator.js", "mcp"]
