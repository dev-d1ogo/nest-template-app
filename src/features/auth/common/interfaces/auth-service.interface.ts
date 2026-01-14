import { User } from '@/features/auth/login/domain/user.entity';

export interface IAuthService {
    verifyPassword(password: string, hashedPassword: string): Promise<boolean>;
    generateToken(user: User, expiresIn?: string): Promise<string>;
    generateRefreshToken(userId: string): Promise<string>;
    verifyToken(token: string): Promise<{ sub: string; email: string }>;
    verifyRefreshToken(token: string): Promise<{ userId: string }>;
}
