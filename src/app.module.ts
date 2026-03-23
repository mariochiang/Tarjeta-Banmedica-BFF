import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';
import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { environments } from './common/config/environments';
import { PermisosModule } from './modules/permisos/permisos.module';

@Module({
  imports: [
    HttpModule.register({
      global: true,
      timeout: environments.httpTimeout,
    }),
    PermisosModule,
  ],
  controllers: [],
  providers: [AppLogger],
})
export class AppModule {}