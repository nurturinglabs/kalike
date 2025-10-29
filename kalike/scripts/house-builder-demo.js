/**
 * House Builder Demo
 * Design houses suited for different climates
 */

(function() {
    const container = document.getElementById('house-builder');
    if (!container) return;

    container.innerHTML = `
        <div class="builder-interface">
            <div class="climate-selector">
                <h4>🌍 Select Climate</h4>
                <div class="climate-buttons">
                    <button class="climate-btn active" data-climate="cold-desert" onclick="selectClimate('cold-desert')">
                        ❄️ Cold Desert (Ladakh)
                    </button>
                    <button class="climate-btn" data-climate="snowy" onclick="selectClimate('snowy')">
                        🏔️ Snowy Mountains (Kashmir)
                    </button>
                    <button class="climate-btn" data-climate="hot" onclick="selectClimate('hot')">
                        ☀️ Hot & Dry (Rajasthan)
                    </button>
                    <button class="climate-btn" data-climate="rainy" onclick="selectClimate('rainy')">
                        🌧️ Heavy Rainfall (Kerala)
                    </button>
                </div>
            </div>

            <div class="builder-canvas">
                <canvas id="house-canvas" width="700" height="500"></canvas>
            </div>

            <div class="feature-selector">
                <h4>🔨 Choose House Features</h4>
                <div class="features-grid">
                    <label class="feature-option">
                        <input type="radio" name="walls" value="thick-stone" checked>
                        <div class="option-card">
                            <strong>Thick Stone Walls</strong>
                            <small>Best for cold climates</small>
                        </div>
                    </label>
                    <label class="feature-option">
                        <input type="radio" name="walls" value="thin-brick">
                        <div class="option-card">
                            <strong>Thin Brick Walls</strong>
                            <small>Good for moderate climates</small>
                        </div>
                    </label>
                    <label class="feature-option">
                        <input type="radio" name="roof" value="flat" checked>
                        <div class="option-card">
                            <strong>Flat Roof</strong>
                            <small>For drying food, no snow</small>
                        </div>
                    </label>
                    <label class="feature-option">
                        <input type="radio" name="roof" value="sloping">
                        <div class="option-card">
                            <strong>Sloping Roof</strong>
                            <small>For rain and snow</small>
                        </div>
                    </label>
                    <label class="feature-option">
                        <input type="checkbox" id="windows" checked onchange="updateHouse()">
                        <div class="option-card">
                            <strong>Windows</strong>
                            <small>For light and air</small>
                        </div>
                    </label>
                    <label class="feature-option">
                        <input type="checkbox" id="ground-floor" checked onchange="updateHouse()">
                        <div class="option-card">
                            <strong>Ground Floor Storage</strong>
                            <small>For animals/storage</small>
                        </div>
                    </label>
                </div>
                <button onclick="buildHouse()" class="build-btn">🏗️ Build House!</button>
            </div>

            <div class="feedback-section" id="feedback">
            </div>
        </div>

        <style>
            .builder-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .climate-selector, .builder-canvas, .feature-selector, .feedback-section {
                margin-bottom: 2rem;
                padding: 1.5rem;
                background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%);
                border-radius: 8px;
            }

            .climate-selector h4, .feature-selector h4 {
                color: #7c3aed;
                margin-bottom: 1rem;
            }

            .climate-buttons {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                gap: 1rem;
            }

            .climate-btn {
                padding: 1rem;
                background: white;
                border: 2px solid #7c3aed;
                color: #7c3aed;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .climate-btn:hover {
                background: #faf5ff;
            }

            .climate-btn.active {
                background: #7c3aed;
                color: white;
            }

            #house-canvas {
                display: block;
                margin: 0 auto;
                background: white;
                border-radius: 8px;
                max-width: 100%;
                height: auto;
            }

            .features-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                gap: 1rem;
                margin-bottom: 1.5rem;
            }

            .feature-option {
                cursor: pointer;
            }

            .feature-option input {
                display: none;
            }

            .option-card {
                background: white;
                padding: 1rem;
                border-radius: 8px;
                border: 2px solid #e5e7eb;
                text-align: center;
                transition: all 0.3s ease;
            }

            .feature-option:hover .option-card {
                border-color: #7c3aed;
            }

            .feature-option input:checked + .option-card {
                border-color: #7c3aed;
                background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%);
            }

            .option-card strong {
                display: block;
                color: #7c3aed;
                margin-bottom: 0.25rem;
            }

            .option-card small {
                color: #6b7280;
            }

            .build-btn {
                width: 100%;
                padding: 1rem 2rem;
                background: #7c3aed;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 600;
                font-size: 1.1rem;
                transition: all 0.3s ease;
            }

            .build-btn:hover {
                background: #5b21b6;
                transform: translateY(-2px);
            }

            .feedback-card {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                border-left: 4px solid #7c3aed;
            }
        </style>
    `;

    // Initialize
    selectClimate('cold-desert');
})();

