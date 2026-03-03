import { ApiProperty } from '@nestjs/swagger';

export class UFDto {
  @ApiProperty({ description: 'valor de la uf' })
  exchange: number;
}
