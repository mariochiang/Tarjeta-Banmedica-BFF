import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ExcelController } from './excel.controller';
import { ExcelService } from './excel.services';
import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';

@Module({
  imports: [HttpModule],
  controllers: [ExcelController],
  providers: [ExcelService, AppLogger],
  exports: [],
})
export class ExcelModule {}
