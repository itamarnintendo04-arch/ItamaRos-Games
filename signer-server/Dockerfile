# ---- build zsign (pinned commit) ----
FROM debian:bookworm-slim AS zsign
RUN apt-get update && apt-get install -y --no-install-recommends git g++ make pkg-config libssl-dev zlib1g-dev ca-certificates \
 && rm -rf /var/lib/apt/lists/*
ARG ZSIGN_COMMIT=9299685bab7ef99827e06e5dfda93af747386590
RUN git clone https://github.com/zhlynn/zsign.git /zsign && cd /zsign && git checkout "$ZSIGN_COMMIT" \
 && cd build/linux && make clean && make -j"$(nproc)" \
 && install -m 0755 "$(find /zsign -type f -name zsign -perm -u+x | head -n1)" /usr/local/bin/zsign

# ---- runtime ----
FROM node:22-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends libssl3 zlib1g python3 ca-certificates \
 && rm -rf /var/lib/apt/lists/*
COPY --from=zsign /usr/local/bin/zsign /usr/local/bin/zsign
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY server.js games.json ./
ENV NODE_ENV=production PORT=8080 DATA_DIR=/data
RUN mkdir -p /data && chown node:node /data
USER node
EXPOSE 8080
CMD ["node", "server.js"]
