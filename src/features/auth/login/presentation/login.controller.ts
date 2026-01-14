import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { LoginUseCase } from '@/features/auth/login/domain/use-cases/login.use-case';
import { RequestValidator } from '@/shared/validators/request-validator';
import { loginSchema } from '@/features/auth/login/data/login.schema';
import { LoginResponseDTO } from '@/features/auth/login/data/login.dto';

@Controller('auth')
export class LoginController {
    constructor(private readonly loginUseCase: LoginUseCase) { }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    async login(@Body() body: unknown): Promise<LoginResponseDTO> {
        // Validação usando RequestValidator
        const validatedData = RequestValidator.validate(body, loginSchema);

        const result = await this.loginUseCase.execute({
            email: validatedData.email,
            password: validatedData.password,
        });

        return {
            access_token: result.accessToken,
            refresh_token: result.refreshToken,
        };
    }
}
