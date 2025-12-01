import { Module } from '@nestjs/common';
import { MqttController } from './mqtt.controller';
import { MqttService } from './mqtt.service';

@Module({
  imports: [],
  controllers: [MqttController],
  
  // 1. Déclare MqttService comme fournisseur
  providers: [MqttService],
  
  // ⭐️ 2. CORRECTION CRUCIALE : Exporter MqttService pour qu'il soit
  // disponible pour le DevicesModule qui l'importe.
  exports: [MqttService]
})
export class MqttModule {}