import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    // Development: allow all origins to avoid CORS issues with local frontend
    app.enableCors({ origin: true, credentials: true });
  } else {
    // Production: restrict origins as needed (replace with your domain)
    app.enableCors({ origin: ['http://localhost:5173/'], credentials: true });
  }

  // Optional: add a global prefix so API routes are served under `/api`.
  // This makes endpoints like `/auth/register` available at `/api/auth/register`.
  app.setGlobalPrefix('api');

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
