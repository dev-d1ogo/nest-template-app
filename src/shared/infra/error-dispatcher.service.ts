import { Injectable } from '@nestjs/common';
import { ApplicationError } from '@/shared/errors/application-error';
import { ErrorType } from '@/shared/errors/error-types';

@Injectable()
export class ErrorDispatcherService {
    dispatch(error: unknown): ApplicationError<ErrorType> {
        if (error instanceof ApplicationError) {
            return error;
        }

        // Converte erros não tratados em ApplicationError
        return new ApplicationError({
            message: "Internal Server Error",
            code: 500,
            type: ErrorType.INTERNAL_SERVER_ERROR,
        });
    }
}
