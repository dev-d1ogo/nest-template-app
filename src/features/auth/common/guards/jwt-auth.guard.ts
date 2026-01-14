import { Injectable, CanActivate, ExecutionContext, Inject } from '@nestjs/common';
import { Request } from 'express';
import type { IAuthService } from '@/features/auth/common/interfaces/auth-service.interface';
import { TokenInvalidError, TokenExpiredError } from '@/features/auth/login/domain/errors/auth.errors';

export interface AuthenticatedRequest extends Request {
    user: {
        id: string;
        email: string;
    };
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(
        @Inject('IAuthService')
        private readonly authService: IAuthService,
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
        const token = this.extractTokenFromHeader(request);

        if (!token) {
            throw new TokenInvalidError();
        }

        try {
            const payload = await this.authService.verifyToken(token);

            // Adiciona o usuário no request para uso nos controllers
            request.user = {
                id: payload.sub,
                email: payload.email,
            };

            return true;
        } catch (error) {
            // Os erros específicos já são lançados pelo authService.verifyToken
            // Apenas re-lançamos para manter a cadeia de erros
            throw error;
        }
    }

    private extractTokenFromHeader(request: Request): string | undefined {
        const authHeader = request.headers.authorization;

        if (!authHeader) {
            return undefined;
        }

        const [type, token] = authHeader.split(' ');

        if (type !== 'Bearer' || !token) {
            return undefined;
        }

        return token;
    }
}
