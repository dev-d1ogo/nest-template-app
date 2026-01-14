import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

// Controllers
import { LoginController } from '@/features/auth/login/presentation/login.controller';
import { RefreshTokenController } from '@/features/auth/refresh-token/presentation/refresh-token.controller';
import { ProfileController } from '@/features/auth/login/presentation/profile.controller';

// Use Cases
import { LoginUseCase } from '@/features/auth/login/domain/use-cases/login.use-case';
import { RefreshTokenUseCase } from '@/features/auth/refresh-token/domain/use-cases/refresh-token.use-case';

// Services
import { AuthService } from '@/features/auth/common/services/auth.service';
import { BcryptPasswordHasherAdapter } from '@/features/auth/common/services/bcrypt-password-hasher.adapter';
import { JwtTokenGeneratorAdapter } from '@/features/auth/common/services/jwt-token-generator.adapter';

// Guards
import { JwtAuthGuard } from '@/features/auth/common/guards/jwt-auth.guard';

// Repository
import { PrismaUserRepositoryAdapter } from '@/shared/repository/prisma-user-repository.adapter';
import { PrismaService } from '@/shared/infra/prisma/prisma.service';

@Module({
    imports: [
        JwtModule.register({
            secret: process.env.JWT_SECRET || 'your-secret-key',
            signOptions: { expiresIn: process.env.JWT_EXPIRES_IN || '1d' },
        }),
    ],
    controllers: [LoginController, RefreshTokenController, ProfileController],
    providers: [
        // Use Cases
        LoginUseCase,
        RefreshTokenUseCase,

        // Services
        AuthService,
        BcryptPasswordHasherAdapter,
        JwtTokenGeneratorAdapter,

        // Guards
        JwtAuthGuard,

        // Repository
        PrismaUserRepositoryAdapter,
        PrismaService,

        // Interface bindings
        {
            provide: 'IUserRepository',
            useClass: PrismaUserRepositoryAdapter,
        },
        {
            provide: 'IAuthService',
            useClass: AuthService,
        },
        {
            provide: 'IPasswordHasher',
            useClass: BcryptPasswordHasherAdapter,
        },
        {
            provide: 'ITokenGenerator',
            useClass: JwtTokenGeneratorAdapter,
        },
    ],
    exports: [
        'IUserRepository',
        'IAuthService',
        'IPasswordHasher',
        'ITokenGenerator',
    ],
})
export class AuthModule { }
