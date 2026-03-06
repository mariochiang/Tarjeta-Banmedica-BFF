import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';
import {
  IPoolConfig,
  oracleUtil,
} from '@banmedica-org/banmedica-libs-oracle-nest';
import { HttpModule } from '@nestjs/axios';
import { Module, NestModule } from '@nestjs/common';
import { environments } from './common/config/environments';
import { ExternalModule } from './modules/external/external.module';
import { HealthModule } from './modules/health/health-check.module';
import { IndicadoresModule } from './modules/indicadores/indicadores.module';
import { ExcelModule } from './modules/excel/excel.module';
import { ExampleRedisModule } from './modules/ExampleRedis/exampleRedis.module';
import { RedisConfiguration } from '@banmedica-org/banmedica-libs-redis-nest';

// ✅ NUEVO
import { PermisosModule } from './modules/permisos/permisos.module';

@Module({
  imports: [
    HttpModule.register({ global: true, timeout: environments.httpTimeout }),
    HealthModule,
    ExternalModule,
    IndicadoresModule,
    ExcelModule,
    ExampleRedisModule,

    // ✅ NUEVO
    PermisosModule,
  ],
  controllers: [],
  providers: [AppLogger],
})
export class AppModule implements NestModule {
  constructor(private readonly logger: AppLogger) {}

  public async configure() {
    await this.databaseInit();
    await this.redisInit();
  }

  async databaseInit(): Promise<void> {
    try {
      const dataBasePoolConfig: IPoolConfig = environments.databaseConnection;
      this.logger.info('Iniciando conexion a base de datos Oracle');
      const oraclePool = await oracleUtil.initializePool(dataBasePoolConfig);
      this.logger.debug(
        'Se ha establecido la conexion a la base de datos',
        oraclePool.poolAlias,
      );
    } catch (err) {
      this.logger.error('Error al conectarse a la base de datos:', err);
      this.logger.warn(
        `Reintentando en ${environments.databaseConnection.retryDelay / 1000} segundos...`,
      );
      setTimeout(() => {
        this.databaseInit();
      }, environments.databaseConnection.retryDelay);
    }
  }

  async redisInit(): Promise<void> {
    try {
      if (!environments.databaseConnectionRedis.REDIS_ENABLED) {
        this.logger.warn(
          'La conexión a Redis está deshabilitada en la configuración.',
        );
        return;
      }
      this.logger.info('Iniciando conexión a Redis');
      RedisConfiguration.initialize(
        {
          host: environments.databaseConnectionRedis.REDIS_WRITER_HOST,
          port: environments.databaseConnectionRedis.REDIS_WRITER_PORT,
          retryStrategyMs:
            environments.databaseConnectionRedis.REDIS_WRITER_RETRY_TIMEOUT_MS,
          connectTimeoutMs:
            environments.databaseConnectionRedis.REDIS_WRITER_TIMEOUT_MS,
        },
        {
          host: environments.databaseConnectionRedis.REDIS_READER_HOST,
          port: environments.databaseConnectionRedis.REDIS_READER_PORT,
          retryStrategyMs:
            environments.databaseConnectionRedis.REDIS_READER_RETRY_TIMEOUT_MS,
          connectTimeoutMs:
            environments.databaseConnectionRedis.REDIS_READER_TIMEOUT_MS,
        },
      );
      this.logger.debug('Conexión a Redis establecida correctamente');
    } catch (err) {
      this.logger.error('Error al conectarse a Redis:', err);
      this.logger.warn(
        `Reintentando en ${environments.databaseConnection.retryDelay / 1000} segundos...`,
      );
      setTimeout(() => {
        this.redisInit();
      }, environments.databaseConnection.retryDelay);
    }
  }
}