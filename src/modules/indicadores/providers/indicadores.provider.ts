import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';
import {
  ParamDir,
  ParamType,
  SqlProvider,
} from '@banmedica-org/banmedica-libs-oracle-nest';
import { Injectable } from '@nestjs/common';
import { environments } from '../../../common/config/environments';
import { UF } from '../entities/coreuf.entity';

@Injectable()
export class IndicadoresProvider extends SqlProvider {
  constructor(private readonly logger: AppLogger) {
    super();
  }

  async getUFOfDay(day: Date): Promise<UF> {
    const poolAlias = environments.databaseConnection.poolAlias;
    const statement = this.getQueryUFOfDay(day);
    const resp = await this.executeQuery<UF>(poolAlias, statement);
    return resp[0];
  }

  async getUtmOfMonth(month: number): Promise<any> {
    const poolAlias = environments.databaseConnection.poolAlias;
    this.logger.info('obtiene utm para mes', month);
    const statement = {
      procName: 'TEST',
      params: {
        OUTMEMBERID: { dir: ParamDir.OUT, type: ParamType.STRING },
      },
    };
    const resp = await this.executeStoreProcedure<UF>(poolAlias, statement);
    this.logger.info(resp);
    return resp.outBinds['OUTMEMBERID'];
  }

  private getQueryUFOfDay = (
    datequery: Date,
  ): { query: string; binds: any } => {
    let query = `
          SELECT EXCHANGE FROM (
          SELECT EXCHANGE FROM EXCHANGE WHERE currency = 2 AND COMPANY = 10 AND EFFECDATE <= :datequery ORDER BY EFFECDATE DESC
          ) WHERE rownum < 2
          `;
    query =
      'SELECT SALIDA AS EXCHANGE FROM TABTEST where TO_CHAR(:datequery) <> SALIDA';
    return {
      query,
      binds: { datequery },
    };
  };
}
