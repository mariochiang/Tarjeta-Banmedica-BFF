import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  HealthCheck,
  HealthCheckService,
  HttpHealthIndicator,
} from '@nestjs/terminus';
import { environments } from 'src/common/config/environments';
import { OracleHealthCheckIndicator } from './oracle-health-check.service';

@ApiTags('Health')
@Controller()
export class HealthCheckController {
  constructor(
    private health: HealthCheckService,
    private http: HttpHealthIndicator,
    private db: OracleHealthCheckIndicator,
  ) {}

  @Get('/health')
  @HealthCheck()
  @ApiOperation({ summary: 'Informa que POD se encuentra en ejecución.' })
  checkReadiness() {
    const urlExternalApi =
      environments.hostHealthApi + environments.pathHealthApi;
    return this.health.check([
      () => this.http.pingCheck('EXTERNAL_API', urlExternalApi),
      () => this.db.pingCheck('ORACLE_DB'),
    ]);
  }

  @Get('/health-liveness')
  @HealthCheck()
  @ApiOperation({ summary: 'Informa que POD se encuentra en ejecución.' })
  checkLiveness() {
    return {
      status: 'UP',
    };
  }
}
