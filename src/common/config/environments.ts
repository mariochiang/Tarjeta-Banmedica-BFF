import { IPoolConfig } from '@banmedica-org/banmedica-libs-oracle-nest';
import { env } from 'process';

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


  pagination: {
    defaultPageSize: parseInt(env.PAGINATION_DEFAULT_PAGE_SIZE) ?? 20,
  },

  DD_ENV: env.DD_ENV,
  DD_SERVICE: env.DD_SERVICE,
  DD_VERSION: env.DD_VERSION,
  DD_LOGINYECTION: JSON.parse(env.DD_LOGINYECTION ?? 'true') as boolean,
};