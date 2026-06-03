import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log'],
  });

  app.setGlobalPrefix('api');

  app.use(cookieParser());

  app.enableCors({
    origin: process.env['CORS_ORIGIN'] ?? 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new ResponseInterceptor());

  const swaggerConfig = new DocumentBuilder()
    .setTitle('REfashion Match API')
    .setDescription('API da plataforma REfashion Match — Marketplace de moda circular')
    .setVersion('1.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      'access-token',
    )
    .addCookieAuth('refreshToken')
    .addTag('auth', 'Autenticação e sessão')
    .addTag('users', 'Gestão de usuários e perfis')
    .addTag('products', 'Marketplace de produtos')
    .addTag('matches', 'Sistema de match')
    .addTag('conversations', 'Chat e mensagens')
    .addTag('projects', 'Projetos de transformação')
    .addTag('green-points', 'Pontos verdes e recompensas')
    .addTag('notifications', 'Notificações')
    .addTag('admin', 'Painel administrativo')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  const port = process.env['PORT'] ?? 3001;
  await app.listen(port);

  console.log(`\n🚀 REfashion Match API`);
  console.log(`   http://localhost:${port}/api`);
  console.log(`   Swagger: http://localhost:${port}/docs\n`);
}

bootstrap().catch((err) => {
  console.error('Falha ao iniciar a aplicação:', err);
  process.exit(1);
});
