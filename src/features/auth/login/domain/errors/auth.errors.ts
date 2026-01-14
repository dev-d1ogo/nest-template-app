import { ApplicationError } from '@/shared/errors/application-error';
import { AuthErrorType } from '@/shared/errors/error-types';

export class InvalidCredentialsError extends ApplicationError<AuthErrorType> {
    constructor() {
        super({
            message: 'Invalid credentials provided',
            code: 401,
            type: AuthErrorType.INVALID_CREDENTIALS,
        });
    }
}

export class UserNotFoundError extends ApplicationError<AuthErrorType> {
    constructor() {
        super({
            message: 'User not found',
            code: 404,
            type: AuthErrorType.USER_NOT_FOUND,
        });
    }
}

export class EmailAlreadyExistsError extends ApplicationError<AuthErrorType> {
    constructor() {
        super({
            message: 'Email already exists',
            code: 409,
            type: AuthErrorType.EMAIL_ALREADY_EXISTS,
        });
    }
}

export class TokenExpiredError extends ApplicationError<AuthErrorType> {
    constructor() {
        super({
            message: 'Token has expired',
            code: 401,
            type: AuthErrorType.TOKEN_EXPIRED,
        });
    }
}

export class TokenInvalidError extends ApplicationError<AuthErrorType> {
    constructor() {
        super({
            message: 'Token is invalid',
            code: 401,
            type: AuthErrorType.TOKEN_INVALID,
        });
    }
}
