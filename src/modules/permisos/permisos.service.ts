import { HttpService } from '@nestjs/axios';
import { HttpException, Injectable } from '@nestjs/common';
import { AxiosError } from 'axios';
import { lastValueFrom } from 'rxjs';
import { environments } from '../../common/config/environments';
import { AutorizarConsentimientoDto } from './dto/autorizar-consentimiento.dto';
import { RevocarConsentimientoDto } from './dto/revocar-consentimiento.dto';

@Injectable()
export class PermisosService {
  constructor(private readonly http: HttpService) {}

  async lista(rutAfiliado: string) {
    const url = `${environments.srvBaseUrl}/api/v1/permisos/lista`;

    try {
      const { data } = await lastValueFrom(
        this.http.get(url, {
          headers: {
            'x-rut-afiliado': rutAfiliado,
          },
          timeout: environments.srvTimeoutMs,
        }),
      );

      return data;
    } catch (err) {
      const ax = err as AxiosError<any>;

      if (ax.response) {
        throw new HttpException(
          ax.response.data ?? { message: ax.message },
          ax.response.status,
        );
      }

      throw new HttpException(
        { message: ax.message ?? 'Error llamando a SRV' },
        502,
      );
    }
  }

  async mandato(token: string, rutAfiliado: string) {
    const url = `${environments.srvBaseUrl}/api/v1/permisos/mandato`;

    try {
      const { data } = await lastValueFrom(
        this.http.get(url, {
          headers: {
            'x-rut-afiliado': rutAfiliado,
          },
          params: {
            token,
          },
          timeout: environments.srvTimeoutMs,
        }),
      );

      return data;
    } catch (err) {
      const ax = err as AxiosError<any>;

      if (ax.response) {
        throw new HttpException(
          ax.response.data ?? { message: ax.message },
          ax.response.status,
        );
      }

      throw new HttpException(
        { message: ax.message ?? 'Error llamando a SRV' },
        502,
      );
    }
  }

  async autorizar(body: AutorizarConsentimientoDto, rutAfiliado: string) {
    const url = `${environments.srvBaseUrl}/api/v1/permisos/autorizar`;

    try {
      const requestBody = {
        token: body.token,
        rutBeneficiario: body.rutBeneficiario,
      };

      const { data } = await lastValueFrom(
        this.http.post(url, requestBody, {
          headers: {
            'x-rut-afiliado': rutAfiliado,
          },
          timeout: environments.srvTimeoutMs,
        }),
      );

      return data;
    } catch (err) {
      const ax = err as AxiosError<any>;

      if (ax.response) {
        throw new HttpException(
          ax.response.data ?? { message: ax.message },
          ax.response.status,
        );
      }

      throw new HttpException(
        { message: ax.message ?? 'Error llamando a SRV' },
        502,
      );
    }
  }

  async revocar(body: RevocarConsentimientoDto, rutAfiliado: string) {
    const url = `${environments.srvBaseUrl}/api/v1/permisos/revocar`;

    try {
      const requestBody = {
        token: body.token,
        rutBeneficiario: body.rutBeneficiario,
      };

      const { data } = await lastValueFrom(
        this.http.post(url, requestBody, {
          headers: {
            'x-rut-afiliado': rutAfiliado,
          },
          timeout: environments.srvTimeoutMs,
        }),
      );

      return data;
    } catch (err) {
      const ax = err as AxiosError<any>;

      if (ax.response) {
        throw new HttpException(
          ax.response.data ?? { message: ax.message },
          ax.response.status,
        );
      }

      throw new HttpException(
        { message: ax.message ?? 'Error llamando a SRV' },
        502,
      );
    }
  }
}