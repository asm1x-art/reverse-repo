import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const ORIGINS: string[] = [];

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Cringepay Admin TECH API')
    .setDescription('Логи, фильтры, блокировки, лимиты и т.д.')
    .setVersion('1.0')
    .build();

  app.setGlobalPrefix('api/tech');
  const document = SwaggerModule.createDocument(app, config);

  // Только Swagger UI
  SwaggerModule.setup('docs', app, document, {
    useGlobalPrefix: true,
    swaggerOptions: {
      url: '/api/tech/docs-json',
    },
  });

  app.enableCors({
    origin: ORIGINS,
    credentials: false,
  });

  await app.listen(15000, '0.0.0.0');

  console.log('🚀 Application is running on: http://localhost:15000');
  console.log('📚 Swagger UI: http://localhost:15000/api/tech/docs');
  console.log('🔧 JSON Schema: http://localhost:15000/api/tech/docs-json');
}

bootstrap().catch((e) => console.log(e));
