/**
 * Breathing Rate Simulator Demo
 * See how breathing changes with activity level
 */

(function() {
    const container = document.getElementById('breathing-simulator');
    if (!container) return;

    container.innerHTML = `
        <div class="breathing-interface">
            <div class="breathing-header">
                <h4>🫁 Breathing Rate Simulator</h4>
                <p>Discover how your breathing changes with different activities!</p>
            </div>

            <div class="activity-selector">
                <label>Select Activity Level:</label>
                <div class="activity-buttons">
                    <button class="activity-btn active" data-activity="resting" onclick="selectActivity('resting')">
                        😴 Resting
                    </button>
                    <button class="activity-btn" data-activity="walking" onclick="selectActivity('walking')">
                        🚶 Walking
                    </button>
                    <button class="activity-btn" data-activity="jogging" onclick="selectActivity('jogging')">
                        🏃 Jogging
                    </button>
                    <button class="activity-btn" data-activity="running" onclick="selectActivity('running')">
                        💨 Running Fast
                    </button>
                </div>
            </div>

            <div class="breathing-canvas-container">
                <canvas id="breathing-canvas" width="700" height="400"></canvas>
            </div>

            <div class="stats-panel">
                <div class="stat-card">
                    <div class="stat-icon">💨</div>
                    <div class="stat-label">Breaths per Minute</div>
                    <div class="stat-value" id="breath-rate">12</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">❤️</div>
                    <div class="stat-label">Heart Rate (BPM)</div>
                    <div class="stat-value" id="heart-rate">70</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">🫁</div>
                    <div class="stat-label">Oxygen Needed</div>
                    <div class="stat-value" id="oxygen-level">Normal</div>
                </div>
            </div>

            <div class="controls-panel">
                <button onclick="startBreathing()" id="start-btn" class="control-btn primary">▶️ Start Animation</button>
                <button onclick="stopBreathing()" id="stop-btn" class="control-btn">⏸️ Pause</button>
            </div>

            <div class="info-panel">
                <h5>📊 Activity Comparison:</h5>
                <table class="comparison-table">
                    <tr>
                        <th>Activity</th>
                        <th>Breaths/min</th>
                        <th>Heart Rate</th>
                        <th>Why?</th>
                    </tr>
                    <tr>
                        <td>😴 Resting</td>
                        <td>12-16</td>
                        <td>60-80 BPM</td>
                        <td>Body needs normal oxygen</td>
                    </tr>
                    <tr>
                        <td>🚶 Walking</td>
                        <td>18-22</td>
                        <td>90-110 BPM</td>
                        <td>Moderate oxygen demand</td>
                    </tr>
                    <tr>
                        <td>🏃 Jogging</td>
                        <td>25-30</td>
                        <td>120-140 BPM</td>
                        <td>High oxygen for muscles</td>
                    </tr>
                    <tr>
                        <td>💨 Running</td>
                        <td>35-45</td>
                        <td>150-180 BPM</td>
                        <td>Maximum oxygen needed!</td>
                    </tr>
                </table>
            </div>
        </div>

        <style>
            .breathing-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .breathing-header {
                background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                text-align: center;
            }

            .breathing-header h4 {
                color: #0284c7;
                margin-bottom: 0.5rem;
            }

            .activity-selector {
                background: #fef3c7;
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .activity-selector label {
                display: block;
                color: #d97706;
                font-weight: 600;
                margin-bottom: 1rem;
            }

            .activity-buttons {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
                gap: 1rem;
            }

            .activity-btn {
                padding: 1rem;
                background: white;
                border: 2px solid #f59e0b;
                color: #d97706;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .activity-btn:hover {
                background: #fef3c7;
            }

            .activity-btn.active {
                background: #f59e0b;
                color: white;
            }

            .breathing-canvas-container {
                background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            #breathing-canvas {
                display: block;
                margin: 0 auto;
                background: white;
                border-radius: 8px;
                max-width: 100%;
                height: auto;
            }

            .stats-panel {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                gap: 1rem;
                margin-bottom: 1.5rem;
            }

            .stat-card {
                background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
                padding: 1.5rem;
                border-radius: 8px;
                text-align: center;
            }

            .stat-icon {
                font-size: 2.5rem;
                margin-bottom: 0.5rem;
            }

            .stat-label {
                font-size: 0.9rem;
                color: #15803d;
                margin-bottom: 0.5rem;
            }

            .stat-value {
                font-size: 2rem;
                font-weight: bold;
                color: #16a34a;
            }

            .controls-panel {
                text-align: center;
                margin-bottom: 1.5rem;
            }

            .control-btn {
                padding: 0.75rem 2rem;
                border: 2px solid #0284c7;
                background: white;
                color: #0284c7;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                margin: 0.5rem;
                transition: all 0.3s ease;
            }

            .control-btn.primary {
                background: #0284c7;
                color: white;
            }

            .control-btn:hover {
                transform: scale(1.05);
            }

            .info-panel {
                background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                padding: 1.5rem;
                border-radius: 8px;
            }

            .info-panel h5 {
                color: #d97706;
                margin-bottom: 1rem;
            }

            .comparison-table {
                width: 100%;
                background: white;
                border-radius: 8px;
                overflow: hidden;
            }

            .comparison-table th,
            .comparison-table td {
                padding: 0.75rem;
                text-align: left;
                border-bottom: 1px solid #fde68a;
            }

            .comparison-table th {
                background: #f59e0b;
                color: white;
                font-weight: 600;
            }

            .comparison-table tr:hover {
                background: #fef3c7;
            }
        </style>
    `;

    const canvas = document.getElementById('breathing-canvas');
    const ctx = canvas.getContext('2d');

    let currentActivity = 'resting';
    let isAnimating = false;
    let animationId = null;
    let chestSize = 0;
    let breathingIn = true;
    let breathCount = 0;

    const activityData = {
        'resting': { breathRate: 14, heartRate: 70, speed: 0.03, oxygenLevel: 'Normal' },
        'walking': { breathRate: 20, heartRate: 100, speed: 0.05, oxygenLevel: 'Moderate' },
        'jogging': { breathRate: 28, heartRate: 130, speed: 0.08, oxygenLevel: 'High' },
        'running': { breathRate: 40, heartRate: 165, speed: 0.12, oxygenLevel: 'Very High' }
    };

    function drawPerson(chestExpansion) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw background
        ctx.fillStyle = '#f0f9ff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const centerX = 350;
        const centerY = 200;

        // Draw head
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(centerX, centerY - 100, 40, 0, Math.PI * 2);
        ctx.fill();

        // Draw body (expands with breathing)
        const bodyWidth = 100 + chestExpansion;
        const bodyHeight = 120;

        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(centerX - bodyWidth / 2, centerY - 50, bodyWidth, bodyHeight);

        // Draw lungs (visual representation)
        ctx.fillStyle = breathingIn ? '#ef4444' : '#93c5fd';
        const lungSize = 30 + chestExpansion / 3;

        // Left lung
        ctx.beginPath();
        ctx.ellipse(centerX - 30, centerY, lungSize, lungSize * 1.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Right lung
        ctx.beginPath();
        ctx.ellipse(centerX + 30, centerY, lungSize, lungSize * 1.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw legs
        ctx.fillStyle = '#1e40af';
        ctx.fillRect(centerX - 40, centerY + 70, 30, 80);
        ctx.fillRect(centerX + 10, centerY + 70, 30, 80);

        // Draw arms
        ctx.fillRect(centerX - bodyWidth / 2 - 25, centerY - 30, 25, 70);
        ctx.fillRect(centerX + bodyWidth / 2, centerY - 30, 25, 70);

        // Draw breath indicator
        if (breathingIn) {
            ctx.fillStyle = '#ef4444';
            ctx.font = 'bold 24px Arial';
            ctx.fillText('INHALE ⬇️', 550, 100);

            // Draw air coming in
            ctx.strokeStyle = '#3b82f6';
            ctx.lineWidth = 3;
            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.moveTo(centerX - 5 + i * 10, centerY - 150);
                ctx.lineTo(centerX - 5 + i * 10, centerY - 100);
                ctx.stroke();
            }
        } else {
            ctx.fillStyle = '#0284c7';
            ctx.font = 'bold 24px Arial';
            ctx.fillText('EXHALE ⬆️', 550, 100);

            // Draw air going out
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 3;
            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.moveTo(centerX - 5 + i * 10, centerY - 100);
                ctx.lineTo(centerX - 5 + i * 10, centerY - 150);
                ctx.stroke();
            }
        }

        // Draw activity indicator
        ctx.fillStyle = '#0284c7';
        ctx.font = 'bold 20px Arial';
        const activityIcons = {
            'resting': '😴 Resting',
            'walking': '🚶 Walking',
            'jogging': '🏃 Jogging',
            'running': '💨 Running Fast'
        };
        ctx.fillText(activityIcons[currentActivity], 50, 50);

        // Draw breath count
        ctx.fillStyle = '#16a34a';
        ctx.font = 'bold 18px Arial';
        ctx.fillText(`Breaths: ${breathCount}`, 50, 350);
    }

    function animate() {
        if (!isAnimating) return;

        const data = activityData[currentActivity];

        if (breathingIn) {
            chestSize += data.speed * 100;
            if (chestSize >= 50) {
                breathingIn = false;
            }
        } else {
            chestSize -= data.speed * 100;
            if (chestSize <= 0) {
                breathingIn = true;
                breathCount++;
            }
        }

        drawPerson(chestSize);
        animationId = requestAnimationFrame(animate);
    }

    window.selectActivity = function(activity) {
        currentActivity = activity;

        // Update button states
        document.querySelectorAll('.activity-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');

        // Update stats
        const data = activityData[activity];
        document.getElementById('breath-rate').textContent = data.breathRate;
        document.getElementById('heart-rate').textContent = data.heartRate;
        document.getElementById('oxygen-level').textContent = data.oxygenLevel;

        // Reset animation
        if (isAnimating) {
            stopBreathing();
            setTimeout(() => startBreathing(), 300);
        } else {
            drawPerson(0);
        }
    };

    window.startBreathing = function() {
        isAnimating = true;
        breathCount = 0;
        animate();
        document.getElementById('start-btn').disabled = true;
        document.getElementById('stop-btn').disabled = false;
    };

    window.stopBreathing = function() {
        isAnimating = false;
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        document.getElementById('start-btn').disabled = false;
        document.getElementById('stop-btn').disabled = true;
    };

    // Initialize
    drawPerson(0);
    document.getElementById('stop-btn').disabled = true;

})();
