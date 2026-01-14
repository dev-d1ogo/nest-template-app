import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';

// Features
import { AuthModule } from '@/features/auth/auth.module';

// Shared
import { ErrorDispatcherService } from '@/shared/infra/error-dispatcher.service';
import { ApplicationExceptionFilter } from '@/shared/infra/filters/application-exception.filter';
import { GlobalExceptionFilter } from '@/shared/infra/filters/global-exception.filter';

@Module({
  imports: [AuthModule],
  controllers: [],
  providers: [
    ErrorDispatcherService,
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,      // Primeiro (mais geral)
    },
    {
      provide: APP_FILTER,
      useClass: ApplicationExceptionFilter, // Segundo (mais específico)
    },
  ],
})
export class AppModule { }
