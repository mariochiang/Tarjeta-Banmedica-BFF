
import { Injectable } from '@nestjs/common';

import { RedisConfiguration } from '@banmedica-org/banmedica-libs-redis-nest';
import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';


@Injectable()
export class ExampleRedisService {
   constructor(
      private readonly logger: AppLogger,
    ) {
    }
  private readonly testKey = 'test-key';
  private readonly body = {
    codPlan: "VIDASM2003/11F",
    isapre: "B",
    page: 1,
    page_size: 10,
    query: "PEDRO SANTIAGO ",
    rutBeneficiario: 12748906,
    rutTitular: 12748906,
    secuencia: 0,
    sort: "asc"
  };
  private readonly body2 = {
    codPlan: "VIDASM2003/11F"   
  };
  async set(): Promise<any> {

    try {
     await RedisConfiguration.set({ key: this.testKey, value: this.body, ttlSeconds: 60 });

      const result = await RedisConfiguration.get({ key: this.testKey});
      this.logger.log(result);
      return result;

    } catch (error) {
      this.logger.error('Error en setExample:', error);

    }
  }

  async get(): Promise<any> {
    try {  
      const result = await RedisConfiguration.get({ key: this.testKey});
      this.logger.log(result);
      return result;

    } catch (error) {
      this.logger.error('Error en getExample:', error);

    }
  }

    async del(): Promise<any> {
    try {
     
     const result =   await RedisConfiguration.del({ key: this.testKey});
     const dato = await RedisConfiguration.get({ key: this.testKey});
      this.logger.log(dato);
      return result;

    } catch (error) {
      this.logger.error('Error en setExample:', error);

    }
  }

    async Update(): Promise<any> {
    try {
           await RedisConfiguration.update({key: this.testKey, newValue: this.body2, ttlSeconds: 60 });

      const result = await RedisConfiguration.get({ key: this.testKey});
      this.logger.log(result);
      return result;
    } catch (error) {
      this.logger.error('Error en setExample:', error);

    }
  }
}