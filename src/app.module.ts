import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';
import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { environments } from './common/config/environments';
import { PermisosModule } from './modules/permisos/permisos.module';
import { HealthController } from './health.controller';

@Module({
  imports: [
    HttpModule.register({
      global: true,
      timeout: environments.httpTimeout,
    }),
    PermisosModule,
  ],
  controllers: [HealthController],
  providers: [AppLogger],
})
export class AppModule {}