// src/app/app.controller.ts

import { Controller, Get } from '@nestjs/common';
// ⭐️ Utilisation de l'importation nommée standard (avec accolades)
import { AppService } from './app.service'; 

@Controller()
export class AppController {
  // Injection du service dans le constructeur
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}