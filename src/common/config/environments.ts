import { IPoolConfig } from '@banmedica-org/banmedica-libs-oracle-nest';
import { env } from 'process';

const databaseConnection: IPoolConfig = {
  dbOwner: env.ORACLE_OWNER,
  poolAlias: env.ORACLE_POOL_ALIAS ?? 'default',
  user: env.ORACLE_USER,
  password: env.ORACLE_PASS,
  connectString:
    env.ORACLE_CONNECTION_STRING ?? '<HOST>:1521/<SID>.BANMEDICA.CL',
  poolMin: parseInt(env.ORACLE_MIN_POOL) ?? 0,
  poolMax: parseInt(env.ORACLE_MAX_POOL) ?? 1,
  poolIncrement: parseInt(env.ORACLE_POOL_INCREMENT) ?? 1,
  poolTimeout: parseInt(env.ORACLE_POOL_TIMEOUT_MS) / 1000,
  retryCount: parseInt(env.RETRY_COUNT) ?? 2,
  retryDelay: parseInt(env.RETRY_DELAY_MS) || 10_000,
  connectTimeout: (parseInt(env.CONNECTION_TIMEOUT_MS) || 10_000) / 1000,
};

export const environments = {
  env: env.NODE_ENV,
  logLevel: env.LOG_LEVEL,
  port: env.PORT ?? 3000,
  serverTimeout: Number(env.SERVER_TIMEOUT_MS) || 150000,

  httpTimeout: Number(env.HTTP_TIMEOUT_MS) || 5000,

  hostHealthApi: env.HOST_HEALTH_API,
  pathHealthApi: env.PATH_HEALTH_API,

  
  srvBaseUrl: env.SRV_BASE_URL ?? 'http://localhost:8081',
  srvTimeoutMs: Number(env.SRV_TIMEOUT_MS) || 10000,

  databaseConnection,

  pagination: {
    defaultPageSize: parseInt(env.PAGINATION_DEFAULT_PAGE_SIZE) ?? 20,
  },

  DD_ENV: env.DD_ENV,
  DD_SERVICE: env.DD_SERVICE,
  DD_VERSION: env.DD_VERSION,
  DD_LOGINYECTION: JSON.parse(env.DD_LOGINYECTION ?? 'true') as boolean,

  databaseConnectionRedis: {
    REDIS_ENABLED: JSON.parse(env.REDIS_ENABLED ?? 'false') as boolean,
    REDIS_WRITER_HOST: env.REDIS_WRITER_HOST,
    REDIS_WRITER_PORT: parseInt(env.REDIS_WRITER_PORT) || 6379,
    REDIS_WRITER_TIMEOUT_MS: parseInt(env.REDIS_WRITER_TIMEOUT_MS) || 5000,
    REDIS_WRITER_RETRY_TIMEOUT_MS: parseInt(env.REDIS_WRITER_TIMEOUT_MS) || 2000,
    REDIS_READER_HOST: env.REDIS_READER_HOST,
    REDIS_READER_PORT: parseInt(env.REDIS_READER_PORT) || 6379,
    REDIS_READER_TIMEOUT_MS: parseInt(env.REDIS_READER_TIMEOUT_MS) || 5000,
    REDIS_READER_RETRY_TIMEOUT_MS:
      parseInt(env.REDIS_READER_RETRY_TIMEOUT_MS) || 2000,
  },
};