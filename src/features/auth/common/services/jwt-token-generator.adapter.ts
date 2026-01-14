import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ITokenGenerator, TokenPayload } from '@/features/auth/common/interfaces/token-generator.interface';
import { TokenExpiredError, TokenInvalidError } from '@/features/auth/login/domain/errors/auth.errors';

@Injectable()
export class JwtTokenGeneratorAdapter implements ITokenGenerator {
    constructor(private readonly jwtService: JwtService) { }

    async generateAccessToken(payload: TokenPayload): Promise<string> {
        return this.jwtService.signAsync(payload, {
            expiresIn: process.env.JWT_EXPIRES_IN || '1d',
        });
    }

    async generateRefreshToken(userId: string): Promise<string> {
        return this.jwtService.signAsync(
            { sub: userId, type: 'refresh' },
            {
                expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
            }
        );
    }

    async verifyToken(token: string): Promise<TokenPayload> {
        try {
            const payload = await this.jwtService.verifyAsync(token);
            return {
                sub: payload.sub,
                email: payload.email,
                iat: payload.iat,
                exp: payload.exp,
            };
        } catch (error) {
            if (error.name === 'TokenExpiredError') {
                throw new TokenExpiredError();
            }
            throw new TokenInvalidError();
        }
    }

    async verifyRefreshToken(token: string): Promise<{ userId: string }> {
        try {
            const payload = await this.jwtService.verifyAsync(token);
            if (payload.type !== 'refresh') {
                throw new TokenInvalidError();
            }
            return { userId: payload.sub };
        } catch (error) {
            if (error.name === 'TokenExpiredError') {
                throw new TokenExpiredError();
            }
            throw new TokenInvalidError();
        }
    }
}
