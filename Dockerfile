# ====== 1) STAGE: builder ======
FROM node:20.19.0-slim AS builder

# Paquetes necesarios para compilar dependencias (incluyendo oracledb si hace falta)
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
        python3 \
        make \
        g++ \
        ca-certificates \
        curl && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /usr/src/app

# --- ARGs de compliance: SOLO en builder (no filtrar al runtime) ------------
ARG GITHUB_REPOSITORY_OWNER=${GITHUB_REPOSITORY_OWNER}
ARG GITHUB_TOKEN=${GITHUB_TOKEN}
ARG JFROG_TOKEN=${JFROG_TOKEN}

# --- FIX: Copiar manifests primero para cache óptimo -------------------------
COPY package*.json ./
# (Opcional) .npmrc con registries/autenticación; se eliminará antes de terminar este stage
COPY .npmrc .npmrc

RUN --mount=type=cache,target=/root/.npm,sharing=locked \
    npm cache clean --force && \
    BEFORE_DATE="$(node -e 'const d=new Date(); d.setUTCDate(d.getUTCDate()-6); process.stdout.write(d.toISOString());')" && \
    npm install --fetch-retries=0 --retry=0 -before "$BEFORE_DATE" --legacy-peer-deps --userconfig ./.npmrc



# Copiamos el resto del código
COPY . .

# Si tu app tiene build (Nest, TS, etc.)
RUN npm run build

# ====== 2) STAGE: final/runtime ======
FROM node:20.19.0-slim AS final

# ------------ instalar dependencias del sistema ------------
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
        ca-certificates \
        curl \
        rpm \
        cpio \
        libaio1 \
        tzdata && \
    rm -rf /var/lib/apt/lists/*

# ------------ instalar Oracle Instant Client ------------
ARG ORACLE_RPM_URL="https://download.oracle.com/otn_software/linux/instantclient/193000/oracle-instantclient19.3-basiclite-19.3.0.0.0-1.x86_64.rpm"

WORKDIR /opt/oracle
RUN curl -fL --retry 3 -o instantclient.rpm "$ORACLE_RPM_URL" && \
    rpm2cpio instantclient.rpm | cpio -idmv && \
    rm -f instantclient.rpm && \
    chmod -R a+rX /opt/oracle


# ---- Variables para oracledb en modo thick ----
# OJO: esta ruta debe existir después del find de arriba.
ENV NODE_ORACLEDB_DRIVER_MODE=thick
ENV NODE_ORACLEDB_CLIENT_LIB_DIR=/opt/oracle/usr/lib/oracle/19.3/client64/lib
ENV LD_LIBRARY_PATH=/opt/oracle/usr/lib/oracle/19.3/client64/lib

# ------------ app runtime ------------
WORKDIR /usr/src/app

# Creamos usuario no-root
RUN useradd -r -u 10001 -g users appuser && \
    mkdir -p /usr/src/app && \
    chown -R appuser:users /usr/src/app && \
    chown -R appuser:users /opt/oracle

# Copiamos TODO lo necesario del builder
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/package*.json ./
# 👇 nos traemos el node_modules que ya funcionó en el builder
COPY --from=builder /usr/src/app/node_modules ./node_modules

# Si tu app necesita archivos extra (por ej. ormconfig, .env.example, etc.)
# agrégalos aquí con otro COPY

USER 10001

EXPOSE 3000

CMD ["node", "dist/main.js"]
