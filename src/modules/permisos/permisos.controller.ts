import { Body, Controller, Get, Headers, Post, Query } from '@nestjs/common';
import { ApiBody, ApiHeader, ApiQuery, ApiTags } from '@nestjs/swagger';
import { AutorizarConsentimientoDto } from './dto/autorizar-consentimiento.dto';
import { RevocarConsentimientoDto } from './dto/revocar-consentimiento.dto';
import { PermisosService } from './permisos.service';
import { Afiliado } from '@banmedica-org/banmedica-main-libs/dist/session/session.decorator';
import { ISessionNew } from './dto/session.model';

@ApiTags('Permisos')
@Controller('v1/permisos')
export class PermisosController {
  constructor(private readonly service: PermisosService) {}

  

  @ApiHeader({
    name: 'x-rut-afiliado',
    required: true,
    description: 'Solo desarrollo: rutAfiliado para simular sesion',
  })
  @ApiHeader({
    name: 'x-isapre',
    required: true,
    description: 'Solo desarrollo: isapre para simular sesion (B = Banmedica, T = Vida Tres)',
  })
  @Get('lista')
  async lista(
    @Headers('x-rut-afiliado') rutAfiliado: string,
    @Afiliado() sesion: ISessionNew,
    @Headers('x-isapre') isapre: string,
  ) {
sesion.data.rut;
    return this.service.lista(rutAfiliado, isapre);
  }

  @ApiQuery({
    name: 'token',
    required: true,
    description: 'Token obtenido desde la lista de permisos',
  })
  @ApiHeader({
    name: 'x-rut-afiliado',
    required: true,
    description: 'Solo desarrollo: rutAfiliado para simular sesion',
  })
  @Get('mandato')
  async mandato(
    @Query('token') token: string,
    @Headers('x-rut-afiliado') rutAfiliado: string,
  ) {
    return this.service.mandato(token, rutAfiliado);
  }

  @ApiHeader({
    name: 'x-rut-afiliado',
    required: true,
    description: 'Solo desarrollo: rutAfiliado para simular sesion',
  })
  @ApiBody({
    type: AutorizarConsentimientoDto,
  })
  @Post('autorizar')
  async autorizar(
    @Body() body: AutorizarConsentimientoDto,
    @Headers('x-rut-afiliado') rutAfiliado: string,
  ) {
    return this.service.autorizar(body, rutAfiliado);
  }

  @ApiHeader({
    name: 'x-rut-afiliado',
    required: true,
    description: 'Solo desarrollo: rutAfiliado para simular sesion',
  })
  @ApiBody({
    type: RevocarConsentimientoDto,
  })
  @Post('revocar')
  async revocar(
    @Body() body: RevocarConsentimientoDto,
    @Headers('x-rut-afiliado') rutAfiliado: string,
  ) {
    return this.service.revocar(body, rutAfiliado);
  }
}