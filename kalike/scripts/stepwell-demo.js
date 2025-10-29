/**
 * Stepwell Explorer Interactive Demo
 * Visualizes how traditional stepwells collect and store groundwater
 */

let stepwellCanvas = null;
let stepwellCtx = null;
let stepwellAnimationFrame = null;
let waterLevel = 100; // Starting at bottom (100%)
let isRaining = false;
let raindrops = [];
let steps = [];

function initStepwellDemo() {
    const container = document.getElementById('stepwell-demo-container');

    // Check if already initialized
    if (container.innerHTML.trim() !== '') {
        container.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    container.innerHTML = `
        <div class="demo-container" style="margin-top: 2rem;">
            <div style="text-align: center; margin-bottom: 2rem;">
                <h2 style="color: #667eea;">🏛️ Stepwell Explorer</h2>
                <p>Discover how traditional stepwells collect and provide access to groundwater</p>
            </div>

            <div style="background: linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 100%); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                <h3 style="color: #00695c; margin-top: 0;">About Stepwells (Bavdis)</h3>
                <p>Stepwells are architectural marvels with hundreds of steps leading down to underground water. As the water level changes with seasons, people can walk down the steps to reach it. They also kept water cool and served as community gathering spaces!</p>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 300px; gap: 2rem; margin-bottom: 2rem;">
                <div>
                    <canvas id="stepwell-canvas" width="600" height="500" style="border: 4px solid #667eea; border-radius: 12px; background: #87ceeb; display: block; width: 100%; max-width: 600px;"></canvas>
                </div>

                <div>
                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                        <h3 style="color: #667eea; margin-top: 0;">Controls</h3>

                        <button onclick="toggleRain()" id="rain-btn" style="background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%; margin-bottom: 1rem;">
                            🌧️ Start Rain
                        </button>

                        <button onclick="lowerWaterLevel()" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%; margin-bottom: 1rem;">
                            ☀️ Dry Season
                        </button>

                        <button onclick="resetStepwell()" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%;">
                            🔄 Reset
                        </button>

                        <div style="margin-top: 2rem;">
                            <h4 style="color: #667eea;">Water Level</h4>
                            <div style="background: #e0e7ff; height: 20px; border-radius: 10px; overflow: hidden; position: relative;">
                                <div id="water-level-indicator" style="background: linear-gradient(90deg, #0ea5e9, #0284c7); height: 100%; width: 0%; transition: width 0.3s ease;"></div>
                            </div>
                            <p id="water-level-text" style="text-align: center; font-weight: 600; color: #0284c7; margin-top: 0.5rem;">Empty</p>
                        </div>

                        <div style="margin-top: 2rem; padding: 1rem; background: #f0fdf4; border-radius: 8px; border-left: 4px solid #10b981;">
                            <p style="margin: 0; font-size: 0.9rem; color: #166534;"><strong>💡 Tip:</strong> In dry seasons, water levels drop. The steps allow people to walk down and still reach the water!</p>
                        </div>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #fff9c4 0%, #fff59d 100%); padding: 1.5rem; border-radius: 12px; border-left: 4px solid #f9a825;">
                <h3 style="color: #f57f17; margin-top: 0;">🎓 Learn More</h3>
                <ul style="line-height: 1.8;">
                    <li><strong>Depth:</strong> Some stepwells go down 100+ feet (30+ meters) underground!</li>
                    <li><strong>Architecture:</strong> Many stepwells have beautiful carvings and multiple levels</li>
                    <li><strong>Temperature:</strong> Underground location keeps water naturally cool</li>
                    <li><strong>Community:</strong> People gathered at stepwells for social activities</li>
                    <li><strong>Sustainability:</strong> These systems worked for centuries without pumps or electricity</li>
                </ul>
            </div>
        </div>
    `;

    // Initialize canvas
    stepwellCanvas = document.getElementById('stepwell-canvas');
    stepwellCtx = stepwellCanvas.getContext('2d');

    // Create steps
    for (let i = 0; i < 10; i++) {
        steps.push({
            y: 50 + i * 40,
            x: i % 2 === 0 ? 50 : 550,
            width: 100,
            height: 15
        });
    }

    // Start animation
    animateStepwell();
    updateWaterLevelUI();

    // Scroll to demo
    container.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function animateStepwell() {
    if (!stepwellCtx) return;

    // Clear canvas
    stepwellCtx.fillStyle = '#87ceeb';
    stepwellCtx.fillRect(0, 0, 600, 500);

    // Draw stepwell walls
    stepwellCtx.fillStyle = '#8b7355';
    stepwellCtx.fillRect(0, 0, 50, 500);
    stepwellCtx.fillRect(550, 0, 50, 500);

    // Draw water
    const waterY = 500 - (waterLevel / 100 * 400);
    stepwellCtx.fillStyle = 'rgba(30, 144, 255, 0.7)';
    stepwellCtx.fillRect(50, waterY, 500, 500 - waterY);

    // Draw water shimmer effect
    stepwellCtx.fillStyle = 'rgba(135, 206, 250, 0.3)';
    for (let i = 0; i < 5; i++) {
        const shimmerY = waterY + Math.sin(Date.now() / 500 + i) * 10;
        stepwellCtx.fillRect(50, shimmerY, 500, 2);
    }

    // Draw steps
    steps.forEach((step, index) => {
        if (step.y < waterY) {
            // Step is above water
            stepwellCtx.fillStyle = '#654321';
            stepwellCtx.fillRect(step.x, step.y, step.width, step.height);

            // Add step edge shadow
            stepwellCtx.fillStyle = '#3e2415';
            stepwellCtx.fillRect(step.x, step.y + step.height - 3, step.width, 3);
        } else {
            // Step is underwater
            stepwellCtx.fillStyle = 'rgba(101, 67, 33, 0.5)';
            stepwellCtx.fillRect(step.x, step.y, step.width, step.height);
        }
    });

    // Draw person on accessible step
    const accessibleStep = steps.find(s => s.y >= waterY - 50 && s.y < waterY);
    if (accessibleStep) {
        const personX = accessibleStep.x + accessibleStep.width / 2;
        const personY = accessibleStep.y - 30;

        // Draw simple person
        stepwellCtx.fillStyle = '#2c5aa0';
        stepwellCtx.beginPath();
        stepwellCtx.arc(personX, personY, 8, 0, Math.PI * 2);
        stepwellCtx.fill();

        stepwellCtx.fillStyle = '#4a90e2';
        stepwellCtx.fillRect(personX - 6, personY + 8, 12, 20);
    }

    // Handle rain
    if (isRaining) {
        // Add new raindrops
        if (Math.random() < 0.3) {
            raindrops.push({
                x: Math.random() * 500 + 50,
                y: 0,
                speed: Math.random() * 3 + 3
            });
        }

        // Increase water level slowly when raining
        if (waterLevel < 80) {
            waterLevel += 0.1;
            updateWaterLevelUI();
        }
    }

    // Update and draw raindrops
    stepwellCtx.fillStyle = '#4a9eff';
    raindrops = raindrops.filter(drop => {
        drop.y += drop.speed;

        if (drop.y < waterY) {
            stepwellCtx.fillRect(drop.x, drop.y, 2, 10);
            return true;
        }
        return false;
    });

    // Add text labels
    stepwellCtx.fillStyle = '#333';
    stepwellCtx.font = 'bold 16px Inter';
    stepwellCtx.fillText('Ground Level', 200, 30);

    stepwellCtx.fillStyle = '#1e40af';
    stepwellCtx.font = 'bold 14px Inter';
    stepwellCtx.fillText('Water Level', 250, waterY - 10);

    stepwellAnimationFrame = requestAnimationFrame(animateStepwell);
}

function toggleRain() {
    isRaining = !isRaining;
    const btn = document.getElementById('rain-btn');
    if (isRaining) {
        btn.textContent = '⛈️ Stop Rain';
        btn.style.background = 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)';
    } else {
        btn.textContent = '🌧️ Start Rain';
        btn.style.background = 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)';
    }
}

