/**
 * Altitude Simulator Demo
 * Experience effects of high altitude
 */

(function() {
    const container = document.getElementById('altitude-simulator');
    if (!container) return;

    container.innerHTML = `
        <div class="simulator-interface">
            <h4>⛰️ Climb to Different Altitudes</h4>
            <div class="altitude-display">
                <canvas id="altitude-canvas" width="700" height="400"></canvas>
            </div>
            <div class="altitude-controls">
                <label>
                    <strong>Altitude: <span id="altitude-value">0</span> meters</strong>
                    <input type="range" id="altitude-slider" min="0" max="6000" value="0" step="500"
                           oninput="updateAltitude(this.value)" style="width: 100%; margin-top: 0.5rem;">
                </label>
                <div class="altitude-markers">
                    <small>Sea Level (0m)</small>
                    <small>Manali (2000m)</small>
                    <small>Leh (3500m)</small>
                    <small>Changthang (5000m)</small>
                    <small>Extreme (6000m)</small>
                </div>
            </div>
            <div id="altitude-effects" class="effects-display"></div>
        </div>

        <style>
            .simulator-interface { background: white; padding: 1.5rem; border-radius: 12px; }
            .altitude-display { background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%); padding: 1rem; border-radius: 8px; margin: 1rem 0; }
            #altitude-canvas { display: block; margin: 0 auto; background: white; border-radius: 8px; max-width: 100%; height: auto; }
            .altitude-controls { background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%); padding: 1.5rem; border-radius: 8px; margin: 1rem 0; }
            .altitude-markers { display: flex; justify-content: space-between; margin-top: 0.5rem; }
            .effects-display { background: white; padding: 1.5rem; border-radius: 8px; border-left: 4px solid #7c3aed; margin-top: 1rem; }
        </style>
    `;

    updateAltitude(0);
})();

window.updateAltitude = function(altitude) {
    document.getElementById('altitude-value').textContent = altitude;

    const canvas = document.getElementById('altitude-canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw sky (gets deeper blue at higher altitudes)
    const skyBlue = Math.max(135 - (altitude / 6000) * 50, 85);
    const skyColor = `rgb(${skyBlue}, ${skyBlue + 60}, ${255})`;
    ctx.fillStyle = skyColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height * 0.7);

    // Draw mountains
    ctx.fillStyle = '#8b7355';
    ctx.beginPath();
    ctx.moveTo(0, 280);
    ctx.lineTo(200, 150);
    ctx.lineTo(400, 200);
    ctx.lineTo(600, 120);
    ctx.lineTo(700, 250);
    ctx.lineTo(700, 400);
    ctx.lineTo(0, 400);
    ctx.closePath();
    ctx.fill();

    // Snow on peaks if altitude > 3000m
    if (altitude > 3000) {
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.moveTo(180, 150);
        ctx.lineTo(200, 150);
        ctx.lineTo(220, 150);
        ctx.lineTo(210, 165);
        ctx.lineTo(190, 165);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(580, 120);
        ctx.lineTo(600, 120);
        ctx.lineTo(620, 120);
        ctx.lineTo(610, 140);
        ctx.lineTo(590, 140);
        ctx.closePath();
        ctx.fill();
    }

    // Draw person at current altitude
    const personY = 250 - (altitude / 6000) * 150;
    ctx.fillStyle = '#7c3aed';
    ctx.beginPath();
    ctx.arc(350, personY, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(340, personY + 15, 20, 30);

    // Oxygen level indicator
    const oxygenLevel = 100 - (altitude / 6000) * 40;
    ctx.fillStyle = '#374151';
    ctx.font = '16px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Oxygen Level: ${oxygenLevel.toFixed(0)}%`, 20, 30);

    // Temperature
    const temp = 25 - (altitude / 100) * 0.6;
    ctx.fillText(`Temperature: ${temp.toFixed(1)}°C`, 20, 55);

    // Display effects
    const effectsContainer = document.getElementById('altitude-effects');
    let effects = '';

    if (altitude === 0) {
        effects = '<h4 style="color: #16a34a;">🌊 Sea Level</h4><p>Normal breathing, comfortable temperature around 25°C. This is where most people live!</p>';
    } else if (altitude <= 2000) {
        effects = '<h4 style="color: #2563eb;">🏔️ Low Mountains (2000m)</h4><p>Slightly cooler air. Breathing is still comfortable. Manali is at this altitude!</p>';
    } else if (altitude <= 3500) {
        effects = '<h4 style="color: #f59e0b;">🏔️ Medium Altitude (3500m)</h4><p>You might start feeling short of breath. Temperature drops significantly. Leh is here! Some people get mild headaches.</p>';
    } else if (altitude <= 5000) {
        effects = '<h4 style="color: #dc2626;">❄️ High Altitude (5000m)</h4><p><strong>Difficult to breathe!</strong> Oxygen level is lower. You would have headache, feel weak. Changthang is at this height. People need time to adjust. Temperature can be below 0°C!</p>';
    } else {
        effects = '<h4 style="color: #7c2d12;">⚠️ Extreme Altitude (6000m)</h4><p><strong>Very dangerous without preparation!</strong> Severe breathing difficulty. Many people need oxygen cylinders. Extreme cold. Only experienced mountaineers can handle this altitude!</p>';
    }

    effectsContainer.innerHTML = effects;
};
