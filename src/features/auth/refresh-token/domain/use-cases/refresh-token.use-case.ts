import { Injectable, Inject } from '@nestjs/common';
import type { Usecase } from '@/shared/domain/usecase.interface';
import type { IUserRepository } from '@/features/auth/login/domain/user.repository.interface';
import type { IAuthService } from '@/features/auth/common/interfaces/auth-service.interface';
import { UserNotFoundError } from '@/features/auth/login/domain/errors/auth.errors';

export interface RefreshTokenInput {
    refreshToken: string;
}

export interface RefreshTokenOutput {
    accessToken: string;
    refreshToken: string;
}

@Injectable()
export class RefreshTokenUseCase implements Usecase<RefreshTokenInput, RefreshTokenOutput> {
    constructor(
        @Inject('IUserRepository')
        private readonly userRepository: IUserRepository,
        @Inject('IAuthService')
        private readonly authService: IAuthService,
    ) { }

    async execute(input: RefreshTokenInput): Promise<RefreshTokenOutput> {
        // 1. Verificar refresh token
        const { userId } = await this.authService.verifyRefreshToken(input.refreshToken);

        // 2. Buscar usuário
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new UserNotFoundError();
        }

        // 3. Gerar novos tokens
        const accessToken = await this.authService.generateToken(user);
        const refreshToken = await this.authService.generateRefreshToken(user.id);

        return {
            accessToken,
            refreshToken,
        };
    }
}