function lowerWaterLevel() {
    // Simulate dry season
    isRaining = false;
    const btn = document.getElementById('rain-btn');
    btn.textContent = '🌧️ Start Rain';
    btn.style.background = 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)';

    const interval = setInterval(() => {
        if (waterLevel > 20) {
            waterLevel -= 1;
            updateWaterLevelUI();
        } else {
            clearInterval(interval);
        }
    }, 50);
}

function resetStepwell() {
    isRaining = false;
    waterLevel = 50;
    raindrops = [];
    updateWaterLevelUI();

    const btn = document.getElementById('rain-btn');
    btn.textContent = '🌧️ Start Rain';
    btn.style.background = 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)';
}

function updateWaterLevelUI() {
    const indicator = document.getElementById('water-level-indicator');
    const text = document.getElementById('water-level-text');

    if (!indicator || !text) return;

    indicator.style.width = waterLevel + '%';

    let status = '';
    if (waterLevel < 20) {
        status = 'Critical - Very Low';
        indicator.style.background = 'linear-gradient(90deg, #ef4444, #dc2626)';
    } else if (waterLevel < 40) {
        status = 'Low - Walk Down Steps';
        indicator.style.background = 'linear-gradient(90deg, #f59e0b, #d97706)';
    } else if (waterLevel < 60) {
        status = 'Moderate';
        indicator.style.background = 'linear-gradient(90deg, #eab308, #ca8a04)';
    } else if (waterLevel < 80) {
        status = 'Good';
        indicator.style.background = 'linear-gradient(90deg, #0ea5e9, #0284c7)';
    } else {
        status = 'Excellent - Full';
        indicator.style.background = 'linear-gradient(90deg, #10b981, #059669)';
    }

    text.textContent = `${Math.round(waterLevel)}% - ${status}`;
}

// Cleanup function
window.addEventListener('beforeunload', function() {
    if (stepwellAnimationFrame) {
        cancelAnimationFrame(stepwellAnimationFrame);
    }
});

console.log('🏛️ Stepwell Explorer demo loaded!');
