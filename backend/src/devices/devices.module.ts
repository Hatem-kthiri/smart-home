import { Module } from '@nestjs/common';
import { DevicesController } from './devices.controller';
import { DevicesService } from './devices.service';
import { MqttModule } from '../mqtt/mqtt.module'; // 1. Assurez-vous d'importer le module MQTT

@Module({
  // ⭐️ CORRECTION CRUCIALE : Le DevicesModule DOIT IMPORTER le MqttModule.
  // C'est ce qui permet d'utiliser MqttService dans DevicesController.
  imports: [MqttModule], 
  
  controllers: [DevicesController],
  
  // ⭐️ CORRECTION : Le service doit être un fournisseur pour être injecté.
  providers: [DevicesService], 
})
export class DevicesModule {}