import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import 'colors';
import * as dotenv from 'dotenv';
import { AllExceptionsFilter } from './all-exceptions.filter';
import { AppModule } from './app.module';

dotenv.config();

async function bootstrap() {
  const port = process.env.PORT || 9000;
  const app = await NestFactory.create(AppModule);

  // ✅ MUST be before listen
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.useGlobalFilters(new AllExceptionsFilter());

  await app.listen(port);
  console.log(`Server is running on port ${port}`.bgGreen.black);
}

bootstrap();
