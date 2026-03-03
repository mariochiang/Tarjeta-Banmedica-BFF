import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UFDto } from './dto/uf.dto';
import { IndicadoresService } from './indicadores.service';

@ApiTags('Indicadores')
@Controller({ path: 'indicadores', version: '1' })
export class IndicadoresController {
  constructor(private indicadoresService: IndicadoresService) {}

  @ApiOperation({
    summary: `Permite obtener el valor en pesos de la ultima uf registrada (dia).`,
  })
  @ApiQuery({
    name: 'dia',
    type: String,
    description: 'Fecha de la uf a consultar (formato mm-dd-yyyy)',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'Valor de la ultima uf (uf del dia)',
    type: UFDto,
  })
  @ApiResponse({ status: 404, description: 'UF no encontrada' })
  @ApiResponse({
    status: 500,
    description: 'Error no esperado / Fecha incorrecta',
  })
  @Get('/uf')
  public async getUF(@Query('dia') day: string): Promise<UFDto> {
    const result = await this.indicadoresService.getUfFromCore(day);
    return result;
  }

  @ApiOperation({
    summary: `Permite obtener el valor en pesos del último valor UTM registrado (mes).`,
  })
  @ApiQuery({
    name: 'dia',
    type: Number,
    description: 'Mes de la UTM a consultar (formato 1 = enero)',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'Valor de la ultima UTM',
    type: UFDto,
  })
  @ApiResponse({ status: 404, description: 'UTM no encontrada' })
  @ApiResponse({
    status: 500,
    description: 'Error no esperado / Fecha incorrecta',
  })
  @Get('/utm')
  public async getUTM(@Query('mes') month: number): Promise<UFDto> {
    const result = await this.indicadoresService.getUtmFromCore(month);
    return result;
  }
}