let currentClimate = 'cold-desert';

const climateRequirements = {
    'cold-desert': {
        name: 'Cold Desert (Ladakh)',
        temperature: 'Extremely cold, -40°C in winter',
        walls: 'thick-stone',
        roof: 'flat',
        windows: false,
        groundFloor: true,
        reasons: {
            walls: 'Thick stone walls coated with mud provide insulation from extreme cold',
            roof: 'Flat roofs are used for drying and storing food for winter',
            windows: 'Ground floor has no windows to keep cold out. Windows only on living floor',
            groundFloor: 'Ground floor stores animals and supplies. Animal heat warms the house!'
        }
    },
    'snowy': {
        name: 'Snowy Mountains (Kashmir)',
        temperature: 'Cold with heavy snowfall',
        walls: 'thick-stone',
        roof: 'sloping',
        windows: true,
        groundFloor: false,
        reasons: {
            walls: 'Stone and wood walls provide strength and insulation',
            roof: 'Sloping roofs allow snow to slide off instead of accumulating',
            windows: 'Windows with beautiful mehraab (arches) for light',
            groundFloor: 'Single-level houses or living on upper floors'
        }
    },
    'hot': {
        name: 'Hot & Dry (Rajasthan)',
        temperature: 'Very hot, up to 50°C in summer',
        walls: 'thick-stone',
        roof: 'flat',
        windows: true,
        groundFloor: false,
        reasons: {
            walls: 'Thick walls keep heat out during day, release stored coolness at night',
            roof: 'Flat roofs used for sleeping on hot summer nights',
            windows: 'Small windows and ventilation to allow air flow while blocking heat',
            groundFloor: 'Houses often have courtyards for air circulation'
        }
    },
    'rainy': {
        name: 'Heavy Rainfall (Kerala)',
        temperature: 'Hot and humid with heavy monsoon',
        walls: 'thin-brick',
        roof: 'sloping',
        windows: true,
        groundFloor: false,
        reasons: {
            walls: 'Walls don\'t need thick insulation; can be lighter',
            roof: 'Steep sloping roofs (often tiled) let rainwater run off quickly',
            windows: 'Large windows and open design for ventilation in humid climate',
            groundFloor: 'Houses elevated on pillars in flood-prone areas'
        }
    }
};

