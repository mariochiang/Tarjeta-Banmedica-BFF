import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';
import { HttpException, Injectable } from '@nestjs/common';
import * as stringUtil from '../../common/utils/string.util';
import * as UFmapper from './mapper/uf.mapper';
import { IndicadoresProvider } from './providers/indicadores.provider';

@Injectable()
export class IndicadoresService {
  constructor(
    private readonly indicadoresProvider: IndicadoresProvider,
    private readonly logger: AppLogger,
  ) {}

  async getUfFromCore(day: string): Promise<any> {
    this.logger.info('se va a obtener el valor de la uf');
    const dayTransformed = stringUtil.dateTransform(day);
    this.logger.info('se consultará la fecha' + dayTransformed);
    if (isNaN(dayTransformed.getTime())) {
      throw new HttpException(`Fecha incorrecta`, 500);
    }
    const ufData = await this.indicadoresProvider.getUFOfDay(dayTransformed);
    if (!ufData) {
      throw new HttpException(`UF no encontrada`, 404);
    }
    this.logger.info('Se obtiene valorUF con exito');
    return UFmapper.dbUFToDto(ufData);
  }

  async getUtmFromCore(month: number): Promise<any> {
    const response = await this.indicadoresProvider.getUtmOfMonth(month);
    if (!response) {
      throw new HttpException(`UTM no encontrada`, 404);
    }
    this.logger.info('Se obtiene valor con exito');
    return {
      exchange: response,
    };
  }
}
