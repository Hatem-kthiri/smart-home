// src/app/app.service.ts

import { Injectable } from '@nestjs/common';

@Injectable()
// ⭐️ Utilisation de l'exportation nommée standard (SANS 'default').
// Ceci corrige l'erreur de compilation TS2614.
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}