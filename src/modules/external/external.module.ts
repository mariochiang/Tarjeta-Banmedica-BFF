import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ExternalController } from './external.controller';
import { ExternalService } from './external.services';
import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';

@Module({
  imports: [HttpModule],
  controllers: [ExternalController],
  providers: [ExternalService, AppLogger],
  exports: [],
})
export class ExternalModule {}
