import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { environments } from 'src/common/config/environments';

export interface ErrorResponse {
  statusCode: number;
  message: string;
  details?: any;
}

@Catch()
export class CatchEverythingFilter implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const { httpAdapter } = this.httpAdapterHost;

    const ctx = host.switchToHttp();

    const httpStatus =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const responseBody: ErrorResponse = {
      statusCode: httpStatus,
      message: HttpStatus[httpStatus],
    };

    if (exception instanceof HttpException) {
      responseBody.message = (exception as HttpException).message;
    }

    if (
      environments.env === 'development' &&
      !(exception instanceof HttpException)
    ) {
      responseBody.details = exception as Error;
    }

    httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus);
  }
}
