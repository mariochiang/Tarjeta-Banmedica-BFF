import { Controller, Delete, Get, Post, Put, Res } from '@nestjs/common';
import { Response } from 'express';
import { ExampleRedisService } from './exampleRedis.services';
import { AppLogger } from '@banmedica-org/banmedica-libs-logger-nest';

@Controller({ path: 'ExampleRedis', version: '1.0' })
export class ExampleRedisController {
  constructor(
    private exampleRedisService: ExampleRedisService,
    private readonly logger: AppLogger,
  ) { }

  @Post('/')
  async setExampleRedis() {
    this.logger.log('setExampleRedis()');
    return await this.exampleRedisService.set();
  }

  @Get('/')
  async getExampleRedis() {
    this.logger.log('getExampleRedis()');
    return await this.exampleRedisService.get();
  }
  @Put('/')
  async putExampleRedis() {
    this.logger.log('getExamputExampleRedispleRedis()');
    return await this.exampleRedisService.Update();
  }
    @Delete('/')
  async deleteExampleRedis() {
    this.logger.log('deleteExampleRedis()');
    return await this.exampleRedisService.del();
  }
}
