import * as datadogTracer from 'dd-trace';
import { environments } from './common/config/environments';

function getDataDogLevel(logLevel: string) {
  const mapping = {
    CRITICAL: 'critical',
    ERROR: 'error',
    WARNING: 'warn',
    INFO: 'info',
    DEBUG: 'debug',
    _: 'off',
  };

  if (!logLevel) {
    logLevel = '_';
  }
  return mapping[logLevel] || 'info';
}

datadogTracer.init({
  env: environments.DD_ENV,
  service: environments.DD_SERVICE,
  version: environments.DD_VERSION,
  logInjection: environments.DD_LOGINYECTION,
  logLevel: getDataDogLevel(environments.logLevel),
});

export default datadogTracer;
