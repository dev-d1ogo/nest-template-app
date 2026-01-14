import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { RefreshTokenUseCase } from '@/features/auth/refresh-token/domain/use-cases/refresh-token.use-case';
import { RequestValidator } from '@/shared/validators/request-validator';
import { refreshTokenSchema } from '@/features/auth/refresh-token/data/refresh-token.schema';
import { RefreshTokenResponseDTO } from '@/features/auth/refresh-token/data/refresh-token.dto';

@Controller('auth')
export class RefreshTokenController {
    constructor(private readonly refreshTokenUseCase: RefreshTokenUseCase) { }

    @Post('refresh')
    @HttpCode(HttpStatus.OK)
    async refresh(@Body() body: unknown): Promise<RefreshTokenResponseDTO> {
        // Validação usando RequestValidator
        const validatedData = RequestValidator.validate(body, refreshTokenSchema);

        const result = await this.refreshTokenUseCase.execute({
            refreshToken: validatedData.refresh_token,
        });

        return {
            access_token: result.accessToken,
            refresh_token: result.refreshToken,
        };
    }
}
