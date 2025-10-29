/**
 * Evaporation Simulator
 * Shows how water evaporates under different conditions
 */

let evapCanvas = null;
let evapCtx = null;
let evapAnimationFrame = null;
let waterAmount = 100;
let temperature = 20;
let windSpeed = 0;
let vaporParticles = [];

function initEvaporationDemo() {
    const container = document.getElementById('evaporation-demo-container');

    if (container.innerHTML.trim() !== '') {
        container.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    container.innerHTML = `
        <div class="demo-container" style="margin-top: 2rem;">
            <div style="text-align: center; margin-bottom: 2rem;">
                <h2 style="color: #667eea;">☀️ Evaporation Simulator</h2>
                <p>See how temperature and wind affect water evaporation!</p>
            </div>

            <div style="background: linear-gradient(135deg, #bbdefb 0%, #90caf9 100%); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem; border-left: 4px solid #1976d2;">
                <h3 style="color: #0d47a1; margin-top: 0;">💨 What is Evaporation?</h3>
                <p style="margin: 0;">Evaporation is when liquid water turns into water vapor (an invisible gas) and goes into the air. Heat and wind make it happen faster!</p>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 350px; gap: 2rem; margin-bottom: 2rem;">
                <div>
                    <canvas id="evap-canvas" width="600" height="500" style="border: 4px solid #667eea; border-radius: 12px; background: linear-gradient(180deg, #87ceeb 0%, #e0f7fa 100%); display: block; width: 100%; max-width: 600px;"></canvas>
                </div>

                <div>
                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin-bottom: 1rem;">
                        <h3 style="color: #667eea; margin-top: 0;">Weather Conditions</h3>

                        <div style="margin-bottom: 1.5rem;">
                            <label style="display: block; font-weight: 600; color: #64748b; margin-bottom: 0.5rem;">
                                Temperature: <span id="temp-value">20</span>°C
                            </label>
                            <input type="range" id="temp-slider" min="10" max="100" value="20"
                                style="width: 100%; margin-bottom: 0.5rem;"
                                oninput="setTemperature(this.value)">
                            <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: #94a3b8;">
                                <span>❄️ Cold</span>
                                <span>🔥 Hot</span>
                            </div>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <label style="display: block; font-weight: 600; color: #64748b; margin-bottom: 0.5rem;">
                                Wind Speed: <span id="wind-value">0</span>
                            </label>
                            <input type="range" id="wind-slider" min="0" max="10" value="0"
                                style="width: 100%; margin-bottom: 0.5rem;"
                                oninput="setWindSpeed(this.value)">
                            <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: #94a3b8;">
                                <span>🍃 Calm</span>
                                <span>💨 Windy</span>
                            </div>
                        </div>

                        <button onclick="resetEvaporationDemo()" style="background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%;">
                            🔄 Refill Water
                        </button>
                    </div>

                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                        <h3 style="color: #667eea; margin-top: 0;">Water Level</h3>
                        <div style="background: #e0e7ff; height: 30px; border-radius: 15px; overflow: hidden; margin-bottom: 1rem;">
                            <div id="water-level-bar" style="background: linear-gradient(90deg, #0ea5e9, #0284c7); height: 100%; width: 100%; transition: width 0.3s ease;"></div>
                        </div>
                        <p id="water-level-text" style="text-align: center; font-weight: 600; color: #0284c7; margin: 0;">100% Full</p>

                        <div style="margin-top: 1rem; padding: 1rem; background: #f0fdf4; border-radius: 8px;">
                            <p style="margin: 0; font-size: 0.9rem; color: #166534;">
                                <strong>Evaporation Rate:</strong> <span id="evap-rate">Low</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #ffe082 0%, #ffd54f 100%); padding: 1.5rem; border-radius: 12px; border-left: 4px solid #ffa000;">
                <h3 style="color: #ff6f00; margin-top: 0;">💡 How to Speed Up Evaporation</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                    <div>
                        <h4 style="color: #e65100; margin: 0.5rem 0;">🌞 Heat</h4>
                        <p style="margin: 0; font-size: 0.9rem;">Higher temperature = faster evaporation</p>
                    </div>
                    <div>
                        <h4 style="color: #e65100; margin: 0.5rem 0;">💨 Wind</h4>
                        <p style="margin: 0; font-size: 0.9rem;">Moving air carries vapor away quickly</p>
                    </div>
                    <div>
                        <h4 style="color: #e65100; margin: 0.5rem 0;">📏 Surface Area</h4>
                        <p style="margin: 0; font-size: 0.9rem;">Spread out = more surface = faster drying</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    evapCanvas = document.getElementById('evap-canvas');
    evapCtx = evapCanvas.getContext('2d');

    animateEvaporationDemo();
    container.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function animateEvaporationDemo() {
    if (!evapCtx) return;

    const ctx = evapCtx;

    // Background - sky
    ctx.fillStyle = '#87ceeb';
    ctx.fillRect(0, 0, 600, 400);

    // Sun intensity based on temperature
    if (temperature > 30) {
        const sunBrightness = Math.min(1, (temperature - 30) / 70);
        ctx.fillStyle = `rgba(255, 220, 0, ${sunBrightness})`;
        ctx.beginPath();
        ctx.arc(500, 80, 40, 0, Math.PI * 2);
        ctx.fill();

        // Sun rays
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            ctx.strokeStyle = `rgba(255, 200, 0, ${sunBrightness * 0.5})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(500 + Math.cos(angle) * 50, 80 + Math.sin(angle) * 50);
            ctx.lineTo(500 + Math.cos(angle) * 70, 80 + Math.sin(angle) * 70);
            ctx.stroke();
        }
    }

    // Wind lines
    if (windSpeed > 0) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${windSpeed / 10})`;
        ctx.lineWidth = 2;
        for (let i = 0; i < windSpeed * 3; i++) {
            const offset = (Date.now() / 20 + i * 30) % 600;
            ctx.beginPath();
            ctx.moveTo(offset, 50 + i * 15);
            ctx.lineTo(offset + 30, 50 + i * 15);
            ctx.stroke();
        }
    }

    // Ground
    ctx.fillStyle = '#8b7355';
    ctx.fillRect(0, 400, 600, 100);

    // Puddle/container
    const waterHeight = (waterAmount / 100) * 80;
    ctx.fillStyle = 'rgba(30, 144, 255, 0.7)';
    ctx.fillRect(200, 420 - waterHeight, 200, waterHeight);

    // Puddle outline
    ctx.strokeStyle = '#1e40af';
    ctx.lineWidth = 3;
    ctx.strokeRect(200, 340, 200, 80);

    // Evaporation particles
    const evaporationRate = ((temperature / 100) * 5 + windSpeed / 2) * (waterAmount / 100);

    if (waterAmount > 0 && Math.random() < evaporationRate / 10) {
        vaporParticles.push({
            x: 250 + Math.random() * 100,
            y: 420 - waterHeight,
            vy: -1 - Math.random() * 2,
            vx: (windSpeed / 5) * (1 + Math.random()),
            size: 3 + Math.random() * 3,
            opacity: 0.6
        });
    }

    // Update and draw vapor particles
    vaporParticles = vaporParticles.filter(p => {
        p.y += p.vy;
        p.x += p.vx;
        p.opacity -= 0.01;
        p.size *= 1.02;

        if (p.opacity > 0 && p.y > 0) {
            ctx.fillStyle = `rgba(200, 200, 255, ${p.opacity})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            return true;
        }
        return false;
    });

    // Decrease water based on conditions
    if (waterAmount > 0) {
        const decrease = ((temperature / 100) * 0.05 + (windSpeed / 10) * 0.03) * 0.5;
        waterAmount = Math.max(0, waterAmount - decrease);
        updateWaterLevelUI();
    }

    // Labels
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 16px Inter';
    ctx.fillText(`Water: ${Math.round(waterAmount)}%`, 220, 360);

    evapAnimationFrame = requestAnimationFrame(animateEvaporationDemo);
}

