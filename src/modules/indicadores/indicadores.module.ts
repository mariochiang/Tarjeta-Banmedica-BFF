import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';
import { Module } from '@nestjs/common';
import { IndicadoresController } from './indicadores.controller';
import { IndicadoresService } from './indicadores.service';
import { IndicadoresProvider } from './providers/indicadores.provider';

@Module({
  controllers: [IndicadoresController],
  providers: [IndicadoresService, IndicadoresProvider, AppLogger],
})
export class IndicadoresModule {}
