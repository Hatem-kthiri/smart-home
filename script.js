// --- CONFIGURATION ---
const BACKEND_URL = 'http://localhost:3000/devices'; // Assurez-vous que ce port correspond à NestJS

// --- FONCTIONS DE MISE À JOUR DE L'INTERFACE (UI) ---

/**
 * Met à jour l'affichage d'un appareil binaire (Lumière, Porte, Alarme)
 * @param {string} deviceName - 'light', 'door', ou 'alarm'
 * @param {string} status - 'ON'/'OFF', 'OPEN'/'CLOSED', ou 'ARMED'/'DISARMED'
 */
function updateDeviceUI(deviceName, status) {
    const button = document.getElementById(`${deviceName}-button`);
    const currentStatusSpan = document.getElementById(`${deviceName}-current-status`);
    
    if (!button || !currentStatusSpan) return;

    // Mise à jour du texte du statut dans le panneau de contrôle
    currentStatusSpan.textContent = status;
    button.setAttribute('data-status', status);

    // Mise à jour des styles et des indicateurs
    // Light
    if (deviceName === 'light') {
        button.className = `control-button ${status.toLowerCase() === 'on' ? 'light-on' : 'light-off'}`;
        const lightIcon = document.getElementById('light-icon');
        const lightStatusIndicator = document.getElementById('salon-light-status');

        if (status === 'ON') {
            lightIcon.classList.remove('text-gray-400');
            lightIcon.classList.add('text-yellow-400');
            lightStatusIndicator.textContent = 'ON';
            lightStatusIndicator.className = 'status-indicator status-on';
        } else {
            lightIcon.classList.add('text-gray-400');
            lightIcon.classList.remove('text-yellow-400');
            lightStatusIndicator.textContent = 'OFF';
            lightStatusIndicator.className = 'status-indicator status-off';
        }
    }
    
    // Door
    if (deviceName === 'door') {
        button.className = `control-button ${status.toLowerCase() === 'open' ? 'door-open' : 'door-closed'}`;
        const doorStatusIndicator = document.getElementById('entree-door-status');
        
        if (status === 'OPEN') {
            doorStatusIndicator.textContent = 'OPEN';
            doorStatusIndicator.className = 'status-indicator status-open';
        } else {
            doorStatusIndicator.textContent = 'CLOSED';
            doorStatusIndicator.className = 'status-indicator status-closed';
        }
    }

    // Alarm
    if (deviceName === 'alarm') {
        button.className = `control-button ${status.toLowerCase() === 'armed' ? 'alarm-armed' : 'alarm-disarmed'}`;
        document.getElementById('entree-alarm-status').textContent = `ALARME ${status}`;
    }
}

/**
 * Met à jour l'affichage du thermostat
 * @param {number} temperature - La nouvelle température
 */
function updateThermostatUI(temperature) {
    const tempDisplay = document.getElementById('salon-temp-display');
    const targetDisplay = document.getElementById('thermostat-target');

    if (tempDisplay) tempDisplay.textContent = `${temperature.toFixed(1)}°C`;
    if (targetDisplay) targetDisplay.textContent = `${temperature.toFixed(1)}°C`;
}


// --- FONCTIONS DE COMMUNICATION AVEC LE BACKEND ---

/**
 * Envoie une requête POST au backend pour changer le statut d'un appareil binaire.
 * @param {string} deviceName - 'light', 'door', ou 'alarm'
 * @param {string} newStatus - Le statut à définir
 * @returns {Promise<string>} Le statut mis à jour (e.g. 'ON', 'CLOSED')
 */
async function sendStatusRequest(deviceName, newStatus) {
    try {
        const response = await fetch(`${BACKEND_URL}/${deviceName}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data.status; // Devrait retourner le nouveau statut
        
    } catch (error) {
        console.error(`Error toggling ${deviceName}:`, error);
        alert(`Erreur de communication avec le serveur (HTTP error!): ${error.message}`);
        return null;
    }
}

/**
 * Fonction de bascule (toggle) appelée par les boutons.
 * Détermine le prochain statut et l'envoie au backend.
 */
async function toggleDevice(deviceName, statusIfOff, statusIfOn, buttonId) {
    const button = document.getElementById(buttonId);
    const currentStatus = button.getAttribute('data-status');

    // Détermine le prochain statut à envoyer
    let nextStatus;
    if (currentStatus === statusIfOn) {
        nextStatus = statusIfOff;
    } else {
        nextStatus = statusIfOn;
    }

    const finalStatus = await sendStatusRequest(deviceName, nextStatus);

    if (finalStatus !== null) {
        // Met à jour l'UI avec le statut retourné par le backend
        updateDeviceUI(deviceName, finalStatus);
    }
}

/**
 * Envoie une requête POST au backend pour changer la température du thermostat.
 * @param {number} newTemperature - La nouvelle température cible.
 * @returns {Promise<number>} La température mise à jour.
 */
async function sendTemperatureRequest(newTemperature) {
    try {
        const response = await fetch(`${BACKEND_URL}/thermostat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ temperature: newTemperature }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data.status; // Devrait retourner la nouvelle température
        
    } catch (error) {
        console.error('Error setting thermostat:', error);
        alert(`Erreur de communication avec le serveur (HTTP error!): ${error.message}`);
        return null;
    }
}

/**
 * Fonction de contrôle de la température.
 * @param {number} delta - La quantité à ajouter ou soustraire (e.g., 0.5 ou -0.5)
 */
async function adjustTemperature(delta) {
    const targetDisplay = document.getElementById('thermostat-target');
    if (!targetDisplay) return;

    // Récupère la température actuelle affichée
    let currentTempText = targetDisplay.textContent.replace('°C', '');
    let currentTemp = parseFloat(currentTempText);

    // Calcule la nouvelle température et l'arrondit à une décimale
    let newTemp = currentTemp + delta;
    newTemp = parseFloat(newTemp.toFixed(1));

    // Limite les températures entre 15°C et 30°C (pour une utilisation réaliste)
    if (newTemp < 15.0) newTemp = 15.0;
    if (newTemp > 30.0) newTemp = 30.0;
    
    const finalTemperature = await sendTemperatureRequest(newTemp);
    
    if (finalTemperature !== null) {
        // Met à jour l'UI avec la valeur retournée par le backend
        updateThermostatUI(finalTemperature);
    }
}


/**
 * Récupère l'état initial de tous les appareils au chargement de la page.
 */
async function fetchAllStatuses() {
    try {
        const response = await fetch(`${BACKEND_URL}/status`);
        if (!response.ok) {
             // Si l'erreur 500 se produit, c'est que le backend n'est pas prêt.
            throw new Error(`HTTP error! status: ${response.status}. Vérifiez le Terminal 1 (Backend).`);
        }
        const statuses = await response.json();

        // Met à jour tous les appareils binaires
        updateDeviceUI('light', statuses.light);
        updateDeviceUI('door', statuses.door);
        updateDeviceUI('alarm', statuses.alarm);

        // Met à jour le thermostat
        updateThermostatUI(statuses.thermostat);

    } catch (error) {
        console.error("Error fetching initial status:", error);
        // Utilisation de l'alerte pour informer l'utilisateur de l'échec de la connexion
        alert(`Erreur de connexion au serveur (HTTP error! status: 500). Vérifiez le Terminal 1 (Backend).`);
    }
}

// --- INITIALISATION ---
window.onload = fetchAllStatuses;