function setTemperature(value) {
    temperature = parseInt(value);
    document.getElementById('temp-value').textContent = temperature;
    updateEvaporationRate();
}

function setWindSpeed(value) {
    windSpeed = parseInt(value);
    document.getElementById('wind-value').textContent = windSpeed;
    updateEvaporationRate();
}

function updateWaterLevelUI() {
    const bar = document.getElementById('water-level-bar');
    const text = document.getElementById('water-level-text');

    bar.style.width = waterAmount + '%';

    if (waterAmount > 75) {
        text.textContent = `${Math.round(waterAmount)}% - Plenty of Water`;
        bar.style.background = 'linear-gradient(90deg, #0ea5e9, #0284c7)';
    } else if (waterAmount > 50) {
        text.textContent = `${Math.round(waterAmount)}% - Good`;
        bar.style.background = 'linear-gradient(90deg, #06b6d4, #0891b2)';
    } else if (waterAmount > 25) {
        text.textContent = `${Math.round(waterAmount)}% - Getting Low`;
        bar.style.background = 'linear-gradient(90deg, #f59e0b, #d97706)';
    } else if (waterAmount > 0) {
        text.textContent = `${Math.round(waterAmount)}% - Almost Dry`;
        bar.style.background = 'linear-gradient(90deg, #ef4444, #dc2626)';
    } else {
        text.textContent = '0% - Completely Evaporated!';
        bar.style.background = '#dc2626';
    }
}

function updateEvaporationRate() {
    const rate = document.getElementById('evap-rate');
    const totalRate = (temperature / 100) * 50 + (windSpeed / 10) * 50;

    if (totalRate < 20) {
        rate.textContent = 'Very Slow';
        rate.style.color = '#3b82f6';
    } else if (totalRate < 40) {
        rate.textContent = 'Slow';
        rate.style.color = '#06b6d4';
    } else if (totalRate < 60) {
        rate.textContent = 'Moderate';
        rate.style.color = '#eab308';
    } else if (totalRate < 80) {
        rate.textContent = 'Fast';
        rate.style.color = '#f59e0b';
    } else {
        rate.textContent = 'Very Fast!';
        rate.style.color = '#ef4444';
    }
}

function resetEvaporationDemo() {
    waterAmount = 100;
    vaporParticles = [];
    updateWaterLevelUI();
}

// Cleanup
window.addEventListener('beforeunload', function() {
    if (evapAnimationFrame) {
        cancelAnimationFrame(evapAnimationFrame);
    }
});

console.log('☀️ Evaporation Simulator loaded!');
