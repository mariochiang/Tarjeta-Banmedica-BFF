import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';
import { HttpModule } from '@nestjs/axios';
import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { environments } from './common/config/environments';
import { PermisosModule } from './modules/permisos/permisos.module';
import { HealthController } from './health.controller';
import {
  createClientSession,
  createExecutiveSession,
} from '@banmedica-org/banmedica-main-libs/dist/jwt/sessiontoken.middleware';
import * as TraceabilityMiddleware from '@banmedica-org/banmedica-main-libs/dist/traceability/traceability.middleware';
import { ChannelStorageMiddleware } from '@banmedica-org/banmedica-main-libs/dist/temporal-storage/channel-temporal-storage.middleware';
import { SessionStorageProvider } from '@banmedica-org/banmedica-main-libs/dist/providers/framework/session-storage.provider';
import * as jwtUtil from '@banmedica-org/banmedica-main-libs/dist/jwt/jwt.util';
import * as paramsUtil from '@banmedica-org/banmedica-main-libs/dist/parameter/module-parameter.util';
import * as env from './common/config/environments';
import axios, { AxiosRequestConfig } from 'axios';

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
export class AppModule implements NestModule {

  async configure(consumer: MiddlewareConsumer) {
    await paramsUtil.createParameterManager();
 
    const sessionStorageMid = new ChannelStorageMiddleware(
      new SessionStorageProvider(env.environments.framework.host, env.environments.framework.timeout)
    );
 
    // se inicializa middleware de trazabilidad
    consumer
      .apply(
        sessionStorageMid.getAfiliadoStorage(),
        async (request: any, response: any, next: any) => {
          if (String(request.excludeSession) === 'true') {
            return next();
          }
          // se recupera el token JWT
          const jwtToken = jwtUtil.getStringToken(request);
          try {
            if (String(process.env.TEST_MODE) !== 'true') {
              // se obtiene objeto almacenado en sesion
              const options: AxiosRequestConfig = {
                method: 'GET',
                timeout: env.environments.framework.timeout,
                headers: {
                  Authorization: `Bearer ${jwtToken}`,
                },
              };
              const r = await axios.get(
                `${env.environments.framework.host}/api/v1/session/storage/Ejecutivo}`,
                options
              );
              let storageResponse;
              if (r && r.data && r.data.data) {
                storageResponse = {
                  data: r.data.data,
                };
              } else {
                storageResponse = {
                  data: null,
                };
              }
              if (storageResponse) {
                if (!request.locals) {
                  request.locals = {};
                  request.locals.storage = {};
                  response.locals.storage = {};
                }
                // se almacena la respuesta del servicio en locals
                request.locals.storage['Ejecutivo'] = storageResponse;
                response.locals.storage['Ejecutivo'] = storageResponse;
              }
            } else {
              const storageResponse = jwtUtil.decodeToken(request);
              if (!request.locals) {
                request.locals = {};
                request.locals.storage = {};
                response.locals.storage = {};
              }
              // se almacena la respuesta del servicio en locals
              request.locals.storage['Ejecutivo'] = storageResponse;
              response.locals.storage['Ejecutivo'] = storageResponse;
            }
            return next();
          } catch (err) {
            return next();
          }
        },
        createClientSession(),
        createExecutiveSession(),
        TraceabilityMiddleware.traceabilityInicializator(
          env.MODULE_ID,
          env.CHANNEL_ID,
          env.AGENCY_ID,
          env.environments.trace.host
        )
      )
      .exclude({ path: 'health', method: RequestMethod.GET })
      .forRoutes({ path: '*wild', method: RequestMethod.ALL });
  }
}