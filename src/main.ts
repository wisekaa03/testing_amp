import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module';

async function bootstrap() {
  const PORT = process.env.PORT ?? 3000;
  const API_URL = process.env.API_URL ?? `http://localhost:${PORT}`;

  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api').useGlobalPipes(new ValidationPipe());

  const config = new DocumentBuilder()
    .setTitle('AMP example')
    .setDescription('The AMP API description')
    .setVersion('1.0')
    .addTag('Events', 'Мероприятия', {
      description: 'Мероприятия',
      url: `${API_URL}/events`,
    })
    .addTag('Bookings', 'Бронирования', {
      description: 'Бронирования',
      url: `${API_URL}/bookings`,
    })
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(PORT);
}
void bootstrap();
