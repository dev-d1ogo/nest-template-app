import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { AuthenticatedRequest } from '@/features/auth/common/guards/jwt-auth.guard';

export interface UserPayload {
    id: string;
    email: string;
}

/**
 * Decorator que extrai o usuário atual do request
 * 
 * @example
 * ```typescript
 * @Get('profile')
 * @Auth()
 * async getProfile(@CurrentUser() user: UserPayload) {
 *   return user;
 * }
 * ```
 */
export const CurrentUser = createParamDecorator(
    (data: unknown, ctx: ExecutionContext): UserPayload => {
        const request = ctx.switchToHttp().getRequest<AuthenticatedRequest>();
        return request.user;
    },
);
