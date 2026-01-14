import { ExceptionFilter, Catch, ArgumentsHost, Injectable, Logger } from '@nestjs/common';
import { Response } from 'express';
import { ApplicationError } from '@/shared/errors/application-error';
import { ErrorDispatcherService } from '@/shared/infra/error-dispatcher.service';

@Catch()
@Injectable()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  constructor(private readonly errorDispatcher: ErrorDispatcherService) { }

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    // Log do erro não tratado
    this.logger.error({
      message: "Unhandled Exception Caught",
      exception: exception instanceof Error ? exception.message : String(exception),
      stack: exception instanceof Error ? exception.stack : undefined,
    });

    // Usar ErrorDispatcher para padronizar resposta
    const handledError = this.errorDispatcher.dispatch(exception);

    response.status(handledError.code).json({
      statusCode: handledError.code,
      message: handledError.message,
      type: handledError.type,
    });
  }
}
