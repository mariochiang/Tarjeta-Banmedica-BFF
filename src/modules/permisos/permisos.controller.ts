import {BadRequestException, Body, Controller, Get, Headers, Post, Query,} from '@nestjs/common';
import { ApiBody, ApiHeader, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Afiliado } from '@banmedica-org/banmedica-main-libs/dist/session/session.decorator';

import { AutorizarConsentimientoDto } from './dto/autorizar-consentimiento.dto';
import { RevocarConsentimientoDto } from './dto/revocar-consentimiento.dto';
import { ISessionNew } from './dto/session.model';
import { PermisosService } from './permisos.service';

@ApiTags('Permisos')
@Controller('v1/permisos')
export class PermisosController {
  constructor(private readonly service: PermisosService) {}

  private obtenerRutAfiliado(
  sesion: ISessionNew,
  rutAfiliadoHeader?: string,
): string {
  const rutSesion = sesion?.data?.rut;
  const rutAfiliado = rutSesion != null ? String(rutSesion) : rutAfiliadoHeader;

  if (!rutAfiliado) {
    throw new BadRequestException(
      'No fue posible obtener el rut del afiliado desde la sesión ni desde el header x-rut-afiliado',
    );
  }

  return rutAfiliado;
}

  private obtenerIsapre(
    sesion: ISessionNew,
    isapreHeader?: string,
  ): string {
    const isapre = sesion?.data?.isapre || isapreHeader;

    if (!isapre) {
      throw new BadRequestException(
        'No fue posible obtener la isapre desde la sesión ni desde el header x-isapre',
      );
    }

    return isapre;
  }

  @ApiHeader({
    name: 'x-rut-afiliado',
    required: false,
    description: 'Solo desarrollo: rutAfiliado para simular sesión',
  })
  @ApiHeader({
    name: 'x-isapre',
    required: false,
    description:
      'Solo desarrollo: isapre para simular sesión (B = Banmedica, T = Vida Tres)',
  })
  @Get('lista')
  async lista(
    @Afiliado() sesion: ISessionNew,
    @Headers('x-rut-afiliado') rutAfiliadoHeader?: string,
    @Headers('x-isapre') isapreHeader?: string,
  ) {
    const rutAfiliado = this.obtenerRutAfiliado(sesion, rutAfiliadoHeader);
    const isapre = this.obtenerIsapre(sesion, isapreHeader);

    return this.service.lista(rutAfiliado, isapre);
  }

  @ApiQuery({
    name: 'token',
    required: true,
    description: 'Token obtenido desde la lista de permisos',
  })
  @ApiHeader({
    name: 'x-rut-afiliado',
    required: false,
    description: 'Solo desarrollo: rutAfiliado para simular sesión',
  })
  @Get('mandato')
  async mandato(
    @Query('token') token: string,
    @Afiliado() sesion: ISessionNew,
    @Headers('x-rut-afiliado') rutAfiliadoHeader?: string,
  ) {
    const rutAfiliado = this.obtenerRutAfiliado(sesion, rutAfiliadoHeader);

    return this.service.mandato(token, rutAfiliado);
  }

  @ApiHeader({
    name: 'x-rut-afiliado',
    required: false,
    description: 'Solo desarrollo: rutAfiliado para simular sesión',
  })
  @ApiBody({
    type: AutorizarConsentimientoDto,
  })
  @Post('autorizar')
  async autorizar(
    @Body() body: AutorizarConsentimientoDto,
    @Afiliado() sesion: ISessionNew,
    @Headers('x-rut-afiliado') rutAfiliadoHeader?: string,
  ) {
    const rutAfiliado = this.obtenerRutAfiliado(sesion, rutAfiliadoHeader);

    return this.service.autorizar(body, rutAfiliado);
  }

  @ApiHeader({
    name: 'x-rut-afiliado',
    required: false,
    description: 'Solo desarrollo: rutAfiliado para simular sesión',
  })
  @ApiBody({
    type: RevocarConsentimientoDto,
  })
  @Post('revocar')
  async revocar(
    @Body() body: RevocarConsentimientoDto,
    @Afiliado() sesion: ISessionNew,
    @Headers('x-rut-afiliado') rutAfiliadoHeader?: string,
  ) {
    const rutAfiliado = this.obtenerRutAfiliado(sesion, rutAfiliadoHeader);

    return this.service.revocar(body, rutAfiliado);
  }
}