import 'dotenv/config';
import './datadog-tracer';

import {
  AppLogger,
  RequestLoggingMiddleware,
} from '@banmedica-org/banmedica-libs-logger-nest';
import { VersioningType } from '@nestjs/common';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';
import { NestFactory } from '@nestjs/core/nest-factory';
import { DocumentBuilder } from '@nestjs/swagger/dist/document-builder';
import { SwaggerModule } from '@nestjs/swagger/dist/swagger-module';
import { AppModule } from './app.module';
import { environments } from './common/config/environments';
import { HttpAdapterHost } from '@nestjs/core';
import { CatchEverythingFilter } from './common/filters/exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  const appLogger = app.get(AppLogger);
  app.useLogger(appLogger);

  app.setGlobalPrefix('api', { exclude: ['health'] });
  app.enableVersioning({
    type: VersioningType.URI,
  });

  app.useGlobalPipes(new ValidationPipe());
  app.enableCors();

  app.use(new RequestLoggingMiddleware().use);

  const httpAdapter = app.get(HttpAdapterHost);
  app.useGlobalFilters(new CatchEverythingFilter(httpAdapter));

  if (environments.env === 'development') {
    const options = new DocumentBuilder()
      .setTitle('Template Nodejs')
      .setDescription('Template de ejemplo de nodejs')
      .setVersion('1.0')
      .build();
    const document = SwaggerModule.createDocument(app, options);
    SwaggerModule.setup('api', app, document);
  }

  const server = await app.listen(environments.port);
  server.setTimeout(environments.serverTimeout);
}

bootstrap();
