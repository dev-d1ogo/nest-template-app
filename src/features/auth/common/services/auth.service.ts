import { Injectable, Inject } from '@nestjs/common';
import type { IAuthService } from '@/features/auth/common/interfaces/auth-service.interface';
import type { IPasswordHasher } from '@/features/auth/common/interfaces/password-hasher.interface';
import type { ITokenGenerator } from '@/features/auth/common/interfaces/token-generator.interface';
import { User } from '@/features/auth/login/domain/user.entity';

@Injectable()
export class AuthService implements IAuthService {
    constructor(
        @Inject('IPasswordHasher')
        private readonly passwordHasher: IPasswordHasher,
        @Inject('ITokenGenerator')
        private readonly tokenGenerator: ITokenGenerator,
    ) { }

    async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
        return this.passwordHasher.verify(password, hashedPassword);
    }

    async generateToken(user: User, expiresIn?: string): Promise<string> {
        const payload = {
            sub: user.id,
            email: user.email,
        };
        return this.tokenGenerator.generateAccessToken(payload);
    }

    async generateRefreshToken(userId: string): Promise<string> {
        return this.tokenGenerator.generateRefreshToken(userId);
    }

    async verifyToken(token: string): Promise<{ sub: string; email: string }> {
        const payload = await this.tokenGenerator.verifyToken(token);
        return {
            sub: payload.sub,
            email: payload.email,
        };
    }

    async verifyRefreshToken(token: string): Promise<{ userId: string }> {
        return this.tokenGenerator.verifyRefreshToken(token);
    }
}
