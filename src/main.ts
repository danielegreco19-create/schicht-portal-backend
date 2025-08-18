import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });

  // Render gibt die Portnummer über ENV vor
  const port = process.env.PORT ? Number(process.env.PORT) : 3000;

  // (optional) CORS etwas strikter – deine Domain erlauben
  // app.enableCors({ origin: ['https://danielegre.co'], credentials: true });

  await app.listen(port);
  console.log(`API läuft auf Port ${port}`);
}
bootstrap();
