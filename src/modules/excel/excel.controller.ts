import { Controller, Get, Res } from '@nestjs/common';
import { Response } from 'express';
import { ExcelService } from './excel.services';
import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';

@Controller({ path: 'excel', version: '1' })
export class ExcelController {
  constructor(
    private excelService: ExcelService,
    private readonly logger: AppLogger,
  ) { }

  @Get()
  async downloadExcel(@Res() res: Response) {
    this.logger.log('downloadExcel()');
    return await this.excelService.getFile(res);
  }


}
