import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ExampleRedisController } from './exampleRedis.controller';
import { ExampleRedisService } from './exampleRedis.services';
import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';

@Module({
  imports: [HttpModule],
  controllers: [ExampleRedisController],
  providers: [ExampleRedisService, AppLogger],
  exports: [],
})
export class ExampleRedisModule {}
