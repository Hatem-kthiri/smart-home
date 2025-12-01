import { Controller, Get, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { DevicesService } from './devices.service';
// CORRECTION TS1272: Utilisation de 'import type' pour les interfaces/types
import type { StatusPayload, ThermostatPayload, DeviceStatuses } from './devices.interface';

@Controller('devices')
export class DevicesController {
  // L'injection se fait via le constructeur
  constructor(private readonly devicesService: DevicesService) {}

  // Route GET pour récupérer tous les statuts
  @Get('status')
  @HttpCode(HttpStatus.OK)
  getStatuses(): DeviceStatuses {
    return this.devicesService.getStatuses();
  }

  // Route POST pour contrôler la lumière
  @Post('light')
  @HttpCode(HttpStatus.OK)
  controlLight(@Body() body: StatusPayload) {
    const newStatus = body.status.toUpperCase() === 'ON' ? 'ON' : 'OFF';
    console.log(`Controlling light. New status: ${newStatus}`);
    
    const updatedStatus = this.devicesService.updateDeviceStatus('light', newStatus);
    return { status: updatedStatus };
  }

  // Route POST pour contrôler la porte
  @Post('door')
  @HttpCode(HttpStatus.OK)
  controlDoor(@Body() body: StatusPayload) {
    const newStatus = body.status.toUpperCase() === 'OPEN' ? 'OPEN' : 'CLOSED';
    console.log(`Controlling door. New status: ${newStatus}`);
    
    const updatedStatus = this.devicesService.updateDeviceStatus('door', newStatus);
    return { status: updatedStatus };
  }

  // Route POST pour contrôler l'alarme
  @Post('alarm')
  @HttpCode(HttpStatus.OK)
  controlAlarm(@Body() body: StatusPayload) {
    const newStatus = body.status.toUpperCase() === 'ARMED' ? 'ARMED' : 'DISARMED';
    console.log(`Controlling alarm. New status: ${newStatus}`);
    
    const updatedStatus = this.devicesService.updateDeviceStatus('alarm', newStatus);
    return { status: updatedStatus };
  }
  
  // Route POST pour contrôler le thermostat
  @Post('thermostat')
  @HttpCode(HttpStatus.OK)
  controlThermostat(@Body() body: ThermostatPayload) {
    if (typeof body.temperature !== 'number' || isNaN(body.temperature)) {
      return { error: 'Invalid temperature value' };
    }
    
    const updatedStatus = this.devicesService.updateThermostat(body.temperature);
    console.log(`Thermostat set to: ${updatedStatus}°C`);
    
    return { status: updatedStatus };
  }
}