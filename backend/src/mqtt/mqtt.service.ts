import { Injectable, OnModuleInit } from '@nestjs/common';
import * as mqtt from 'mqtt';

// Définitions des sujets MQTT (Topics) utilisés pour chaque appareil
const TOPICS = {
    LIGHT: 'smart_home_demo/salon/light',
    DOOR: 'smart_home_demo/entree/door',
    ALARM: 'smart_home_demo/security/alarm',
    THERMOSTAT: 'smart_home_demo/salon/thermostat/temperature', // Nouveau topic pour la température
};

@Injectable()
export class MqttService implements OnModuleInit {
    private client: mqtt.MqttClient;

    // Cette méthode est appelée par NestJS après l'initialisation du module
    onModuleInit() {
        console.log('[MqttService] Attempting to connect to MQTT broker...');
        // Connexion au broker public HiveMQ
        this.client = mqtt.connect('mqtt://broker.hivemq.com');

        this.client.on('connect', () => {
            console.log('[MqttService] MQTT client connected');
            // Optionnel: vous pouvez vous abonner ici si vous deviez recevoir des messages
            // this.client.subscribe('smart_home_demo/response'); 
        });

        this.client.on('error', (error) => {
            console.error('[MqttService] MQTT Error:', error);
        });
    }

    /**
     * Publie l'état de la lumière sur le topic MQTT dédié.
     */
    publishLightStatus(status: string): void {
        const topic = TOPICS.LIGHT;
        const message = status; 
        this.client.publish(topic, message, { qos: 0, retain: false }, (error) => {
            if (error) {
                console.error(`[MqttService] Failed to publish light status: ${error}`);
            } else {
                console.log(`[MqttService] Published to ${topic}: ${message}`);
            }
        });
    }

    /**
     * Publie l'état de la porte sur le topic MQTT dédié.
     */
    publishDoorStatus(status: string): void {
        const topic = TOPICS.DOOR;
        const message = status;
        this.client.publish(topic, message, { qos: 0, retain: false }, (error) => {
            if (error) {
                console.error(`[MqttService] Failed to publish door status: ${error}`);
            } else {
                console.log(`[MqttService] Published to ${topic}: ${message}`);
            }
        });
    }

    /**
     * Publie l'état de l'alarme sur le topic MQTT dédié.
     */
    publishAlarmStatus(status: string): void {
        const topic = TOPICS.ALARM;
        const message = status;
        this.client.publish(topic, message, { qos: 0, retain: false }, (error) => {
            if (error) {
                console.error(`[MqttService] Failed to publish alarm status: ${error}`);
            } else {
                console.log(`[MqttService] Published to ${topic}: ${message}`);
            }
        });
    }

    /**
     * Publie la température du thermostat sur le topic MQTT dédié.
     * Correction de l'erreur TS2339 en implémentant cette méthode.
     */
    publishThermostatTemperature(temperature: number): void {
        const topic = TOPICS.THERMOSTAT;
        // La température est envoyée en tant que chaîne avec une décimale
        const message = temperature.toFixed(1); 
        this.client.publish(topic, message, { qos: 0, retain: false }, (error) => {
            if (error) {
                console.error(`[MqttService] Failed to publish thermostat temperature: ${error}`);
            } else {
                console.log(`[MqttService] Published to ${topic}: ${message}`);
            }
        });
    }
}