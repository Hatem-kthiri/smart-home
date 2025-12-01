import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MqttModule } from './mqtt/mqtt.module';
import { DevicesModule } from './devices/devices.module';

@Module({
  // ⭐️ CORRECTION : Ajouter les deux modules ici pour l'initialisation.
  imports: [MqttModule, DevicesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}