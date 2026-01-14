import { UseGuards, applyDecorators } from '@nestjs/common';
import { JwtAuthGuard } from '@/features/auth/common/guards/jwt-auth.guard';

/**
 * Decorator que aplica autenticação JWT ao endpoint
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
export const Auth = () => applyDecorators(UseGuards(JwtAuthGuard));
