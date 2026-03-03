import { Controller, Get } from '@nestjs/common';
import { ExternalService } from './external.services';

@Controller('external')
export class ExternalController {
  constructor(private externalService: ExternalService) {}

  @Get()
  async fetchExternalData() {
    const data = await this.externalService.getExternalData();
    return data;
  }

  @Get('/delay')
  async fetchExternalDataDelay() {
    return new Promise((resolve) =>
      setTimeout(() => resolve('Test Delay'), 200),
    );
  }
}
