FROM node:22-alpine
WORKDIR /app
COPY package.json build.mjs index.html timer.html dashboard.css dashboard.js store.js LICENSE ./
COPY api ./api
COPY server ./server
RUN npm run build
ENV PORT=3000
ENV HOST=0.0.0.0
EXPOSE 3000
CMD ["node", "server/local.mjs"]