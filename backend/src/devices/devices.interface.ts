// Interface pour définir la structure des statuts de manière stricte
export interface DeviceStatuses {
  light: 'ON' | 'OFF';
  door: 'OPEN' | 'CLOSED';
  alarm: 'ARMED' | 'DISARMED';
  thermostat: number;
}

// Interface pour les données du thermostat (utilisée par le contrôleur)
export interface ThermostatPayload {
  temperature: number;
}

// Interface pour les données binaires (utilisée par le contrôleur)
export interface StatusPayload {
  status: string;
}