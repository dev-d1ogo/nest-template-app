import { Injectable, Inject } from '@nestjs/common';
import type { Usecase } from '@/shared/domain/usecase.interface';
import type { IUserRepository } from '@/features/auth/login/domain/user.repository.interface';
import type { IAuthService } from '@/features/auth/common/interfaces/auth-service.interface';
import { InvalidCredentialsError } from '@/features/auth/login/domain/errors/auth.errors';

export interface LoginInput {
    email: string;
    password: string;
}

export interface LoginOutput {
    accessToken: string;
    refreshToken: string;
}

@Injectable()
export class LoginUseCase implements Usecase<LoginInput, LoginOutput> {
    constructor(
        @Inject('IUserRepository')
        private readonly userRepository: IUserRepository,
        @Inject('IAuthService')
        private readonly authService: IAuthService,
    ) { }

    async execute(input: LoginInput): Promise<LoginOutput> {
        const user = await this.userRepository.findByEmail(input.email);
        if (!user) {
            throw new InvalidCredentialsError();
        }

        const isValidPassword = await this.authService.verifyPassword(
            input.password,
            user.password
        );
        if (!isValidPassword) {
            throw new InvalidCredentialsError();
        }

        const accessToken = await this.authService.generateToken(user);
        const refreshToken = await this.authService.generateRefreshToken(user.id);

        return {
            accessToken,
            refreshToken,
        };
    }
}
