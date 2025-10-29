/**
 * Earthquake-Safe Building Design Demo
 * Learn how to design earthquake-resistant buildings
 */

(function() {
    const container = document.getElementById('building-design');
    if (!container) return;

    container.innerHTML = `
        <div class="design-interface">
            <div class="design-header">
                <h4>🏗️ Build Earthquake-Safe Houses</h4>
                <p>Design a building that can withstand earthquakes!</p>
            </div>

            <div class="feature-selector-panel">
                <h5>Select Building Features:</h5>
                <div class="features-grid">
                    <div class="feature-card">
                        <h6>Foundation</h6>
                        <select id="foundation">
                            <option value="shallow">Shallow (Weak)</option>
                            <option value="deep">Deep & Strong</option>
                        </select>
                    </div>
                    <div class="feature-card">
                        <h6>Wall Material</h6>
                        <select id="walls">
                            <option value="plain-brick">Plain Brick</option>
                            <option value="reinforced">Steel Reinforced</option>
                        </select>
                    </div>
                    <div class="feature-card">
                        <h6>Roof Type</h6>
                        <select id="roof">
                            <option value="heavy">Heavy Concrete</option>
                            <option value="lightweight">Lightweight</option>
                        </select>
                    </div>
                    <div class="feature-card">
                        <h6>Joints</h6>
                        <select id="joints">
                            <option value="rigid">Rigid (Fixed)</option>
                            <option value="flexible">Flexible</option>
                        </select>
                    </div>
                    <div class="feature-card">
                        <h6>Building Spacing</h6>
                        <select id="spacing">
                            <option value="close">Close Together</option>
                            <option value="adequate">Adequate Space</option>
                        </select>
                    </div>
                    <div class="feature-card">
                        <h6>Cross Bracing</h6>
                        <select id="bracing">
                            <option value="none">None</option>
                            <option value="yes">Yes</option>
                        </select>
                    </div>
                </div>
                <button onclick="updateDesign()" class="update-btn">🔨 Update Design</button>
            </div>

            <div class="design-canvas-panel">
                <canvas id="design-canvas" width="700" height="400"></canvas>
            </div>

            <div class="test-panel">
                <h5>🧪 Test Your Design</h5>
                <div class="test-controls">
                    <label>Earthquake Intensity:</label>
                    <input type="range" id="test-intensity" min="1" max="10" value="5" oninput="updateTestIntensity()">
                    <span id="test-intensity-value">5</span> / 10
                </div>
                <button onclick="testBuilding()" id="test-btn" class="test-btn">⚡ Test Building</button>
                <div id="test-result" class="test-result"></div>
            </div>

            <div class="score-panel">
                <h5>📊 Safety Score</h5>
                <div class="score-display">
                    <div class="score-circle" id="safety-score">0</div>
                    <div class="score-label">/ 100</div>
                </div>
                <div id="recommendations" class="recommendations"></div>
            </div>
        </div>

        <style>
            .design-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .design-header {
                background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                text-align: center;
            }

            .design-header h4 {
                color: #dc2626;
                margin-bottom: 0.5rem;
            }

            .feature-selector-panel {
                background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .feature-selector-panel h5 {
                color: #2563eb;
                margin-bottom: 1rem;
            }

            .features-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 1rem;
                margin-bottom: 1rem;
            }

            .feature-card {
                background: white;
                padding: 1rem;
                border-radius: 8px;
            }

            .feature-card h6 {
                color: #2563eb;
                margin-bottom: 0.5rem;
                font-size: 0.9rem;
            }

            .feature-card select {
                width: 100%;
                padding: 0.5rem;
                border: 2px solid #3b82f6;
                border-radius: 6px;
                font-size: 0.9rem;
            }

            .update-btn, .test-btn {
                padding: 0.75rem 2rem;
                background: #2563eb;
                color: white;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .update-btn:hover, .test-btn:hover {
                background: #1d4ed8;
                transform: scale(1.05);
            }

            .design-canvas-panel {
                background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            #design-canvas {
                display: block;
                margin: 0 auto;
                background: white;
                border-radius: 8px;
                max-width: 100%;
                height: auto;
            }

            .test-panel {
                background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .test-panel h5 {
                color: #16a34a;
                margin-bottom: 1rem;
            }

            .test-controls {
                margin-bottom: 1rem;
            }

            .test-controls label {
                display: block;
                font-weight: 600;
                color: #15803d;
                margin-bottom: 0.5rem;
            }

            .test-controls input[type="range"] {
                width: 100%;
                margin-bottom: 0.5rem;
            }

            .test-result {
                margin-top: 1rem;
                padding: 1rem;
                background: white;
                border-radius: 8px;
                min-height: 60px;
                font-weight: 600;
                text-align: center;
            }

            .score-panel {
                background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                padding: 1.5rem;
                border-radius: 8px;
            }

            .score-panel h5 {
                color: #d97706;
                margin-bottom: 1rem;
                text-align: center;
            }

            .score-display {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 1rem;
                margin-bottom: 1.5rem;
            }

            .score-circle {
                width: 100px;
                height: 100px;
                border-radius: 50%;
                background: white;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 2.5rem;
                font-weight: bold;
                color: #d97706;
                border: 5px solid #f59e0b;
            }

            .score-circle.good {
                color: #16a34a;
                border-color: #16a34a;
            }

            .score-circle.excellent {
                color: #2563eb;
                border-color: #2563eb;
            }

            .score-label {
                font-size: 1.5rem;
                font-weight: bold;
                color: #78350f;
            }

            .recommendations {
                background: white;
                padding: 1rem;
                border-radius: 8px;
            }

            .recommendations ul {
                list-style: none;
                padding: 0;
                margin: 0;
            }

            .recommendations li {
                padding: 0.5rem 0.5rem 0.5rem 2rem;
                position: relative;
                margin: 0.25rem 0;
            }

            .recommendations li::before {
                content: '→';
                position: absolute;
                left: 0.5rem;
                color: #d97706;
                font-weight: bold;
            }
        </style>
    `;

    const canvas = document.getElementById('design-canvas');
    const ctx = canvas.getContext('2d');

    let currentDesign = {
        foundation: 'shallow',
        walls: 'plain-brick',
        roof: 'heavy',
        joints: 'rigid',
        spacing: 'close',
        bracing: 'none'
    };

    function drawBuilding(design, shakeOffset = 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw ground
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(0, 320, canvas.width, 80);
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(0, 320, canvas.width, 10);

        const baseX = 200;
        const baseY = 320 + shakeOffset;

        // Draw foundation
        if (design.foundation === 'deep') {
            ctx.fillStyle = '#44403c';
            ctx.fillRect(baseX - 20, baseY - 40, 240, 40);
            ctx.fillStyle = '#1f2937';
            ctx.fillRect(baseX, baseY - 20, 200, 20);
            // Foundation pillars
            for (let i = 0; i < 3; i++) {
                ctx.fillRect(baseX + 20 + i * 80, baseY, 15, 40);
            }
        } else {
            ctx.fillStyle = '#a8a29e';
            ctx.fillRect(baseX - 10, baseY - 10, 220, 10);
        }

        // Draw walls
        if (design.walls === 'reinforced') {
            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(baseX, baseY - 200, 200, 200);
            // Steel reinforcement
            ctx.strokeStyle = '#1f2937';
            ctx.lineWidth = 4;
            for (let i = 0; i <= 4; i++) {
                ctx.strokeRect(baseX + i * 50, baseY - 200, 0, 200);
            }
            for (let i = 0; i <= 4; i++) {
                ctx.beginPath();
                ctx.moveTo(baseX, baseY - 200 + i * 50);
                ctx.lineTo(baseX + 200, baseY - 200 + i * 50);
                ctx.stroke();
            }
        } else {
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(baseX, baseY - 200, 200, 200);
        }

        // Draw cross bracing
        if (design.bracing === 'yes') {
            ctx.strokeStyle = '#16a34a';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(baseX, baseY - 200);
            ctx.lineTo(baseX + 200, baseY);
            ctx.moveTo(baseX + 200, baseY - 200);
            ctx.lineTo(baseX, baseY);
            ctx.stroke();
        }

        // Draw joints
        if (design.joints === 'flexible') {
            ctx.fillStyle = '#fbbf24';
            const joints = [
                [baseX, baseY - 200], [baseX + 200, baseY - 200],
                [baseX, baseY], [baseX + 200, baseY]
            ];
            joints.forEach(([x, y]) => {
                ctx.beginPath();
                ctx.arc(x, y, 8, 0, Math.PI * 2);
                ctx.fill();
            });
        }

        // Draw roof
        if (design.roof === 'lightweight') {
            ctx.fillStyle = '#059669';
            ctx.fillRect(baseX - 10, baseY - 210, 220, 10);
        } else {
            ctx.fillStyle = '#7c2d12';
            ctx.beginPath();
            ctx.moveTo(baseX - 15, baseY - 200);
            ctx.lineTo(baseX + 100, baseY - 250);
            ctx.lineTo(baseX + 215, baseY - 200);
            ctx.closePath();
            ctx.fill();
        }

        // Draw windows
        ctx.fillStyle = '#93c5fd';
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                ctx.fillRect(baseX + 30 + col * 60, baseY - 180 + row * 60, 30, 40);
            }
        }

        // Draw door
        ctx.fillStyle = '#78350f';
        ctx.fillRect(baseX + 75, baseY - 80, 50, 80);

        // Draw second building if spacing is adequate
        if (design.spacing === 'adequate') {
            const baseX2 = 450;
            ctx.fillStyle = '#9ca3af';
            ctx.fillRect(baseX2, baseY - 150, 150, 150);
            ctx.fillStyle = '#60a5fa';
            ctx.fillRect(baseX2 + 30, baseY - 130, 30, 40);
            ctx.fillRect(baseX2 + 90, baseY - 130, 30, 40);

            // Show spacing
            ctx.strokeStyle = '#16a34a';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.moveTo(baseX + 200, baseY - 100);
            ctx.lineTo(baseX2, baseY - 100);
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.fillStyle = '#16a34a';
            ctx.font = 'bold 14px Arial';
            ctx.fillText('Safe Distance', baseX + 240, baseY - 105);
        }
    }

    function calculateSafetyScore() {
        let score = 0;

        if (currentDesign.foundation === 'deep') score += 20;
        if (currentDesign.walls === 'reinforced') score += 25;
        if (currentDesign.roof === 'lightweight') score += 15;
        if (currentDesign.joints === 'flexible') score += 20;
        if (currentDesign.spacing === 'adequate') score += 10;
        if (currentDesign.bracing === 'yes') score += 10;

        return score;
    }

    function getRecommendations(score) {
        const recommendations = [];

        if (currentDesign.foundation !== 'deep') {
            recommendations.push('Use deep, strong foundations that reach bedrock');
        }
        if (currentDesign.walls !== 'reinforced') {
            recommendations.push('Reinforce walls with steel rods and cement');
        }
        if (currentDesign.roof !== 'lightweight') {
            recommendations.push('Use lightweight roof materials to reduce load');
        }
        if (currentDesign.joints !== 'flexible') {
            recommendations.push('Install flexible joints to absorb earthquake energy');
        }
        if (currentDesign.spacing !== 'adequate') {
            recommendations.push('Maintain adequate spacing between buildings');
        }
        if (currentDesign.bracing !== 'yes') {
            recommendations.push('Add cross-bracing for structural stability');
        }

        if (recommendations.length === 0) {
            recommendations.push('Perfect! All safety features implemented!');
        }

        return recommendations;
    }

    window.updateDesign = function() {
        currentDesign = {
            foundation: document.getElementById('foundation').value,
            walls: document.getElementById('walls').value,
            roof: document.getElementById('roof').value,
            joints: document.getElementById('joints').value,
            spacing: document.getElementById('spacing').value,
            bracing: document.getElementById('bracing').value
        };

        drawBuilding(currentDesign);

        const score = calculateSafetyScore();
        const scoreElement = document.getElementById('safety-score');
        scoreElement.textContent = score;

        if (score >= 90) {
            scoreElement.className = 'score-circle excellent';
        } else if (score >= 60) {
            scoreElement.className = 'score-circle good';
        } else {
            scoreElement.className = 'score-circle';
        }

        const recommendations = getRecommendations(score);
        const recElement = document.getElementById('recommendations');
        recElement.innerHTML = `
            <strong>${score >= 90 ? '✅ Excellent Design!' : score >= 60 ? '⚠️ Good Start, Can Improve:' : '❌ Needs Improvement:'}</strong>
            <ul>${recommendations.map(r => `<li>${r}</li>`).join('')}</ul>
        `;
    };

    window.updateTestIntensity = function() {
        document.getElementById('test-intensity-value').textContent = document.getElementById('test-intensity').value;
    };

    window.testBuilding = function() {
        const intensity = parseInt(document.getElementById('test-intensity').value);
        const score = calculateSafetyScore();

        const btn = document.getElementById('test-btn');
        btn.disabled = true;
        btn.textContent = '⚠️ Testing...';

        let shakeCount = 0;
        const maxShakes = 30;

        function shake() {
            if (shakeCount >= maxShakes) {
                completeTest();
                return;
            }

            const shakeAmount = (Math.random() - 0.5) * (intensity / 10) * 15;
            drawBuilding(currentDesign, shakeAmount);

            shakeCount++;
            requestAnimationFrame(shake);
        }

        function completeTest() {
            drawBuilding(currentDesign, 0);
            btn.disabled = false;
            btn.textContent = '⚡ Test Building';

            const resultElement = document.getElementById('test-result');
            let result = '';

            const requiredScore = intensity * 8;

            if (score >= requiredScore) {
                result = `<span style="color: #16a34a;">✅ SUCCESS! Building survived intensity ${intensity} earthquake!</span><br>Your design is safe for this earthquake level.`;
            } else {
                const deficit = requiredScore - score;
                result = `<span style="color: #dc2626;">❌ FAILED! Building would suffer damage.</span><br>You need ${deficit} more safety points for this intensity.`;
            }

            resultElement.innerHTML = result;
        }

        shake();
    };

    // Initialize
    updateDesign();

})();
