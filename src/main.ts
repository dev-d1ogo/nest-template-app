import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configurar CORS
  app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Configurar prefixo global da API
  app.setGlobalPrefix('api', { exclude: ['/'] });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
