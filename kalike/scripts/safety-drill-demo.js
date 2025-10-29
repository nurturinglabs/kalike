/**
 * Earthquake Safety Drill Demo
 * Practice Drop, Cover, and Hold On
 */

(function() {
    const container = document.getElementById('safety-drill');
    if (!container) return;

    container.innerHTML = `
        <div class="drill-interface">
            <div class="drill-header">
                <h4>🛡️ Earthquake Safety Drill</h4>
                <p>Practice the life-saving "Drop, Cover, and Hold On" technique!</p>
            </div>

            <div class="scenario-selector">
                <label>Choose Location:</label>
                <select id="location" onchange="resetDrill()">
                    <option value="classroom">🏫 In a Classroom</option>
                    <option value="home">🏠 At Home</option>
                    <option value="outdoors">🌳 Outdoors</option>
                    <option value="vehicle">🚗 In a Vehicle</option>
                </select>
            </div>

            <div class="drill-canvas-container">
                <canvas id="safety-canvas" width="700" height="450"></canvas>
                <div id="drill-instruction" class="drill-instruction">Click "Start Drill" to begin!</div>
            </div>

            <div class="drill-controls">
                <button onclick="startDrill()" id="drill-start-btn" class="drill-btn primary">▶️ Start Drill</button>
                <button onclick="resetDrill()" class="drill-btn">🔄 Reset</button>
            </div>

            <div class="safety-steps">
                <h5>📋 Safety Steps:</h5>
                <div class="steps-grid" id="steps-grid">
                    <div class="step-card" id="step-1">
                        <div class="step-number">1</div>
                        <h6>DROP</h6>
                        <p>Drop to the ground</p>
                    </div>
                    <div class="step-card" id="step-2">
                        <div class="step-number">2</div>
                        <h6>COVER</h6>
                        <p>Take cover under desk/table</p>
                    </div>
                    <div class="step-card" id="step-3">
                        <div class="step-number">3</div>
                        <h6>HOLD ON</h6>
                        <p>Hold on until shaking stops</p>
                    </div>
                </div>
            </div>

            <div id="feedback-panel" class="feedback-panel"></div>
        </div>

        <style>
            .drill-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .drill-header {
                background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .drill-header h4 {
                color: #dc2626;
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

            .drill-canvas-container {
                background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                position: relative;
            }

            #safety-canvas {
                display: block;
                margin: 0 auto;
                background: white;
                border-radius: 8px;
                max-width: 100%;
                height: auto;
            }

            .drill-instruction {
                text-align: center;
                font-size: 1.5rem;
                font-weight: bold;
                margin-top: 1rem;
                color: #dc2626;
                min-height: 40px;
            }

            .drill-controls {
                text-align: center;
                margin-bottom: 1.5rem;
            }

            .drill-btn {
                padding: 0.75rem 2rem;
                border: 2px solid #dc2626;
                border-radius: 8px;
                font-weight: 600;
                font-size: 1rem;
                cursor: pointer;
                margin: 0.5rem;
                transition: all 0.3s ease;
                background: white;
                color: #dc2626;
            }

            .drill-btn.primary {
                background: #dc2626;
                color: white;
            }

            .drill-btn:hover {
                transform: scale(1.05);
            }

            .drill-btn:disabled {
                background: #9ca3af;
                color: white;
                border-color: #9ca3af;
                cursor: not-allowed;
            }

            .safety-steps {
                background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .safety-steps h5 {
                color: #16a34a;
                margin-bottom: 1rem;
            }

            .steps-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                gap: 1rem;
            }

            .step-card {
                background: white;
                padding: 1rem;
                border-radius: 8px;
                text-align: center;
                border: 3px solid transparent;
                transition: all 0.3s ease;
            }

            .step-card.active {
                border-color: #16a34a;
                transform: scale(1.05);
                box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);
            }

            .step-card.completed {
                border-color: #16a34a;
                background: #dcfce7;
            }

            .step-number {
                background: #16a34a;
                color: white;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
                font-size: 1.2rem;
                margin: 0 auto 0.5rem;
            }

            .step-card h6 {
                color: #16a34a;
                margin-bottom: 0.25rem;
            }

            .feedback-panel {
                background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                padding: 1.5rem;
                border-radius: 8px;
                min-height: 60px;
                text-align: center;
                font-weight: 600;
                color: #d97706;
            }

            .feedback-panel.success {
                background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
                color: #16a34a;
            }

            .feedback-panel.danger {
                background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
                color: #dc2626;
            }
        </style>
    `;

    const canvas = document.getElementById('safety-canvas');
    const ctx = canvas.getContext('2d');
    let currentStep = 0;
    let drillActive = false;
    let animationFrame = null;
    let personY = 150;
    let personAction = 'standing';

    function drawScene(location, action) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (location === 'classroom') {
            drawClassroom(action);
        } else if (location === 'home') {
            drawHome(action);
        } else if (location === 'outdoors') {
            drawOutdoors(action);
        } else if (location === 'vehicle') {
            drawVehicle(action);
        }
    }

    function drawClassroom(action) {
        // Floor
        ctx.fillStyle = '#e5e7eb';
        ctx.fillRect(0, 350, canvas.width, canvas.height - 350);

        // Desk
        ctx.fillStyle = '#78350f';
        ctx.fillRect(250, 280, 200, 15);
        ctx.fillRect(260, 295, 15, 70);
        ctx.fillRect(425, 295, 15, 70);

        // Person
        if (action === 'standing') {
            drawPerson(350, 200, 'standing');
        } else if (action === 'dropping') {
            drawPerson(350, 250, 'crouching');
        } else if (action === 'covered') {
            drawPerson(350, 310, 'under-desk');
        } else if (action === 'holding') {
            drawPerson(350, 310, 'holding-desk');
        }

        // Blackboard
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(50, 100, 200, 120);
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 5;
        ctx.strokeRect(50, 100, 200, 120);
    }

    function drawHome(action) {
        // Floor
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(0, 350, canvas.width, canvas.height - 350);

        // Table
        ctx.fillStyle = '#92400e';
        ctx.fillRect(230, 280, 240, 15);
        ctx.fillRect(240, 295, 15, 70);
        ctx.fillRect(445, 295, 15, 70);

        // Person
        if (action === 'standing') {
            drawPerson(350, 200, 'standing');
        } else if (action === 'dropping') {
            drawPerson(350, 250, 'crouching');
        } else if (action === 'covered') {
            drawPerson(350, 310, 'under-table');
        } else if (action === 'holding') {
            drawPerson(350, 310, 'holding-table');
        }

        // Window
        ctx.fillStyle = '#93c5fd';
        ctx.fillRect(100, 120, 100, 120);
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 3;
        ctx.strokeRect(100, 120, 100, 120);
        ctx.beginPath();
        ctx.moveTo(150, 120);
        ctx.lineTo(150, 240);
        ctx.moveTo(100, 180);
        ctx.lineTo(200, 180);
        ctx.stroke();
    }

    function drawOutdoors(action) {
        // Sky
        ctx.fillStyle = '#93c5fd';
        ctx.fillRect(0, 0, canvas.width, 350);

        // Ground
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(0, 350, canvas.width, canvas.height - 350);

        // Tree
        ctx.fillStyle = '#78350f';
        ctx.fillRect(150, 250, 30, 100);
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.arc(165, 230, 50, 0, Math.PI * 2);
        ctx.fill();

        // Building (far away)
        ctx.fillStyle = '#9ca3af';
        ctx.fillRect(500, 200, 100, 150);

        // Person
        if (action === 'standing') {
            drawPerson(350, 280, 'standing');
        } else if (action === 'dropping') {
            drawPerson(350, 320, 'crouching');
        } else if (action === 'covered') {
            drawPerson(350, 330, 'protected');
        } else if (action === 'holding') {
            drawPerson(350, 330, 'protected');
        }
    }

    function drawVehicle(action) {
        // Road
        ctx.fillStyle = '#404040';
        ctx.fillRect(0, 300, canvas.width, 150);

        // Road lines
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 4;
        ctx.setLineDash([20, 15]);
        ctx.beginPath();
        ctx.moveTo(0, 375);
        ctx.lineTo(canvas.width, 375);
        ctx.stroke();
        ctx.setLineDash([]);

        // Car
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(250, 310, 200, 60);
        ctx.fillRect(280, 280, 140, 30);

        // Wheels
        ctx.fillStyle = '#1f2937';
        ctx.beginPath();
        ctx.arc(290, 370, 20, 0, Math.PI * 2);
        ctx.arc(410, 370, 20, 0, Math.PI * 2);
        ctx.fill();

        // Person inside
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(330, 295, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(320, 310, 20, 30);

        if (action !== 'standing') {
            // Stopped indicator
            ctx.fillStyle = '#dc2626';
            ctx.font = 'bold 20px Arial';
            ctx.fillText('STOPPED', 300, 250);
        }
    }

    function drawPerson(x, y, pose) {
        if (pose === 'standing') {
            // Head
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(x, y, 20, 0, Math.PI * 2);
            ctx.fill();
            // Body
            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(x - 15, y + 20, 30, 50);
            // Legs
            ctx.fillRect(x - 15, y + 70, 12, 40);
            ctx.fillRect(x + 3, y + 70, 12, 40);
        } else if (pose === 'crouching') {
            // Head
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(x, y, 20, 0, Math.PI * 2);
            ctx.fill();
            // Body (bent)
            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(x - 15, y + 20, 30, 40);
            // Legs (bent)
            ctx.fillRect(x - 20, y + 50, 15, 20);
            ctx.fillRect(x + 5, y + 50, 15, 20);
        } else if (pose === 'under-desk' || pose === 'under-table') {
            // Head (lower)
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(x, y + 10, 15, 0, Math.PI * 2);
            ctx.fill();
            // Body (crouched)
            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(x - 12, y + 25, 24, 30);
        } else if (pose === 'holding-desk' || pose === 'holding-table') {
            // Head
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(x, y + 10, 15, 0, Math.PI * 2);
            ctx.fill();
            // Body
            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(x - 12, y + 25, 24, 30);
            // Arms (holding)
            ctx.strokeStyle = '#3b82f6';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(x - 12, y + 30);
            ctx.lineTo(x - 30, y + 20);
            ctx.moveTo(x + 12, y + 30);
            ctx.lineTo(x + 30, y + 20);
            ctx.stroke();
        } else if (pose === 'protected') {
            // Head
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(x, y, 15, 0, Math.PI * 2);
            ctx.fill();
            // Body (crouched on ground)
            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(x - 12, y + 15, 24, 25);
            // Arms protecting head
            ctx.strokeStyle = '#3b82f6';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(x, y - 5, 25, 0, Math.PI);
            ctx.stroke();
        }
    }

    window.startDrill = function() {
        if (drillActive) return;

        drillActive = true;
        currentStep = 0;
        document.getElementById('drill-start-btn').disabled = true;

        const location = document.getElementById('location').value;
        performDrill(location);
    };

    function performDrill(location) {
        const steps = getStepsForLocation(location);
        const totalSteps = steps.length;

        function nextStep() {
            if (currentStep >= totalSteps) {
                completeDrill();
                return;
            }

            const step = steps[currentStep];

            // Update UI
            document.getElementById('drill-instruction').textContent = step.instruction;

            // Highlight current step card
            for (let i = 1; i <= 3; i++) {
                const card = document.getElementById(`step-${i}`);
                card.classList.remove('active', 'completed');
                if (i < currentStep + 1) {
                    card.classList.add('completed');
                } else if (i === currentStep + 1) {
                    card.classList.add('active');
                }
            }

            // Animate
            drawScene(location, step.action);

            currentStep++;
            setTimeout(nextStep, 2500);
        }

        nextStep();
    }

    function getStepsForLocation(location) {
        if (location === 'vehicle') {
            return [
                { action: 'standing', instruction: '🚗 You are in a moving vehicle...' },
                { action: 'dropping', instruction: '🛑 STOP the vehicle safely!' },
                { action: 'covered', instruction: '🔐 Stay inside with seatbelt on!' },
                { action: 'holding', instruction: '⏳ Wait until shaking stops!' }
            ];
        } else if (location === 'outdoors') {
            return [
                { action: 'standing', instruction: '🌳 You are outdoors...' },
                { action: 'dropping', instruction: '1️⃣ DROP to the ground!' },
                { action: 'covered', instruction: '🛡️ Move away from buildings and trees!' },
                { action: 'holding', instruction: '⏳ Stay in open space until shaking stops!' }
            ];
        } else {
            return [
                { action: 'standing', instruction: '⚠️ Earthquake alert! What do you do?' },
                { action: 'dropping', instruction: '1️⃣ DROP to the ground immediately!' },
                { action: 'covered', instruction: '2️⃣ COVER under a desk or table!' },
                { action: 'holding', instruction: '3️⃣ HOLD ON until shaking stops!' }
            ];
        }
    }

    function completeDrill() {
        drillActive = false;
        document.getElementById('drill-instruction').textContent = '✅ Drill Complete!';

        const feedback = document.getElementById('feedback-panel');
        feedback.className = 'feedback-panel success';
        feedback.innerHTML = `
            <h5>🎉 Excellent Work!</h5>
            <p>You successfully completed the earthquake safety drill!</p>
            <p>Remember: <strong>DROP, COVER, and HOLD ON</strong> can save your life!</p>
        `;

        document.getElementById('drill-start-btn').disabled = false;
    }

    window.resetDrill = function() {
        drillActive = false;
        currentStep = 0;
        const location = document.getElementById('location').value;

        drawScene(location, 'standing');
        document.getElementById('drill-instruction').textContent = 'Click "Start Drill" to begin!';
        document.getElementById('feedback-panel').innerHTML = '';
        document.getElementById('feedback-panel').className = 'feedback-panel';

        for (let i = 1; i <= 3; i++) {
            const card = document.getElementById(`step-${i}`);
            card.classList.remove('active', 'completed');
        }

        document.getElementById('drill-start-btn').disabled = false;
    };

    // Initial draw
    resetDrill();

})();
