/**
 * Breath Temperature Experiment Demo
 * Explore how your breath can feel both hot and cold
 */

(function() {
    const container = document.getElementById('breath-temperature');
    if (!container) return;

    container.innerHTML = `
        <div class="temp-interface">
            <div class="temp-header">
                <h4>🌡️ Breath Temperature Experiment</h4>
                <p>Discover how the same breath can be both hot AND cold!</p>
            </div>

            <div class="scenario-selector">
                <label>Choose a scenario:</label>
                <select id="scenario" onchange="updateScenario()">
                    <option value="cold-hands">❄️ Warming Cold Hands in Winter</option>
                    <option value="hot-food">🍲 Cooling Hot Soup</option>
                    <option value="hot-tea">☕ Cooling Hot Tea</option>
                    <option value="mirror">🪞 Fogging a Mirror</option>
                </select>
            </div>

            <div class="experiment-canvas-container">
                <canvas id="temp-canvas" width="700" height="400"></canvas>
                <div id="temp-display" class="temp-display"></div>
            </div>

            <div class="controls-panel">
                <button onclick="blowBreath()" id="blow-btn" class="blow-btn">💨 Blow Breath!</button>
                <button onclick="resetExperiment()" class="reset-btn">🔄 Reset</button>
            </div>

            <div class="explanation-panel" id="explanation"></div>

            <div class="info-panel">
                <h5>🧠 Key Learning:</h5>
                <p><strong>Your breath is ALWAYS about 37°C (body temperature)!</strong></p>
                <ul>
                    <li>✋ Cold hands (10°C) feel your breath as <span style="color: #dc2626;">WARM</span></li>
                    <li>🍲 Hot soup (80°C) feels your breath as <span style="color: #0284c7;">COOL</span></li>
                    <li>💨 The same breath, different effects based on comparison!</li>
                </ul>
            </div>
        </div>

        <style>
            .temp-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .temp-header {
                background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                text-align: center;
            }

            .temp-header h4 {
                color: #0284c7;
                margin-bottom: 0.5rem;
            }

            .scenario-selector {
                background: #fef3c7;
                padding: 1rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .scenario-selector label {
                display: block;
                color: #d97706;
                font-weight: 600;
                margin-bottom: 0.5rem;
            }

            .scenario-selector select {
                width: 100%;
                padding: 0.5rem;
                border: 2px solid #f59e0b;
                border-radius: 6px;
                font-size: 1rem;
            }

            .experiment-canvas-container {
                background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                position: relative;
            }

            #temp-canvas {
                display: block;
                margin: 0 auto;
                background: white;
                border-radius: 8px;
                max-width: 100%;
                height: auto;
            }

            .temp-display {
                text-align: center;
                font-size: 1.5rem;
                font-weight: bold;
                margin-top: 1rem;
                min-height: 40px;
            }

            .controls-panel {
                text-align: center;
                margin-bottom: 1.5rem;
            }

            .blow-btn, .reset-btn {
                padding: 0.75rem 2rem;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                font-size: 1rem;
                cursor: pointer;
                margin: 0.5rem;
                transition: all 0.3s ease;
            }

            .blow-btn {
                background: #0284c7;
                color: white;
            }

            .blow-btn:hover {
                background: #0369a1;
                transform: scale(1.05);
            }

            .reset-btn {
                background: white;
                border: 2px solid #0284c7;
                color: #0284c7;
            }

            .reset-btn:hover {
                background: #dbeafe;
            }

            .explanation-panel {
                background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                min-height: 80px;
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
                padding: 0.5rem 0;
                border-bottom: 1px solid rgba(22, 163, 74, 0.2);
            }
        </style>
    `;

    const canvas = document.getElementById('temp-canvas');
    const ctx = canvas.getContext('2d');
    let currentScenario = 'cold-hands';
    let breathVisible = false;

    function drawScenario(scenario, showBreath = false) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (scenario === 'cold-hands') {
            drawColdHands(showBreath);
        } else if (scenario === 'hot-food') {
            drawHotSoup(showBreath);
        } else if (scenario === 'hot-tea') {
            drawHotTea(showBreath);
        } else if (scenario === 'mirror') {
            drawMirror(showBreath);
        }
    }

    function drawColdHands(showBreath) {
        // Draw winter background
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw snowflakes
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            ctx.fillRect(x, y, 4, 4);
        }

        // Draw cold hands
        ctx.fillStyle = '#93c5fd';
        ctx.beginPath();
        ctx.ellipse(200, 200, 60, 80, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(500, 200, 60, 80, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw temperature labels
        ctx.fillStyle = '#0284c7';
        ctx.font = 'bold 20px Arial';
        ctx.fillText('Cold Hands', 250, 50);
        ctx.font = '18px Arial';
        ctx.fillText('10°C', 220, 300);

        if (showBreath) {
            // Draw warm breath
            ctx.fillStyle = 'rgba(239, 68, 68, 0.3)';
            ctx.beginPath();
            ctx.ellipse(350, 150, 100, 60, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#dc2626';
            ctx.font = 'bold 18px Arial';
            ctx.fillText('Your Breath: 37°C', 280, 100);
            ctx.fillText('WARMER than hands!', 270, 370);
        }
    }

    function drawHotSoup(showBreath) {
        // Draw kitchen background
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw bowl
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.ellipse(350, 300, 120, 30, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(230, 200, 240, 100);
        ctx.beginPath();
        ctx.ellipse(350, 200, 120, 30, 0, 0, Math.PI);
        ctx.fill();

        // Draw hot soup
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.ellipse(350, 220, 110, 25, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw steam
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 3;
        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.moveTo(280 + i * 35, 200);
            ctx.bezierCurveTo(290 + i * 35, 170, 280 + i * 35, 150, 290 + i * 35, 120);
            ctx.stroke();
        }

        // Temperature label
        ctx.fillStyle = '#dc2626';
        ctx.font = 'bold 20px Arial';
        ctx.fillText('Hot Soup: 80°C', 280, 50);

        if (showBreath) {
            // Draw cool breath
            ctx.fillStyle = 'rgba(14, 165, 233, 0.3)';
            ctx.beginPath();
            ctx.ellipse(350, 150, 100, 40, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0284c7';
            ctx.font = 'bold 18px Arial';
            ctx.fillText('Your Breath: 37°C', 280, 100);
            ctx.fillText('COOLER than soup!', 270, 370);
        }
    }

    function drawHotTea(showBreath) {
        // Draw background
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw cup
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(270, 220, 160, 120);
        ctx.fillStyle = '#e5e7eb';
        ctx.fillRect(280, 230, 140, 100);

        // Draw tea
        ctx.fillStyle = '#92400e';
        ctx.fillRect(285, 250, 130, 70);

        // Draw handle
        ctx.strokeStyle = '#e5e7eb';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(450, 280, 30, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();

        // Draw steam
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 3;
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(300 + i * 30, 250);
            ctx.bezierCurveTo(310 + i * 30, 220, 300 + i * 30, 200, 310 + i * 30, 170);
            ctx.stroke();
        }

        ctx.fillStyle = '#dc2626';
        ctx.font = 'bold 20px Arial';
        ctx.fillText('Hot Tea: 75°C', 290, 50);

        if (showBreath) {
            ctx.fillStyle = 'rgba(14, 165, 233, 0.3)';
            ctx.beginPath();
            ctx.ellipse(350, 150, 90, 35, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0284c7';
            ctx.font = 'bold 18px Arial';
            ctx.fillText('Your Breath: 37°C', 280, 110);
            ctx.fillText('COOLER than tea!', 280, 370);
        }
    }

    function drawMirror(showBreath) {
        // Draw background
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw mirror
        ctx.fillStyle = showBreath ? '#cbd5e1' : '#f8fafc';
        ctx.fillRect(180, 80, 340, 260);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 8;
        ctx.strokeRect(180, 80, 340, 260);

        if (!showBreath) {
            // Draw clear reflection
            ctx.fillStyle = '#0284c7';
            ctx.font = '24px Arial';
            ctx.fillText('Clear Mirror', 280, 220);
        } else {
            // Draw foggy mirror
            ctx.fillStyle = 'rgba(203, 213, 225, 0.8)';
            ctx.fillRect(190, 90, 320, 240);

            // Draw water droplets
            ctx.fillStyle = 'rgba(100, 116, 139, 0.5)';
            for (let i = 0; i < 15; i++) {
                const x = 200 + Math.random() * 300;
                const y = 100 + Math.random() * 220;
                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = '#64748b';
            ctx.font = 'bold 18px Arial';
            ctx.fillText('Foggy from', 290, 200);
            ctx.fillText('Water Vapor!', 285, 230);
        }

        ctx.fillStyle = '#0284c7';
        ctx.font = 'bold 20px Arial';
        ctx.fillText('Mirror Experiment', 260, 50);

        if (showBreath) {
            ctx.fillStyle = '#dc2626';
            ctx.font = '16px Arial';
            ctx.fillText('Warm breath contains water vapor', 220, 370);
            ctx.fillText('that condenses on cool mirror!', 230, 390);
        }
    }

    window.updateScenario = function() {
        currentScenario = document.getElementById('scenario').value;
        breathVisible = false;
        drawScenario(currentScenario, false);
        document.getElementById('explanation').innerHTML = '';
        document.getElementById('temp-display').innerHTML = '';
    };

    window.blowBreath = function() {
        breathVisible = true;
        drawScenario(currentScenario, true);

        const scenarios = {
            'cold-hands': {
                before: 'Cold hands: 10°C',
                after: 'After blowing: Hands feel WARMER!',
                explanation: '🌡️ <strong>Why it works:</strong> Your breath (37°C) is WARMER than your cold hands (10°C). When you blow warm air on cold hands, heat transfers from your breath to your hands, making them feel warmer! The same breath that warms cold hands...'
            },
            'hot-food': {
                before: 'Hot soup: 80°C',
                after: 'After blowing: Soup feels COOLER!',
                explanation: '🌡️ <strong>Why it works:</strong> Your breath (37°C) is COOLER than the hot soup (80°C). When you blow on hot soup, the cooler air absorbs heat and the moving air carries heat away, cooling the soup down! ...can also cool hot food!'
            },
            'hot-tea': {
                before: 'Hot tea: 75°C',
                after: 'After blowing: Tea feels COOLER!',
                explanation: '🌡️ <strong>Why it works:</strong> Your breath (37°C) is COOLER than the hot tea (75°C). Blowing creates air movement that carries heat away from the tea\'s surface, cooling it faster! This is why we blow on hot drinks before sipping.'
            },
            'mirror': {
                before: 'Clear mirror',
                after: 'Mirror becomes FOGGY!',
                explanation: '💧 <strong>Why it happens:</strong> Your breath contains invisible water vapor. When warm, moist breath touches the cool mirror, the water vapor condenses into tiny water droplets. This is why mirrors fog up in bathrooms during hot showers too!'
            }
        };

        const scenario = scenarios[currentScenario];
        document.getElementById('temp-display').innerHTML = `
            <div style="color: #16a34a;">${scenario.after}</div>
        `;

        document.getElementById('explanation').innerHTML = `
            <p style="margin-bottom: 0.5rem;"><strong style="color: #d97706;">Before:</strong> ${scenario.before}</p>
            <p>${scenario.explanation}</p>
        `;
    };

    window.resetExperiment = function() {
        breathVisible = false;
        drawScenario(currentScenario, false);
        document.getElementById('explanation').innerHTML = '<p style="color: #6b7280; font-style: italic;">Choose a scenario above and click "Blow Breath!" to see what happens!</p>';
        document.getElementById('temp-display').innerHTML = '';
    };

    // Initialize
    resetExperiment();
    drawScenario('cold-hands', false);

})();
