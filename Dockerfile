FROM node:22-alpine
WORKDIR /app
COPY package.json presets.json index.mjs index.d.ts cli.mjs ./
ENTRYPOINT ["node", "cli.mjs"]
