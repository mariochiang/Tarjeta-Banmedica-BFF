import { env } from 'process';

export const environments = {
  env: env.NODE_ENV,
  logLevel: env.LOG_LEVEL,
  port: Number(env.PORT) || 3000,
  serverTimeout: Number(env.SERVER_TIMEOUT_MS) || 150000,

  httpTimeout: Number(env.HTTP_TIMEOUT_MS) || 5000,

  hostHealthApi: env.HOST_HEALTH_API,
  pathHealthApi: env.PATH_HEALTH_API,

  srvBaseUrl: env.SRV_BASE_URL ?? 'http://localhost:8081',
  srvTimeoutMs: Number(env.SRV_TIMEOUT_MS) || 10000,

  pagination: {
    defaultPageSize: Number(env.PAGINATION_DEFAULT_PAGE_SIZE) || 20,
  },

  DD_ENV: env.DD_ENV,
  DD_SERVICE: env.DD_SERVICE,
  DD_VERSION: env.DD_VERSION,
  DD_LOGINYECTION: JSON.parse(env.DD_LOGINYECTION ?? 'true') as boolean,

  databaseConnectionRedis: {
    REDIS_ENABLED: JSON.parse(env.REDIS_ENABLED ?? 'false') as boolean,
    REDIS_WRITER_HOST: env.REDIS_WRITER_HOST ?? '',
    REDIS_WRITER_PORT: Number(env.REDIS_WRITER_PORT) || 0,
    REDIS_WRITER_RETRY_TIMEOUT_MS:
      Number(env.REDIS_WRITER_RETRY_TIMEOUT_MS) || 10000,
    REDIS_WRITER_TIMEOUT_MS: Number(env.REDIS_WRITER_TIMEOUT_MS) || 10000,
    REDIS_READER_HOST: env.REDIS_READER_HOST ?? '',
    REDIS_READER_PORT: Number(env.REDIS_READER_PORT) || 0,
    REDIS_READER_RETRY_TIMEOUT_MS:
      Number(env.REDIS_READER_RETRY_TIMEOUT_MS) || 10000,
    REDIS_READER_TIMEOUT_MS: Number(env.REDIS_READER_TIMEOUT_MS) || 10000,
  },
};