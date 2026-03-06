import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class AutorizarConsentimientoDto {
  @ApiProperty({
    description: 'Token obtenido desde la lista de permisos',
    example: 'token-ejemplo',
  })
  @IsString()
  @IsNotEmpty()
  token!: string;

  @ApiProperty({
    description: 'RUT del beneficiario cifrado',
    example: 'rut-beneficiario-cifrado',
  })
  @IsString()
  @IsNotEmpty()
  rutBeneficiario!: string;
}