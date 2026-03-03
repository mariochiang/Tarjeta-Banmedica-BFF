import { HttpService } from '@nestjs/axios';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import * as env from '../../common/config/environments';
import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';

@Injectable()
export class ExternalService {
  private readonly apiBaseUrl: string;
  private readonly timeout: number;

  constructor(
    private readonly http: HttpService,
    private readonly logger: AppLogger,
  ) {
    this.apiBaseUrl = env.environments.hostHealthApi;
    this.timeout = env.environments.httpTimeout;
  }

  async getExternalData(): Promise<any> {
    const url = `${this.apiBaseUrl}/health`;
    this.logger.debug('llamando a getExternalData', { url });
    this.logger.warn('api no implementada');
    try {
      const response = await firstValueFrom(
        this.http.get(url, { timeout: this.timeout }),
      );
      this.logger.info('Invocación exitosa a ' + url);
      return response.data;
    } catch (error) {
      this.logger.error('Invocación fallida a ' + url, error);
      throw new HttpException(
        `Error fetching data: ${error.message}`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
