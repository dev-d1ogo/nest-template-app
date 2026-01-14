import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/shared/infra/prisma/prisma.service';
import type { IUserRepository } from '@/features/auth/login/domain/user.repository.interface';
import { User } from '@/features/auth/login/domain/user.entity';

@Injectable()
export class PrismaUserRepositoryAdapter implements IUserRepository {
    constructor(private readonly prisma: PrismaService) { }

    async findByEmail(email: string): Promise<User | null> {
        const user = await this.prisma.user.findUnique({
            where: { email },
        });

        return user ? new User(user.id, user.email, user.password, user.createdAt, user.updatedAt) : null;
    }

    async findById(id: string): Promise<User | null> {
        const user = await this.prisma.user.findUnique({
            where: { id },
        });

        return user ? new User(user.id, user.email, user.password, user.createdAt, user.updatedAt) : null;
    }

    async create(user: User): Promise<User> {
        const created = await this.prisma.user.create({
            data: {
                email: user.email,
                password: user.password,
            },
        });

        return new User(created.id, created.email, created.password, created.createdAt, created.updatedAt);
    }

    async update(id: string, data: Partial<User>): Promise<User> {
        const updated = await this.prisma.user.update({
            where: { id },
            data: {
                ...(data.email && { email: data.email }),
                ...(data.password && { password: data.password }),
            },
        });

        return new User(updated.id, updated.email, updated.password, updated.createdAt, updated.updatedAt);
    }

    async delete(id: string): Promise<void> {
        await this.prisma.user.delete({
            where: { id },
        });
    }
}
