/**
 * Paper Snake Air Movement Demo
 * Watch how hot and cold air moves in different directions
 */

(function() {
    const container = document.getElementById('paper-snake');
    if (!container) return;

    container.innerHTML = `
        <div class="snake-interface">
            <div class="snake-header">
                <h4>🐍 Air Movement Snake Experiment</h4>
                <p>See how hot air rises and cold air falls!</p>
            </div>

            <div class="heat-source-selector">
                <label>Place the snake near:</label>
                <div class="source-buttons">
                    <button class="source-btn active" data-source="candle" onclick="selectSource('candle')">
                        🕯️ Candle (Hot)
                    </button>
                    <button class="source-btn" data-source="hot-water" onclick="selectSource('hot-water')">
                        ☕ Hot Water
                    </button>
                    <button class="source-btn" data-source="fan" onclick="selectSource('fan')">
                        🌀 Fan (Cold)
                    </button>
                    <button class="source-btn" data-source="nothing" onclick="selectSource('nothing')">
                        ❌ Nothing
                    </button>
                </div>
            </div>

            <div class="snake-canvas-container">
                <canvas id="snake-canvas" width="700" height="500"></canvas>
                <div id="direction-display" class="direction-display"></div>
            </div>

            <div class="controls-panel">
                <button onclick="startAnimation()" id="animate-btn" class="animate-btn">🔄 Start Movement</button>
                <button onclick="stopAnimation()" id="stop-animate-btn" class="stop-btn">⏸️ Stop</button>
            </div>

            <div class="explanation-panel">
                <h5>🧠 How It Works:</h5>
                <div class="explanation-grid">
                    <div class="explain-card hot">
                        <h6>🔥 Hot Air</h6>
                        <p>Hot air is <strong>lighter (less dense)</strong> than cold air</p>
                        <p>→ Hot air <strong>RISES UP</strong></p>
                        <p>→ Snake spins <strong>CLOCKWISE</strong> ⟳</p>
                    </div>
                    <div class="explain-card cold">
                        <h6>❄️ Cold Air</h6>
                        <p>Cold air is <strong>heavier (more dense)</strong> than hot air</p>
                        <p>→ Cold air <strong>SINKS DOWN</strong></p>
                        <p>→ Snake spins <strong>ANTI-CLOCKWISE</strong> ⟲</p>
                    </div>
                </div>
            </div>

            <div class="instructions-panel">
                <h5>📋 Make Your Own Paper Snake:</h5>
                <ol>
                    <li>Cut a round paper (10-15 cm wide)</li>
                    <li>Cut it in a spiral shape from outside to center</li>
                    <li>Tie threads on both sides to hang it</li>
                    <li>Hang it near hot things (tea, candle) or under a fan</li>
                    <li>Watch which way it spins! Always view from TOP</li>
                </ol>
            </div>
        </div>

        <style>
            .snake-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .snake-header {
                background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                text-align: center;
            }

            .snake-header h4 {
                color: #0284c7;
                margin-bottom: 0.5rem;
            }

            .heat-source-selector {
                background: #fef3c7;
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .heat-source-selector label {
                display: block;
                color: #d97706;
                font-weight: 600;
                margin-bottom: 1rem;
            }

            .source-buttons {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
                gap: 1rem;
            }

            .source-btn {
                padding: 1rem;
                background: white;
                border: 2px solid #f59e0b;
                color: #d97706;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .source-btn:hover {
                background: #fef3c7;
            }

            .source-btn.active {
                background: #f59e0b;
                color: white;
            }

            .snake-canvas-container {
                background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                position: relative;
            }

            #snake-canvas {
                display: block;
                margin: 0 auto;
                background: white;
                border-radius: 8px;
                max-width: 100%;
                height: auto;
            }

            .direction-display {
                text-align: center;
                font-size: 1.3rem;
                font-weight: bold;
                margin-top: 1rem;
                min-height: 35px;
            }

            .controls-panel {
                text-align: center;
                margin-bottom: 1.5rem;
            }

            .animate-btn, .stop-btn {
                padding: 0.75rem 2rem;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                margin: 0.5rem;
                transition: all 0.3s ease;
            }

            .animate-btn {
                background: #0284c7;
                color: white;
            }

            .animate-btn:hover {
                background: #0369a1;
                transform: scale(1.05);
            }

            .stop-btn {
                background: white;
                border: 2px solid #dc2626;
                color: #dc2626;
            }

            .stop-btn:hover {
                background: #fee2e2;
            }

            .explanation-panel {
                background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .explanation-panel h5 {
                color: #16a34a;
                margin-bottom: 1rem;
            }

            .explanation-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 1rem;
            }

            .explain-card {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                border-left: 4px solid #16a34a;
            }

            .explain-card.hot {
                border-left-color: #dc2626;
            }

            .explain-card.cold {
                border-left-color: #0284c7;
            }

            .explain-card h6 {
                color: #16a34a;
                margin-bottom: 0.75rem;
            }

            .explain-card.hot h6 {
                color: #dc2626;
            }

            .explain-card.cold h6 {
                color: #0284c7;
            }

            .explain-card p {
                margin: 0.5rem 0;
                font-size: 0.95rem;
            }

            .instructions-panel {
                background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                padding: 1.5rem;
                border-radius: 8px;
            }

            .instructions-panel h5 {
                color: #d97706;
                margin-bottom: 1rem;
            }

            .instructions-panel ol {
                padding-left: 1.5rem;
                line-height: 1.8;
            }

            .instructions-panel li {
                margin: 0.5rem 0;
            }
        </style>
    `;

    const canvas = document.getElementById('snake-canvas');
    const ctx = canvas.getContext('2d');

    let currentSource = 'candle';
    let isAnimating = false;
    let animationId = null;
    let rotation = 0;

    function drawScene(source, angle) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw background
        ctx.fillStyle = '#f0f9ff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const centerX = 350;
        const centerY = 250;

        // Draw heat/cold source
        if (source === 'candle') {
            drawCandle(centerX, 450);
        } else if (source === 'hot-water') {
            drawHotWater(centerX, 450);
        } else if (source === 'fan') {
            drawFan(centerX, 50);
        }

        // Draw string
        if (source === 'fan') {
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(centerX, 50);
            ctx.lineTo(centerX, 150);
            ctx.stroke();
        } else {
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(centerX, 50);
            ctx.lineTo(centerX, 150);
            ctx.stroke();
        }

        // Draw spiral snake
        drawSnake(centerX, 150, angle);

        // Draw air movement indicators
        if (source !== 'nothing') {
            drawAirFlow(source, centerX);
        }
    }

    function drawSnake(x, y, angle) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        // Draw spiral
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 4;
        ctx.beginPath();

        let radius = 5;
        for (let a = 0; a < Math.PI * 6; a += 0.1) {
            const spiralX = Math.cos(a) * radius;
            const spiralY = Math.sin(a) * radius;
            if (a === 0) {
                ctx.moveTo(spiralX, spiralY);
            } else {
                ctx.lineTo(spiralX, spiralY);
            }
            radius += 1;
        }
        ctx.stroke();

        // Draw snake head
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(Math.cos(Math.PI * 6) * radius, Math.sin(Math.PI * 6) * radius, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    function drawCandle(x, y) {
        // Candle body
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(x - 15, y - 60, 30, 60);

        // Wick
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y - 60);
        ctx.lineTo(x, y - 70);
        ctx.stroke();

        // Flame
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.ellipse(x, y - 75, 8, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.ellipse(x, y - 73, 5, 8, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawHotWater(x, y) {
        // Cup
        ctx.fillStyle = '#e5e7eb';
        ctx.fillRect(x - 40, y - 60, 80, 60);

        // Hot water
        ctx.fillStyle = '#0ea5e9';
        ctx.fillRect(x - 35, y - 50, 70, 45);

        // Steam
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(x - 20 + i * 20, y - 60);
            ctx.bezierCurveTo(x - 15 + i * 20, y - 80, x - 20 + i * 20, y - 100, x - 15 + i * 20, y - 120);
            ctx.stroke();
        }
    }

    function drawFan(x, y) {
        // Fan base
        ctx.fillStyle = '#475569';
        ctx.fillRect(x - 50, y, 100, 20);

        // Fan blades
        ctx.fillStyle = '#94a3b8';
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.translate(x, y + 10);
            ctx.rotate((i * Math.PI) / 2);
            ctx.fillRect(-40, -5, 80, 10);
            ctx.restore();
        }

        // Center
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(x, y + 10, 15, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawAirFlow(source, x) {
        if (source === 'candle' || source === 'hot-water') {
            // Hot air rising
            ctx.strokeStyle = '#ef4444';
            ctx.fillStyle = '#ef4444';
            ctx.lineWidth = 3;

            for (let i = 0; i < 5; i++) {
                const xPos = x - 40 + i * 20;
                ctx.beginPath();
                ctx.moveTo(xPos, 400);
                ctx.lineTo(xPos, 200);
                ctx.stroke();

                // Arrow up
                ctx.beginPath();
                ctx.moveTo(xPos, 200);
                ctx.lineTo(xPos - 5, 210);
                ctx.lineTo(xPos + 5, 210);
                ctx.closePath();
                ctx.fill();
            }
        } else if (source === 'fan') {
            // Cold air falling
            ctx.strokeStyle = '#0284c7';
            ctx.fillStyle = '#0284c7';
            ctx.lineWidth = 3;

            for (let i = 0; i < 5; i++) {
                const xPos = x - 40 + i * 20;
                ctx.beginPath();
                ctx.moveTo(xPos, 100);
                ctx.lineTo(xPos, 300);
                ctx.stroke();

                // Arrow down
                ctx.beginPath();
                ctx.moveTo(xPos, 300);
                ctx.lineTo(xPos - 5, 290);
                ctx.lineTo(xPos + 5, 290);
                ctx.closePath();
                ctx.fill();
            }
        }
    }

    function animate() {
        if (!isAnimating) return;

        const rotationSpeed = currentSource === 'fan' ? -0.03 : 0.03;
        rotation += rotationSpeed;

        drawScene(currentSource, rotation);
        animationId = requestAnimationFrame(animate);
    }

    window.selectSource = function(source) {
        currentSource = source;

        // Update button states
        document.querySelectorAll('.source-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');

        // Update direction display
        const directions = {
            'candle': '<span style="color: #dc2626;">⟳ Spinning CLOCKWISE (Hot air rises!)</span>',
            'hot-water': '<span style="color: #dc2626;">⟳ Spinning CLOCKWISE (Hot air rises!)</span>',
            'fan': '<span style="color: #0284c7;">⟲ Spinning ANTI-CLOCKWISE (Cold air falls!)</span>',
            'nothing': '<span style="color: #6b7280;">Not moving (No air flow)</span>'
        };

        document.getElementById('direction-display').innerHTML = directions[source];

        // Reset and restart if already animating
        if (isAnimating) {
            rotation = 0;
        }

        drawScene(source, rotation);

        if (source === 'nothing') {
            stopAnimation();
        }
    };

    window.startAnimation = function() {
        if (currentSource === 'nothing') {
            alert('Please select a heat source (candle, hot water) or cooling source (fan) first!');
            return;
        }

        isAnimating = true;
        animate();
        document.getElementById('animate-btn').disabled = true;
        document.getElementById('stop-animate-btn').disabled = false;
    };

    window.stopAnimation = function() {
        isAnimating = false;
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        document.getElementById('animate-btn').disabled = false;
        document.getElementById('stop-animate-btn').disabled = true;
    };

    // Initialize
    drawScene('candle', 0);
    document.getElementById('direction-display').innerHTML = '<span style="color: #dc2626;">⟳ Spinning CLOCKWISE (Hot air rises!)</span>';
    document.getElementById('stop-animate-btn').disabled = true;

})();
