/**
 * Rainwater Harvesting Interactive Demo
 * Shows how rooftop rainwater collection systems work
 */

let rainwaterCanvas = null;
let rainwaterCtx = null;
let rainwaterAnimationFrame = null;
let harvestingActive = false;
let rainIntensity = 0;
let collectedWater = 0;
let rainParticles = [];
let tankaCapacity = 1000; // liters
let wastedWater = 0;

function initRainwaterDemo() {
    const container = document.getElementById('rainwater-demo-container');

    // Check if already initialized
    if (container.innerHTML.trim() !== '') {
        container.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    container.innerHTML = `
        <div class="demo-container" style="margin-top: 2rem;">
            <div style="text-align: center; margin-bottom: 2rem;">
                <h2 style="color: #667eea;">💧 Rainwater Harvesting System</h2>
                <p>Build and operate your own rooftop rainwater collection system</p>
            </div>

            <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                <h3 style="color: #166534; margin-top: 0;">How Rainwater Harvesting Works</h3>
                <ol style="line-height: 1.8;">
                    <li>Rain falls on the sloping roof (collection surface)</li>
                    <li>Water flows through gutters and channels</li>
                    <li>A filter removes leaves and debris</li>
                    <li>Clean water is stored in an underground tank (tanka)</li>
                    <li>Water can be used throughout the dry season!</li>
                </ol>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 350px; gap: 2rem; margin-bottom: 2rem;">
                <div>
                    <canvas id="rainwater-canvas" width="700" height="600" style="border: 4px solid #667eea; border-radius: 12px; background: linear-gradient(180deg, #87ceeb 0%, #e0f7fa 100%); display: block; width: 100%; max-width: 700px;"></canvas>
                </div>

                <div>
                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                        <h3 style="color: #667eea; margin-top: 0;">Weather Control</h3>

                        <div style="margin-bottom: 1.5rem;">
                            <label style="display: block; font-weight: 600; color: #64748b; margin-bottom: 0.5rem;">Rain Intensity</label>
                            <input type="range" id="rain-slider" min="0" max="10" value="0"
                                style="width: 100%; margin-bottom: 0.5rem;"
                                oninput="setRainIntensity(this.value)">
                            <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: #94a3b8;">
                                <span>No Rain</span>
                                <span id="rain-intensity-label">0</span>
                                <span>Heavy Rain</span>
                            </div>
                        </div>

                        <button onclick="toggleHarvesting()" id="harvesting-btn" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%; margin-bottom: 1rem;">
                            🚰 Enable Harvesting System
                        </button>

                        <button onclick="emptyTanka()" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%; margin-bottom: 1rem;">
                            🚿 Use Water
                        </button>

                        <button onclick="resetRainwaterDemo()" style="background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%;">
                            🔄 Reset
                        </button>
                    </div>

                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin-top: 1rem;">
                        <h3 style="color: #667eea; margin-top: 0;">Statistics</h3>

                        <div style="margin-bottom: 1.5rem;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                <span style="font-weight: 600; color: #64748b;">Tanka Storage</span>
                                <span style="font-weight: 600; color: #0ea5e9;"><span id="collected-water">0</span>L / ${tankaCapacity}L</span>
                            </div>
                            <div style="background: #e0e7ff; height: 20px; border-radius: 10px; overflow: hidden;">
                                <div id="tanka-level" style="background: linear-gradient(90deg, #0ea5e9, #0284c7); height: 100%; width: 0%; transition: width 0.3s ease;"></div>
                            </div>
                        </div>

                        <div style="background: #f0fdf4; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; border-left: 4px solid #10b981;">
                            <div style="display: flex; justify-content: space-between;">
                                <span>💧 Water Collected:</span>
                                <strong style="color: #059669;"><span id="total-collected">0</span>L</strong>
                            </div>
                        </div>

                        <div style="background: #fef3c7; padding: 1rem; border-radius: 8px; border-left: 4px solid #f59e0b;">
                            <div style="display: flex; justify-content: space-between;">
                                <span>⚠️ Water Wasted:</span>
                                <strong style="color: #d97706;"><span id="total-wasted">0</span>L</strong>
                            </div>
                        </div>

                        <div style="margin-top: 1.5rem; padding: 1rem; background: #eff6ff; border-radius: 8px;">
                            <p style="margin: 0; font-size: 0.9rem; color: #1e40af;"><strong>💡 Did you know?</strong> A 100 sq meter roof can collect 100,000 liters of water per year!</p>
                        </div>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 1.5rem; border-radius: 12px; border-left: 4px solid #f59e0b;">
                <h3 style="color: #92400e; margin-top: 0;">🌟 Benefits of Rainwater Harvesting</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
                    <div>
                        <h4 style="color: #b45309; margin: 0.5rem 0;">💰 Save Money</h4>
                        <p style="margin: 0; font-size: 0.9rem;">Reduce water bills significantly</p>
                    </div>
                    <div>
                        <h4 style="color: #b45309; margin: 0.5rem 0;">🌍 Help Environment</h4>
                        <p style="margin: 0; font-size: 0.9rem;">Reduce strain on water sources</p>
                    </div>
                    <div>
                        <h4 style="color: #b45309; margin: 0.5rem 0;">⚡ Self-Sufficient</h4>
                        <p style="margin: 0; font-size: 0.9rem;">Less dependent on water supply</p>
                    </div>
                    <div>
                        <h4 style="color: #b45309; margin: 0.5rem 0;">💧 Pure Water</h4>
                        <p style="margin: 0; font-size: 0.9rem;">Rainwater is naturally soft</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Initialize canvas
    rainwaterCanvas = document.getElementById('rainwater-canvas');
    rainwaterCtx = rainwaterCanvas.getContext('2d');

    // Start animation
    animateRainwaterSystem();

    // Scroll to demo
    container.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function animateRainwaterSystem() {
    if (!rainwaterCtx) return;

    const canvas = rainwaterCanvas;
    const ctx = rainwaterCtx;

    // Clear canvas with sky gradient
    const skyGradient = ctx.createLinearGradient(0, 0, 0, 600);
    if (rainIntensity > 5) {
        skyGradient.addColorStop(0, '#778899');
        skyGradient.addColorStop(1, '#b0c4de');
    } else {
        skyGradient.addColorStop(0, '#87ceeb');
        skyGradient.addColorStop(1, '#e0f7fa');
    }
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, 700, 600);

    // Draw house
    drawHouse(ctx);

    // Draw tanka (underground tank)
    drawTanka(ctx);

    // Handle rain
    if (rainIntensity > 0) {
        // Create rain particles
        for (let i = 0; i < rainIntensity; i++) {
            if (Math.random() < 0.5) {
                rainParticles.push({
                    x: Math.random() * 700,
                    y: 0,
                    speed: Math.random() * 3 + 5,
                    onRoof: false
                });
            }
        }

        // Update and draw rain particles
        ctx.strokeStyle = 'rgba(100, 149, 237, 0.6)';
        ctx.lineWidth = 2;

        rainParticles = rainParticles.filter(particle => {
            particle.y += particle.speed;

            // Check if rain hits roof
            if (!particle.onRoof && particle.y > 150 && particle.y < 160 && particle.x > 200 && particle.x < 500) {
                particle.onRoof = true;

                // Collect water if system is active
                if (harvestingActive && collectedWater < tankaCapacity) {
                    collectedWater += 0.5;
                    updateWaterStats();
                } else if (!harvestingActive) {
                    wastedWater += 0.5;
                    updateWaterStats();
                }

                return false; // Remove particle
            }

            // Draw rain
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(particle.x, particle.y + 15);
            ctx.stroke();

            return particle.y < 600;
        });
    }

    // Draw water flow animation if harvesting is active
    if (harvestingActive && rainIntensity > 0) {
        drawWaterFlow(ctx);
    }

    rainwaterAnimationFrame = requestAnimationFrame(animateRainwaterSystem);
}

function drawHouse(ctx) {
    // House walls
    ctx.fillStyle = '#d4a574';
    ctx.fillRect(200, 200, 300, 200);

    // Windows
    ctx.fillStyle = '#87ceeb';
    ctx.fillRect(230, 250, 60, 60);
    ctx.fillRect(410, 250, 60, 60);

    // Door
    ctx.fillStyle = '#654321';
    ctx.fillRect(330, 300, 50, 100);

    // Roof
    ctx.fillStyle = '#8b4513';
    ctx.beginPath();
    ctx.moveTo(180, 200);
    ctx.lineTo(350, 100);
    ctx.lineTo(520, 200);
    ctx.closePath();
    ctx.fill();

    // Roof ridge
    ctx.fillStyle = '#654321';
    ctx.fillRect(340, 95, 20, 10);

    // Gutter system
    if (harvestingActive) {
        ctx.strokeStyle = '#757575';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(180, 200);
        ctx.lineTo(180, 250);
        ctx.lineTo(150, 280);
        ctx.stroke();

        // Gutter on other side
        ctx.beginPath();
        ctx.moveTo(520, 200);
        ctx.lineTo(520, 250);
        ctx.stroke();
    }

    // Filter box
    if (harvestingActive) {
        ctx.fillStyle = '#9ca3af';
        ctx.fillRect(130, 260, 40, 40);
        ctx.fillStyle = '#fff';
        ctx.font = '12px Inter';
        ctx.fillText('Filter', 133, 283);
    }
}

function drawTanka(ctx) {
    // Underground tank
    ctx.fillStyle = '#6b7280';
    ctx.fillRect(550, 350, 120, 150);

    // Tank outline
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 3;
    ctx.strokeRect(550, 350, 120, 150);

    // Water level in tank
    const waterHeight = (collectedWater / tankaCapacity) * 150;
    const waterGradient = ctx.createLinearGradient(550, 500 - waterHeight, 550, 500);
    waterGradient.addColorStop(0, 'rgba(30, 144, 255, 0.8)');
    waterGradient.addColorStop(1, 'rgba(0, 119, 182, 0.9)');
    ctx.fillStyle = waterGradient;
    ctx.fillRect(550, 500 - waterHeight, 120, waterHeight);

    // Tank label
    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 14px Inter';
    ctx.fillText('Tanka', 575, 530);

    // Pipe from filter to tank
    if (harvestingActive) {
        ctx.strokeStyle = '#757575';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(150, 300);
        ctx.lineTo(150, 370);
        ctx.lineTo(550, 370);
        ctx.stroke();
    }

    // Ground level indicator
    ctx.fillStyle = '#86764';
    ctx.fillRect(0, 320, 700, 20);
    ctx.fillStyle = '#333';
    ctx.font = '12px Inter';
    ctx.fillText('Ground Level', 10, 333);
}

function drawWaterFlow(ctx) {
    // Animated water drops in pipe
    const flowY = (Date.now() % 1000) / 1000 * 70;

    ctx.fillStyle = '#0ea5e9';
    ctx.beginPath();
    ctx.arc(150, 300 + flowY, 4, 0, Math.PI * 2);
    ctx.fill();

    const flowX = (Date.now() % 2000) / 2000 * 400;
    ctx.beginPath();
    ctx.arc(150 + flowX, 370, 4, 0, Math.PI * 2);
    ctx.fill();
}

function setRainIntensity(value) {
    rainIntensity = parseInt(value);
    document.getElementById('rain-intensity-label').textContent = rainIntensity;
}

function toggleHarvesting() {
    harvestingActive = !harvestingActive;
    const btn = document.getElementById('harvesting-btn');

    if (harvestingActive) {
        btn.textContent = '✅ Harvesting Active';
        btn.style.background = 'linear-gradient(135deg, #059669 0%, #047857 100%)';
    } else {
        btn.textContent = '🚰 Enable Harvesting System';
        btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    }
}

function emptyTanka() {
    if (collectedWater > 0) {
        const useAmount = Math.min(100, collectedWater);
        collectedWater -= useAmount;
        updateWaterStats();
    }
}

function resetRainwaterDemo() {
    rainIntensity = 0;
    collectedWater = 0;
    wastedWater = 0;
    harvestingActive = false;
    rainParticles = [];

    document.getElementById('rain-slider').value = 0;
    document.getElementById('rain-intensity-label').textContent = '0';

    const btn = document.getElementById('harvesting-btn');
    btn.textContent = '🚰 Enable Harvesting System';
    btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';

    updateWaterStats();
}

function updateWaterStats() {
    document.getElementById('collected-water').textContent = Math.round(collectedWater);
    document.getElementById('total-collected').textContent = Math.round(collectedWater);
    document.getElementById('total-wasted').textContent = Math.round(wastedWater);

    const percentage = (collectedWater / tankaCapacity) * 100;
    document.getElementById('tanka-level').style.width = percentage + '%';

    // Change color based on level
    const tankaLevel = document.getElementById('tanka-level');
    if (percentage < 25) {
        tankaLevel.style.background = 'linear-gradient(90deg, #ef4444, #dc2626)';
    } else if (percentage < 50) {
        tankaLevel.style.background = 'linear-gradient(90deg, #f59e0b, #d97706)';
    } else if (percentage < 75) {
        tankaLevel.style.background = 'linear-gradient(90deg, #eab308, #ca8a04)';
    } else {
        tankaLevel.style.background = 'linear-gradient(90deg, #10b981, #059669)';
    }
}

// Cleanup
window.addEventListener('beforeunload', function() {
    if (rainwaterAnimationFrame) {
        cancelAnimationFrame(rainwaterAnimationFrame);
    }
});

console.log('💧 Rainwater Harvesting demo loaded!');
