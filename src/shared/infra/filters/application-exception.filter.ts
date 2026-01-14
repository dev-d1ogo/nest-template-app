import { ExceptionFilter, Catch, ArgumentsHost, Injectable } from '@nestjs/common';
import { Response } from 'express';
import { ApplicationError } from '@/shared/errors/application-error';
import { ValidationError } from '@/shared/errors/validation-error';
import { ErrorDispatcherService } from '@/shared/infra/error-dispatcher.service';

@Catch(ApplicationError)
@Injectable()
export class ApplicationExceptionFilter implements ExceptionFilter {
  constructor(private readonly errorDispatcher: ErrorDispatcherService) { }

  catch(exception: ApplicationError<any>, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    if (exception instanceof ValidationError) {
      return response.status(exception.code).json({
        statusCode: exception.code,
        message: exception.message,
        type: exception.type,
        errors: exception.errors,
      });
    }

    return response.status(exception.code).json({
      statusCode: exception.code,
      message: exception.message,
      type: exception.type,
    });
  }
}
