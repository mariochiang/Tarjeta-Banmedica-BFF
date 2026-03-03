import {
  IStatement,
  SqlProvider,
} from '@banmedica-org/banmedica-libs-oracle-nest';
import { Injectable } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { HealthIndicatorResult } from '@nestjs/terminus';
import { environments } from 'src/common/config/environments';

@Injectable()
export class OracleHealthCheckIndicator extends SqlProvider {
  constructor(private readonly moduleRef: ModuleRef) {
    super();
  }

  public async pingCheck(key: string): Promise<HealthIndicatorResult> {
    const details: HealthIndicatorResult = {};
    try {
      await this.isHealthy();
      details[key] = {
        status: 'up',
        message: 'Base de datos respondiendo correctamente',
      };
    } catch (error) {
      details[key] = {
        status: 'down',
        message: error.message,
        cause: error.cause,
      };
    }
    return details;
  }

  private async isHealthy(): Promise<boolean> {
    try {
      const poolAlias = environments.databaseConnection.poolAlias;
      const statement: IStatement = { query: 'select 1 from dual', binds: {} };
      const result = await this.executeQuery<number>(poolAlias, statement);
      return result && result[0] === 1;
    } catch (error) {
      throw new Error('Base de datos no está respondiendo', { cause: error });
    }
  }
}