window.selectClimate = function(climate) {
    currentClimate = climate;

    // Update button states
    document.querySelectorAll('.climate-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-climate="${climate}"]`).classList.add('active');

    // Set recommended features
    const requirements = climateRequirements[climate];
    document.querySelector(`input[name="walls"][value="${requirements.walls}"]`).checked = true;
    document.querySelector(`input[name="roof"][value="${requirements.roof}"]`).checked = true;
    document.getElementById('windows').checked = requirements.windows;
    document.getElementById('ground-floor').checked = requirements.groundFloor;

    // Draw house
    drawHouse();
};

function drawHouse() {
    const canvas = document.getElementById('house-canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const requirements = climateRequirements[currentClimate];

    // Sky color based on climate
    const skyColors = {
        'cold-desert': '#87ceeb',
        'snowy': '#b0c4de',
        'hot': '#ffd700',
        'rainy': '#778899'
    };

    // Draw sky
    ctx.fillStyle = skyColors[currentClimate];
    ctx.fillRect(0, 0, canvas.width, canvas.height * 0.6);

    // Draw ground
    ctx.fillStyle = currentClimate === 'cold-desert' ? '#d3d3d3' : '#8b7355';
    ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height * 0.4);

    // Draw sun or snow
    if (currentClimate === 'hot') {
        ctx.fillStyle = '#ffff00';
        ctx.beginPath();
        ctx.arc(600, 80, 40, 0, Math.PI * 2);
        ctx.fill();
    } else if (currentClimate === 'snowy' || currentClimate === 'rainy') {
        // Draw snowflakes or rain
        ctx.fillStyle = currentClimate === 'snowy' ? 'white' : '#4682b4';
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height * 0.5;
            ctx.fillRect(x, y, 2, currentClimate === 'snowy' ? 2 : 8);
        }
    }

    // House base position
    const houseX = 200;
    const houseY = 280;
    const houseWidth = 300;
    const houseHeight = 200;

    // Draw ground floor if selected
    if (document.getElementById('ground-floor').checked) {
        ctx.fillStyle = '#8b7355';
        ctx.fillRect(houseX, houseY + 100, houseWidth, 100);
        ctx.strokeStyle = '#654321';
        ctx.lineWidth = 2;
        ctx.strokeRect(houseX, houseY + 100, houseWidth, 100);
    }

    // Draw walls
    const wallType = document.querySelector('input[name="walls"]:checked').value;
    if (wallType === 'thick-stone') {
        // Stone texture
        ctx.fillStyle = '#a9a9a9';
        ctx.fillRect(houseX, houseY, houseWidth, houseHeight);

        // Draw stones
        ctx.strokeStyle = '#696969';
        ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(houseX, houseY + i * 25);
            ctx.lineTo(houseX + houseWidth, houseY + i * 25);
            ctx.stroke();
        }
    } else {
        ctx.fillStyle = '#d2691e';
        ctx.fillRect(houseX, houseY, houseWidth, houseHeight);

        // Brick pattern
        ctx.strokeStyle = '#8b4513';
        ctx.lineWidth = 1;
        for (let i = 0; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(houseX, houseY + i * 20);
            ctx.lineTo(houseX + houseWidth, houseY + i * 20);
            ctx.stroke();
        }
    }

    // Draw roof
    const roofType = document.querySelector('input[name="roof"]:checked').value;
    ctx.fillStyle = '#8b0000';

    if (roofType === 'flat') {
        ctx.fillRect(houseX - 10, houseY - 20, houseWidth + 20, 20);

        // Items drying on roof (for Ladakh)
        if (currentClimate === 'cold-desert') {
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(houseX + 20, houseY - 15, 30, 10); // Chillies
            ctx.fillStyle = '#ffa500';
            ctx.beginPath();
            ctx.arc(houseX + 100, houseY - 10, 10, 0, Math.PI * 2); // Pumpkin
            ctx.fill();
        }
    } else {
        ctx.beginPath();
        ctx.moveTo(houseX - 20, houseY);
        ctx.lineTo(houseX + houseWidth / 2, houseY - 100);
        ctx.lineTo(houseX + houseWidth + 20, houseY);
        ctx.closePath();
        ctx.fill();

        // Snow on sloping roof
        if (currentClimate === 'snowy') {
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.moveTo(houseX - 20, houseY);
            ctx.lineTo(houseX + houseWidth / 2, houseY - 95);
            ctx.lineTo(houseX + houseWidth + 20, houseY);
            ctx.lineTo(houseX + houseWidth + 15, houseY + 5);
            ctx.lineTo(houseX + houseWidth / 2, houseY - 90);
            ctx.lineTo(houseX - 15, houseY + 5);
            ctx.closePath();
            ctx.fill();
        }
    }

    // Draw windows if selected
    if (document.getElementById('windows').checked) {
        ctx.fillStyle = '#87ceeb';
        ctx.fillRect(houseX + 50, houseY + 50, 60, 60);
        ctx.fillRect(houseX + 190, houseY + 50, 60, 60);

        // Window frames
        ctx.strokeStyle = '#654321';
        ctx.lineWidth = 3;
        ctx.strokeRect(houseX + 50, houseY + 50, 60, 60);
        ctx.strokeRect(houseX + 190, houseY + 50, 60, 60);

        // Window cross
        ctx.beginPath();
        ctx.moveTo(houseX + 80, houseY + 50);
        ctx.lineTo(houseX + 80, houseY + 110);
        ctx.moveTo(houseX + 50, houseY + 80);
        ctx.lineTo(houseX + 110, houseY + 80);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(houseX + 220, houseY + 50);
        ctx.lineTo(houseX + 220, houseY + 110);
        ctx.moveTo(houseX + 190, houseY + 80);
        ctx.lineTo(houseX + 250, houseY + 80);
        ctx.stroke();
    }

    // Draw door
    ctx.fillStyle = '#654321';
    ctx.fillRect(houseX + 130, houseY + 120, 40, 80);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.strokeRect(houseX + 130, houseY + 120, 40, 80);

    // Climate label
    ctx.fillStyle = '#7c3aed';
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(requirements.name, canvas.width / 2, 40);
    ctx.font = '14px Inter, sans-serif';
    ctx.fillText(requirements.temperature, canvas.width / 2, 60);
}

