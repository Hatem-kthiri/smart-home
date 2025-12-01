import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // ⭐️ CORRECTION CRUCIALE : Activer CORS (Cross-Origin Resource Sharing)
  // Ceci est nécessaire pour que le frontend (port 8080) puisse parler au backend (port 3000).
  app.enableCors(); 
  
  await app.listen(process.env.PORT || 3000);
}
bootstrap();