import { Injectable } from '@nestjs/common';
import { MqttService } from '../mqtt/mqtt.service';
// Importation de l'interface DeviceStatuses (nécessite d'avoir créé devices.interface.ts)
import { DeviceStatuses } from './devices.interface';

@Injectable()
export class DevicesService {
  // Statut interne de tous les appareils avec les valeurs initiales
  private statuses: DeviceStatuses = {
    light: 'OFF',
    door: 'CLOSED',
    alarm: 'DISARMED',
    thermostat: 21.5, // Température initiale en °C
  };

  // Injection du service MQTT
  constructor(private readonly mqttService: MqttService) {}

  /**
   * Retourne l'état actuel de tous les appareils.
   */
  getStatuses(): DeviceStatuses {
    return this.statuses;
  }

  /**
   * Met à jour l'état interne des appareils binaires (light, door, alarm) et publie sur MQTT.
   * @param device Le nom de l'appareil.
   * @param newStatus Le nouveau statut (e.g., 'ON', 'OPEN', 'ARMED').
   * @returns Le statut mis à jour.
   */
  updateDeviceStatus(device: keyof Omit<DeviceStatuses, 'thermostat'>, newStatus: string): string {
    const normalizedStatus = newStatus.toUpperCase();

    // Logique de mise à jour pour la Lumière
    if (device === 'light' && (normalizedStatus === 'ON' || normalizedStatus === 'OFF')) {
      this.statuses.light = normalizedStatus as 'ON' | 'OFF';
      this.mqttService.publishLightStatus(normalizedStatus);
      return this.statuses.light;
      
    // Logique de mise à jour pour la Porte
    } else if (device === 'door' && (normalizedStatus === 'OPEN' || normalizedStatus === 'CLOSED')) {
      this.statuses.door = normalizedStatus as 'OPEN' | 'CLOSED';
      this.mqttService.publishDoorStatus(normalizedStatus);
      return this.statuses.door;
      
    // Logique de mise à jour pour l'Alarme
    } else if (device === 'alarm' && (normalizedStatus === 'ARMED' || normalizedStatus === 'DISARMED')) {
      this.statuses.alarm = normalizedStatus as 'ARMED' | 'DISARMED';
      this.mqttService.publishAlarmStatus(normalizedStatus);
      return this.statuses.alarm;
    }
    
    // Si la commande n'est pas reconnue, retourne le statut actuel
    return this.statuses[device]; 
  }
  
  /**
   * Met à jour la température du thermostat et publie sur MQTT.
   * @param newTemperature La nouvelle température.
   * @returns La température arrondie mise à jour.
   */
  updateThermostat(newTemperature: number): number {
    // Arrondi à une décimale
    const roundedTemp = parseFloat(newTemperature.toFixed(1));
    this.statuses.thermostat = roundedTemp;
    
    // Publication de la température (cette méthode est définie dans mqtt.service.ts)
    this.mqttService.publishThermostatTemperature(roundedTemp); 
    return this.statuses.thermostat;
  }
}