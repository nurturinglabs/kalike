/**
 * Earthquake Simulator Demo
 * Experience how buildings shake during earthquakes
 */

(function() {
    const container = document.getElementById('earthquake-simulator');
    if (!container) return;

    container.innerHTML = `
        <div class="simulator-interface">
            <div class="controls-panel">
                <h4>🏚️ Earthquake Simulator</h4>
                <p>See how different building types behave during earthquakes of various intensities</p>

                <div class="control-section">
                    <label>Building Type:</label>
                    <select id="building-type" onchange="resetSimulation()">
                        <option value="old-building">Old Building (No Earthquake Safety)</option>
                        <option value="earthquake-safe">Earthquake-Safe Building</option>
                    </select>
                </div>

                <div class="control-section">
                    <label>Earthquake Intensity:</label>
                    <input type="range" id="intensity" min="1" max="10" value="5" oninput="updateIntensityDisplay()">
                    <div class="intensity-display">
                        <span id="intensity-value">5</span> / 10
                    </div>
                </div>

                <button onclick="startEarthquake()" id="start-btn" class="start-btn">⚠️ Start Earthquake</button>
                <button onclick="resetSimulation()" class="reset-btn">🔄 Reset</button>
            </div>

            <div class="canvas-container">
                <canvas id="earthquake-canvas" width="700" height="500"></canvas>
                <div id="status-message" class="status-message"></div>
            </div>

            <div class="info-panel">
                <h5>💡 Learning Points:</h5>
                <ul id="learning-points">
                    <li>Old buildings without earthquake-safe design crack and collapse easily</li>
                    <li>Earthquake-safe buildings have strong foundations and flexible structures</li>
                    <li>Higher intensity earthquakes cause more damage</li>
                    <li>Proper construction techniques can save lives during earthquakes</li>
                </ul>
            </div>
        </div>

        <style>
            .simulator-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .controls-panel {
                background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .controls-panel h4 {
                color: #dc2626;
                margin-bottom: 0.5rem;
            }

            .control-section {
                margin: 1rem 0;
            }

            .control-section label {
                display: block;
                color: #dc2626;
                font-weight: 600;
                margin-bottom: 0.5rem;
            }

            .control-section select,
            .control-section input[type="range"] {
                width: 100%;
                padding: 0.5rem;
                border: 2px solid #dc2626;
                border-radius: 6px;
                font-size: 1rem;
            }

            .intensity-display {
                text-align: center;
                font-size: 1.5rem;
                font-weight: bold;
                color: #dc2626;
                margin-top: 0.5rem;
            }

            .start-btn, .reset-btn {
                padding: 0.75rem 2rem;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                font-size: 1rem;
                cursor: pointer;
                margin: 0.5rem 0.5rem 0.5rem 0;
                transition: all 0.3s ease;
            }

            .start-btn {
                background: #dc2626;
                color: white;
            }

            .start-btn:hover {
                background: #991b1b;
                transform: scale(1.05);
            }

            .start-btn:disabled {
                background: #9ca3af;
                cursor: not-allowed;
            }

            .reset-btn {
                background: white;
                border: 2px solid #dc2626;
                color: #dc2626;
            }

            .reset-btn:hover {
                background: #fee2e2;
            }

            .canvas-container {
                background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                position: relative;
            }

            #earthquake-canvas {
                display: block;
                margin: 0 auto;
                background: white;
                border-radius: 8px;
                max-width: 100%;
                height: auto;
            }

            .status-message {
                text-align: center;
                font-size: 1.2rem;
                font-weight: bold;
                margin-top: 1rem;
                min-height: 30px;
                color: #dc2626;
            }

            .info-panel {
                background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
                padding: 1.5rem;
                border-radius: 8px;
            }

            .info-panel h5 {
                color: #16a34a;
                margin-bottom: 0.75rem;
            }

            .info-panel ul {
                list-style: none;
                padding: 0;
            }

            .info-panel li {
                padding: 0.5rem 0.5rem 0.5rem 2rem;
                position: relative;
                margin: 0.25rem 0;
            }

            .info-panel li::before {
                content: '✓';
                position: absolute;
                left: 0.5rem;
                color: #16a34a;
                font-weight: bold;
            }
        </style>
    `;

    // Initialize canvas and variables
    const canvas = document.getElementById('earthquake-canvas');
    const ctx = canvas.getContext('2d');
    let isShaking = false;
    let animationId = null;
    let shakeOffset = 0;
    let damageLevel = 0;

    // Draw building
    function drawBuilding(buildingType, damage) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw ground
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(0, 400 + shakeOffset, canvas.width, 100);

        // Draw grass
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(0, 400 + shakeOffset, canvas.width, 10);

        // Building position
        const baseX = 250;
        const baseY = 400 + shakeOffset;

        if (buildingType === 'old-building') {
            drawOldBuilding(baseX, baseY, damage);
        } else {
            drawEarthquakeSafeBuilding(baseX, baseY, damage);
        }

        // Draw damage cracks
        if (damage > 0) {
            drawCracks(baseX, baseY, damage);
        }
    }

    function drawOldBuilding(x, y, damage) {
        const tilt = damage * 2; // Old buildings tilt more

        ctx.save();
        ctx.translate(x + 100, y);
        ctx.rotate((tilt * Math.PI) / 180);
        ctx.translate(-(x + 100), -y);

        // Building body
        ctx.fillStyle = damage > 5 ? '#dc2626' : '#ef4444';
        ctx.fillRect(x, y - 200, 200, 200);

        // Windows
        ctx.fillStyle = damage > 7 ? '#404040' : '#60a5fa';
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                ctx.fillRect(x + 30 + col * 60, y - 180 + row * 60, 30, 40);
            }
        }

        // Roof
        ctx.fillStyle = '#7c2d12';
        ctx.beginPath();
        ctx.moveTo(x - 10, y - 200);
        ctx.lineTo(x + 100, y - 260);
        ctx.lineTo(x + 210, y - 200);
        ctx.closePath();
        ctx.fill();

        // Door
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x + 75, y - 80, 50, 80);

        ctx.restore();
    }

    function drawEarthquakeSafeBuilding(x, y, damage) {
        const tilt = damage * 0.5; // Earthquake-safe buildings tilt less

        ctx.save();
        ctx.translate(x + 100, y);
        ctx.rotate((tilt * Math.PI) / 180);
        ctx.translate(-(x + 100), -y);

        // Strong foundation (visible)
        ctx.fillStyle = '#44403c';
        ctx.fillRect(x - 10, y - 10, 220, 10);

        // Building body - reinforced
        ctx.fillStyle = damage > 8 ? '#f97316' : '#3b82f6';
        ctx.fillRect(x, y - 200, 200, 200);

        // Steel reinforcement lines
        ctx.strokeStyle = '#1f2937';
        ctx.lineWidth = 3;
        for (let i = 0; i < 4; i++) {
            ctx.strokeRect(x + i * 50, y - 200, 50, 200);
        }

        // Windows - flexible frames
        ctx.fillStyle = damage > 9 ? '#404040' : '#93c5fd';
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                ctx.fillRect(x + 30 + col * 60, y - 180 + row * 60, 30, 40);
            }
        }

        // Lightweight roof
        ctx.fillStyle = '#059669';
        ctx.fillRect(x - 5, y - 210, 210, 10);

        // Door
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x + 75, y - 80, 50, 80);

        // Foundation label
        ctx.fillStyle = '#16a34a';
        ctx.font = '12px Arial';
        ctx.fillText('Strong Foundation', x + 40, y + 20);

        ctx.restore();
    }

    function drawCracks(x, y, damage) {
        if (damage < 4) return;

        ctx.strokeStyle = '#404040';
        ctx.lineWidth = 2;

        const numCracks = Math.floor(damage / 2);
        for (let i = 0; i < numCracks; i++) {
            ctx.beginPath();
            ctx.moveTo(x + 20 + i * 40, y - 200 + i * 30);
            ctx.lineTo(x + 30 + i * 40, y - 150 + i * 30);
            ctx.lineTo(x + 20 + i * 40, y - 100 + i * 30);
            ctx.stroke();
        }
    }

    // Animation functions
    window.updateIntensityDisplay = function() {
        const intensity = document.getElementById('intensity').value;
        document.getElementById('intensity-value').textContent = intensity;
    };

    window.startEarthquake = function() {
        if (isShaking) return;

        const intensity = parseInt(document.getElementById('intensity').value);
        const buildingType = document.getElementById('building-type').value;

        isShaking = true;
        damageLevel = 0;
        document.getElementById('start-btn').disabled = true;
        document.getElementById('status-message').textContent = '⚠️ EARTHQUAKE IN PROGRESS!';

        let shakeCount = 0;
        const maxShakes = intensity * 10;

        function shake() {
            if (shakeCount >= maxShakes) {
                stopEarthquake();
                return;
            }

            // Calculate shake offset
            const shakeIntensity = (intensity / 10) * 20;
            shakeOffset = (Math.random() - 0.5) * shakeIntensity;

            // Calculate damage
            if (buildingType === 'old-building') {
                damageLevel = Math.min(10, (shakeCount / maxShakes) * intensity * 1.5);
            } else {
                damageLevel = Math.min(10, (shakeCount / maxShakes) * intensity * 0.3);
            }

            drawBuilding(buildingType, damageLevel);
            shakeCount++;
            animationId = requestAnimationFrame(shake);
        }

        shake();
    };

    function stopEarthquake() {
        isShaking = false;
        cancelAnimationFrame(animationId);
        shakeOffset = 0;

        const buildingType = document.getElementById('building-type').value;
        const intensity = parseInt(document.getElementById('intensity').value);

        drawBuilding(buildingType, damageLevel);

        let status = '';
        if (buildingType === 'old-building') {
            if (damageLevel > 7) {
                status = '💔 Building Collapsed! Many people could be hurt.';
            } else if (damageLevel > 4) {
                status = '⚠️ Severe Damage! Building is unsafe.';
            } else {
                status = '😰 Minor Damage. Building survived but needs repairs.';
            }
        } else {
            if (damageLevel > 7) {
                status = '💪 Building stood strong! Minor structural damage.';
            } else if (damageLevel > 3) {
                status = '✅ Building is safe! Some cracks but structure intact.';
            } else {
                status = '🏆 Excellent! Building withstood the earthquake perfectly!';
            }
        }

        document.getElementById('status-message').textContent = status;
        document.getElementById('start-btn').disabled = false;
    }

    window.resetSimulation = function() {
        if (isShaking) {
            cancelAnimationFrame(animationId);
            isShaking = false;
        }

        shakeOffset = 0;
        damageLevel = 0;
        const buildingType = document.getElementById('building-type').value;
        drawBuilding(buildingType, 0);
        document.getElementById('status-message').textContent = '';
        document.getElementById('start-btn').disabled = false;
    };

    // Initial draw
    resetSimulation();

})();