window.buildHouse = function() {
    const wallType = document.querySelector('input[name="walls"]:checked').value;
    const roofType = document.querySelector('input[name="roof"]:checked').value;
    const hasWindows = document.getElementById('windows').checked;
    const hasGroundFloor = document.getElementById('ground-floor').checked;

    const requirements = climateRequirements[currentClimate];

    let score = 0;
    let feedback = [];

    // Check walls
    if (wallType === requirements.walls) {
        score += 25;
        feedback.push(`✅ <strong>Walls:</strong> ${requirements.reasons.walls}`);
    } else {
        feedback.push(`❌ <strong>Walls:</strong> Not ideal for this climate. ${requirements.reasons.walls}`);
    }

    // Check roof
    if (roofType === requirements.roof) {
        score += 25;
        feedback.push(`✅ <strong>Roof:</strong> ${requirements.reasons.roof}`);
    } else {
        feedback.push(`❌ <strong>Roof:</strong> Not ideal for this climate. ${requirements.reasons.roof}`);
    }

    // Check windows
    if (hasWindows === requirements.windows) {
        score += 25;
        feedback.push(`✅ <strong>Windows:</strong> ${requirements.reasons.windows}`);
    } else {
        feedback.push(`❌ <strong>Windows:</strong> Not ideal for this climate. ${requirements.reasons.windows}`);
    }

    // Check ground floor
    if (hasGroundFloor === requirements.groundFloor) {
        score += 25;
        feedback.push(`✅ <strong>Ground Floor:</strong> ${requirements.reasons.groundFloor}`);
    } else {
        feedback.push(`❌ <strong>Ground Floor:</strong> Not ideal for this climate. ${requirements.reasons.groundFloor}`);
    }

    // Display feedback
    const feedbackContainer = document.getElementById('feedback');
    let message = '';

    if (score === 100) {
        message = `<div style="background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%); padding: 1.5rem; border-radius: 8px; border-left: 4px solid #16a34a; margin-bottom: 1rem;">
            <h4 style="color: #16a34a; margin-bottom: 0.5rem;">🎉 Perfect Design! Score: ${score}/100</h4>
            <p>Excellent! Your house is perfectly suited for ${requirements.name}!</p>
        </div>`;
    } else if (score >= 75) {
        message = `<div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 1.5rem; border-radius: 8px; border-left: 4px solid #f59e0b; margin-bottom: 1rem;">
            <h4 style="color: #d97706; margin-bottom: 0.5rem;">👍 Good Design! Score: ${score}/100</h4>
            <p>Good job! Most features are suitable, but some improvements could be made.</p>
        </div>`;
    } else {
        message = `<div style="background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%); padding: 1.5rem; border-radius: 8px; border-left: 4px solid #dc2626; margin-bottom: 1rem;">
            <h4 style="color: #dc2626; margin-bottom: 0.5rem;">📚 Needs Improvement! Score: ${score}/100</h4>
            <p>Your house needs better adaptation to this climate. Check the feedback below!</p>
        </div>`;
    }

    message += '<div class="feedback-card">';
    feedback.forEach(item => {
        message += `<p style="margin-bottom: 0.75rem;">${item}</p>`;
    });
    message += '</div>';

    feedbackContainer.innerHTML = message;

    // Redraw house
    drawHouse();
};

// Auto-update house when changing features
document.addEventListener('change', (e) => {
    if (e.target.matches('input[name="walls"], input[name="roof"]')) {
        drawHouse();
    }
});
