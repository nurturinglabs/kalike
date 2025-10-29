/**
 * Musical Breath Game Demo
 * Create different sounds by blowing in various ways
 */

(function() {
    const container = document.getElementById('musical-breath');
    if (!container) return;

    container.innerHTML = `
        <div class="music-interface">
            <div class="music-header">
                <h4>🎵 Blowing Sounds Game</h4>
                <p>Learn about musical instruments that use breath!</p>
            </div>

            <div class="instrument-selector">
                <label>Choose an instrument to learn about:</label>
                <div class="instrument-grid">
                    <button class="instrument-btn" data-instrument="flute" onclick="selectInstrument('flute')">
                        🎺 Flute
                    </button>
                    <button class="instrument-btn" data-instrument="trumpet" onclick="selectInstrument('trumpet')">
                        🎺 Trumpet
                    </button>
                    <button class="instrument-btn" data-instrument="harmonica" onclick="selectInstrument('harmonica')">
                        🎹 Harmonica
                    </button>
                    <button class="instrument-btn" data-instrument="whistle" onclick="selectInstrument('whistle')">
                        📄 Paper Whistle
                    </button>
                    <button class="instrument-btn" data-instrument="balloon" onclick="selectInstrument('balloon')">
                        🎈 Balloon
                    </button>
                    <button class="instrument-btn" data-instrument="candle" onclick="selectInstrument('candle')">
                        🕯️ Candle Flame
                    </button>
                </div>
            </div>

            <div class="instrument-canvas-container">
                <canvas id="music-canvas" width="700" height="400"></canvas>
            </div>

            <div class="info-display" id="instrument-info"></div>

            <div class="blowing-strength">
                <label>🌬️ Blowing Strength:</label>
                <input type="range" id="blow-strength" min="1" max="10" value="5" oninput="updateBlowing()">
                <div class="strength-labels">
                    <span>Gentle</span>
                    <span>Medium</span>
                    <span>Strong</span>
                </div>
            </div>

            <div class="action-panel">
                <button onclick="blowInstrument()" class="blow-action-btn">💨 Blow!</button>
                <button onclick="resetDemo()" class="reset-demo-btn">🔄 Reset</button>
            </div>

            <div class="learning-panel">
                <h5>🎼 How Musical Instruments Use Breath:</h5>
                <div class="learning-grid">
                    <div class="learning-card">
                        <h6>🎺 Wind Instruments</h6>
                        <p>Flute, trumpet, saxophone, clarinet - all use breath!</p>
                        <p>Air vibrates inside the instrument to create sound</p>
                    </div>
                    <div class="learning-card">
                        <h6>🔊 Sound Volume</h6>
                        <p>Blow gently → Soft sound</p>
                        <p>Blow hard → Loud sound</p>
                    </div>
                    <div class="learning-card">
                        <h6>🎵 Different Notes</h6>
                        <p>Cover different holes or use different finger positions</p>
                        <p>Changes the length of vibrating air = different notes!</p>
                    </div>
                </div>
            </div>

            <div class="activity-panel">
                <h5>✨ Try This at Home:</h5>
                <ul>
                    <li>🎈 Blow up a balloon and let it go - listen to the sound!</li>
                    <li>📄 Make a paper whistle by folding paper</li>
                    <li>🍃 Try making sounds with a leaf</li>
                    <li>🥤 Blow across the top of an empty bottle</li>
                    <li>🎺 If you have a recorder or flute, practice different notes</li>
                </ul>
            </div>
        </div>

        <style>
            .music-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .music-header {
                background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                text-align: center;
            }

            .music-header h4 {
                color: #0284c7;
                margin-bottom: 0.5rem;
            }

            .instrument-selector {
                background: #fef3c7;
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .instrument-selector label {
                display: block;
                color: #d97706;
                font-weight: 600;
                margin-bottom: 1rem;
            }

            .instrument-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
                gap: 1rem;
            }

            .instrument-btn {
                padding: 1rem;
                background: white;
                border: 2px solid #f59e0b;
                color: #d97706;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .instrument-btn:hover {
                background: #fef3c7;
                transform: translateY(-3px);
            }

            .instrument-btn.active {
                background: #f59e0b;
                color: white;
                transform: scale(1.05);
            }

            .instrument-canvas-container {
                background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            #music-canvas {
                display: block;
                margin: 0 auto;
                background: white;
                border-radius: 8px;
                max-width: 100%;
                height: auto;
            }

            .info-display {
                background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                min-height: 100px;
            }

            .blowing-strength {
                background: #e0e7ff;
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .blowing-strength label {
                display: block;
                color: #4f46e5;
                font-weight: 600;
                margin-bottom: 0.75rem;
            }

            .blowing-strength input[type="range"] {
                width: 100%;
                margin-bottom: 0.5rem;
            }

            .strength-labels {
                display: flex;
                justify-content: space-between;
                color: #6366f1;
                font-size: 0.9rem;
            }

            .action-panel {
                text-align: center;
                margin-bottom: 1.5rem;
            }

            .blow-action-btn, .reset-demo-btn {
                padding: 0.75rem 2rem;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                margin: 0.5rem;
                transition: all 0.3s ease;
                font-size: 1rem;
            }

            .blow-action-btn {
                background: #0284c7;
                color: white;
            }

            .blow-action-btn:hover {
                background: #0369a1;
                transform: scale(1.05);
            }

            .reset-demo-btn {
                background: white;
                border: 2px solid #0284c7;
                color: #0284c7;
            }

            .reset-demo-btn:hover {
                background: #dbeafe;
            }

            .learning-panel {
                background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .learning-panel h5 {
                color: #d97706;
                margin-bottom: 1rem;
            }

            .learning-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 1rem;
            }

            .learning-card {
                background: white;
                padding: 1.25rem;
                border-radius: 8px;
                border-left: 4px solid #f59e0b;
            }

            .learning-card h6 {
                color: #d97706;
                margin-bottom: 0.75rem;
            }

            .learning-card p {
                margin: 0.5rem 0;
                font-size: 0.95rem;
            }

            .activity-panel {
                background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
                padding: 1.5rem;
                border-radius: 8px;
            }

            .activity-panel h5 {
                color: #4f46e5;
                margin-bottom: 1rem;
            }

            .activity-panel ul {
                padding-left: 1.5rem;
                line-height: 1.8;
            }

            .activity-panel li {
                margin: 0.5rem 0;
            }
        </style>
    `;

    const canvas = document.getElementById('music-canvas');
    const ctx = canvas.getContext('2d');

    let currentInstrument = null;
    let blowStrength = 5;

    const instrumentInfo = {
        'flute': {
            name: 'Flute',
            description: 'The flute is a wind instrument you play by blowing across a hole. Air vibrates inside the tube to create beautiful sounds!',
            howItWorks: 'Cover different holes with your fingers to change the length of the vibrating air column, creating different musical notes.',
            color: '#8b5cf6'
        },
        'trumpet': {
            name: 'Trumpet',
            description: 'The trumpet is a brass instrument where you blow into a mouthpiece. Your lips vibrate to create the sound!',
            howItWorks: 'Press different valves to change the length of the tube. Blow harder for higher notes, gentler for lower notes.',
            color: '#f59e0b'
        },
        'harmonica': {
            name: 'Harmonica',
            description: 'A harmonica has small metal reeds inside. When you blow or suck air through it, the reeds vibrate!',
            howItWorks: 'Different holes play different notes. You can both blow OUT and breathe IN to play a harmonica!',
            color: '#06b6d4'
        },
        'whistle': {
            name: 'Paper Whistle',
            description: 'You can make a simple whistle from folded paper! Air rushing through the small opening creates a whistling sound.',
            howItWorks: 'Fold paper to create a small slit. When you blow across it, air vibrates at the edges, making a whistle sound!',
            color: '#fbbf24'
        },
        'balloon': {
            name: 'Balloon',
            description: 'When you let air out of a balloon, it makes funny sounds! The rubber opening vibrates as air rushes out.',
            howItWorks: 'Stretch the opening in different ways to change the pitch. Fast air = high pitch, slower air = lower pitch!',
            color: '#ec4899'
        },
        'candle': {
            name: 'Blowing Out Candles',
            description: 'Blowing gently on a candle makes it flicker. Blowing hard puts it out! This shows air movement.',
            howItWorks: 'Gentle blow = more oxygen = brighter flame. Strong blow = flame blown away completely!',
            color: '#f97316'
        }
    };

    function drawInstrument(instrument, strength) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw background
        ctx.fillStyle = '#f0f9ff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        if (!instrument) {
            ctx.fillStyle = '#64748b';
            ctx.font = '24px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Select an instrument above!', 350, 200);
            return;
        }

        const info = instrumentInfo[instrument];

        if (instrument === 'flute') {
            drawFlute(strength, info.color);
        } else if (instrument === 'trumpet') {
            drawTrumpet(strength, info.color);
        } else if (instrument === 'harmonica') {
            drawHarmonica(strength, info.color);
        } else if (instrument === 'whistle') {
            drawWhistle(strength, info.color);
        } else if (instrument === 'balloon') {
            drawBalloon(strength, info.color);
        } else if (instrument === 'candle') {
            drawCandle(strength, info.color);
        }
    }

    function drawFlute(strength, color) {
        // Flute body
        ctx.fillStyle = color;
        ctx.fillRect(150, 180, 400, 40);

        // Holes
        ctx.fillStyle = '#1f2937';
        for (let i = 0; i < 7; i++) {
            ctx.beginPath();
            ctx.arc(200 + i * 50, 200, 12, 0, Math.PI * 2);
            ctx.fill();
        }

        // Sound waves if blowing
        if (strength > 0) {
            drawSoundWaves(550, 200, strength);
        }
    }

    function drawTrumpet(strength, color) {
        // Bell
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(500, 150);
        ctx.lineTo(600, 120);
        ctx.lineTo(600, 280);
        ctx.lineTo(500, 250);
        ctx.closePath();
        ctx.fill();

        // Tube
        ctx.fillRect(200, 180, 300, 40);

        // Valves
        ctx.fillStyle = '#1f2937';
        for (let i = 0; i < 3; i++) {
            ctx.fillRect(280 + i * 60, 160, 30, 60);
        }

        if (strength > 0) {
            drawSoundWaves(600, 200, strength);
        }
    }

    function drawHarmonica(strength, color) {
        // Body
        ctx.fillStyle = color;
        ctx.fillRect(200, 150, 300, 100);

        // Holes
        ctx.fillStyle = '#1f2937';
        for (let i = 0; i < 10; i++) {
            ctx.fillRect(220 + i * 28, 180, 20, 40);
        }

        if (strength > 0) {
            drawSoundWaves(500, 200, strength);
        }
    }

    function drawWhistle(strength, color) {
        // Paper
        ctx.fillStyle = color;
        ctx.fillRect(250, 150, 200, 100);

        // Fold lines
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(350, 150);
        ctx.lineTo(350, 250);
        ctx.stroke();

        if (strength > 0) {
            drawSoundWaves(450, 200, strength);
        }
    }

    function drawBalloon(strength, color) {
        // Balloon
        const size = Math.max(50, 100 - strength * 5);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.ellipse(350, 180, size, size * 1.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Knot
        ctx.fillStyle = '#78350f';
        ctx.fillRect(345, 180 + size * 1.2, 10, 30);

        // Air coming out
        if (strength > 0) {
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 3;
            for (let i = 0; i < strength; i++) {
                ctx.beginPath();
                ctx.moveTo(350, 180 + size * 1.2 + 30);
                ctx.lineTo(350 - 10 + Math.random() * 20, 250 + i * 15);
                ctx.stroke();
            }
        }
    }

    function drawCandle(strength, color) {
        // Candle body
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(325, 220, 50, 100);

        // Wick
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(350, 220);
        ctx.lineTo(350, 200);
        ctx.stroke();

        // Flame (changes with strength)
        if (strength < 7) {
            const flameHeight = 30 - strength * 2;
            const flameWidth = 15 - strength;

            ctx.fillStyle = '#f97316';
            ctx.beginPath();
            ctx.ellipse(350, 200 - flameHeight / 2, flameWidth, flameHeight, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.ellipse(350, 200 - flameHeight / 2 + 3, flameWidth - 3, flameHeight - 8, 0, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Flame blown out
            ctx.fillStyle = '#64748b';
            ctx.font = 'bold 20px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('💨 Blown out!', 350, 150);
        }

        // Blow indicator
        if (strength > 0) {
            ctx.strokeStyle = '#0284c7';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(250, 200);
            ctx.lineTo(320, 200);
            ctx.stroke();

            // Arrow
            ctx.fillStyle = '#0284c7';
            ctx.beginPath();
            ctx.moveTo(320, 200);
            ctx.lineTo(310, 195);
            ctx.lineTo(310, 205);
            ctx.closePath();
            ctx.fill();
        }
    }

    function drawSoundWaves(x, y, strength) {
        ctx.strokeStyle = 'rgba(14, 165, 233, 0.6)';
        ctx.lineWidth = 2;

        for (let i = 0; i < strength; i++) {
            ctx.beginPath();
            ctx.arc(x, y, 20 + i * 15, 0, Math.PI * 2);
            ctx.stroke();
        }
    }

    window.selectInstrument = function(instrument) {
        currentInstrument = instrument;

        // Update button states
        document.querySelectorAll('.instrument-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');

        // Show info
        const info = instrumentInfo[instrument];
        document.getElementById('instrument-info').innerHTML = `
            <h5 style="color: ${info.color}; margin-bottom: 0.75rem;">${info.name}</h5>
            <p style="margin-bottom: 0.5rem;"><strong>About:</strong> ${info.description}</p>
            <p><strong>How it works:</strong> ${info.howItWorks}</p>
        `;

        blowStrength = 5;
        document.getElementById('blow-strength').value = 5;
        drawInstrument(instrument, 0);
    };

    window.updateBlowing = function() {
        blowStrength = parseInt(document.getElementById('blow-strength').value);
    };

    window.blowInstrument = function() {
        if (!currentInstrument) {
            alert('Please select an instrument first!');
            return;
        }

        drawInstrument(currentInstrument, blowStrength);

        // Show visual feedback
        setTimeout(() => {
            drawInstrument(currentInstrument, 0);
        }, 1500);
    };

    window.resetDemo = function() {
        currentInstrument = null;
        blowStrength = 5;
        document.getElementById('blow-strength').value = 5;

        document.querySelectorAll('.instrument-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        document.getElementById('instrument-info').innerHTML = '<p style="color: #6b7280; font-style: italic;">Select an instrument to learn how it works!</p>';

        drawInstrument(null, 0);
    };

    // Initialize
    drawInstrument(null, 0);
    document.getElementById('instrument-info').innerHTML = '<p style="color: #6b7280; font-style: italic;">Select an instrument to learn how it works!</p>';

})();
