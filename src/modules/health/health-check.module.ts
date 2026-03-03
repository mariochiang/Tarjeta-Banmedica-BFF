import { Module } from '@nestjs/common';
import { HealthCheckController } from './health-check.controller';
import { TerminusModule } from '@nestjs/terminus';
import { OracleHealthCheckIndicator } from './oracle-health-check.service';

@Module({
  controllers: [HealthCheckController],
  providers: [OracleHealthCheckIndicator],
  imports: [TerminusModule.forRoot({ gracefulShutdownTimeoutMs: 500 })],
})
export class HealthModule {}
