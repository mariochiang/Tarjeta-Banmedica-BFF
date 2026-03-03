
import { Injectable } from '@nestjs/common';

import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';

import * as fs from 'fs';
import * as path from 'path';
import * as ExcelJS from 'exceljs';
import { Response } from 'express';

@Injectable()
export class ExcelService {

  constructor(
    private readonly logger: AppLogger,
  ) {
  }
  private readonly filePath = path.join(process.cwd(), 'src/modules/excel/dummy_data.json');

  async getFile(res: Response): Promise<void> {

    try {

      this.logger.log('Generando archivo Excel');
      this.logger.log('filePath : ', this.filePath);

      const dataStream = fs.createReadStream(this.filePath, { encoding: 'utf8' });

      const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({ stream: res });
      const worksheet = workbook.addWorksheet('Resultados');

      let isHeaderAdded = false;
      let buffer = '';

      dataStream.on('data', (chunk) => {
        buffer += chunk;
      });

      dataStream.on('end', async () => {
        const data = JSON.parse(buffer);

        // Agregamos encabezados solo una vez
        if (!isHeaderAdded) {
          worksheet.addRow(Object.keys(data[0])).commit();
          isHeaderAdded = true;
        }

        // Transformamos los datos en filas de Excel
        data.forEach(row => worksheet.addRow(Object.values(row)).commit());

        await workbook.commit();
        this.logger.log('Archivo Excel generado exitosamente');
      });

      res.header('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.header('Content-Disposition', 'attachment; filename=resultados_stream.xlsx');

    } catch (error) {
      throw new Error('Error al crear Excel', { cause: error });
    }
  }

}