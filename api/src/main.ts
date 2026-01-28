import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle('API Sesi Comercial')
    .setDescription('Documentação da API do time de melhorias voltada para o SESI comercial')
    .setVersion('1.0')
    .addTag('sesi-comercial')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

   app.enableCors({
    origin: ['http://localhost:4200', 'https://meusite.com'], 
    methods: 'GET',
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
