/**
 * Water System Interactive Demo
 * Learn how ancient engineers lifted water using bullocks and wheels
 */

function initWaterSystem() {
    const container = document.getElementById('water-system-container');
    if (!container) return;

    container.innerHTML = `
        <h3>💧 Ancient Water Lifting System</h3>
        <p>See how engineers lifted water from the bottom of the hill to the Sultan's palace at the top—without electricity!</p>
        <canvas id="water-canvas" width="800" height="600"></canvas>
        <div style="margin-top: 1rem; display: flex; gap: 1rem; flex-wrap: wrap;">
            <button id="start-system" style="padding: 0.75rem 2rem; background: #0ea5e9; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600;">Start Water System</button>
            <button id="stop-system" style="padding: 0.75rem 2rem; background: #64748b; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600;" disabled>Stop</button>
            <div style="padding: 0.75rem 1rem; background: #e0f2fe; border-radius: 0.5rem;">
                <strong>Water at Palace:</strong> <span id="water-level" style="color: #0369a1; font-size: 1.2rem;">0%</span>
            </div>
        </div>
        <div style="margin-top: 1rem; padding: 1rem; background: #fef3c7; border-radius: 0.5rem;">
            <strong>How it works:</strong>
            <ol style="margin: 0.5rem 0 0 1.5rem; line-height: 1.6;">
                <li>Bullocks walk in circles at the bottom, turning a large wheel (Persian wheel)</li>
                <li>The wheel is connected to a system of smaller wheels and pulleys</li>
                <li>Water is lifted in stages through clay pipes embedded in the walls</li>
                <li>Each stage lifts water a bit higher, like climbing stairs</li>
                <li>Finally, water reaches the storage tank at the palace!</li>
            </ol>
        </div>
    `;

    const canvas = document.getElementById('water-canvas');
    const ctx = canvas.getContext('2d');

    let systemRunning = false;
    let animationId = null;
    let waterLevel = 0; // 0 to 100
    let wheelRotation = 0;
    let bullockPosition = 0;
    let waterParticles = [];

    // Water particle class
    class WaterDrop {
        constructor(stage) {
            this.stage = stage; // 0 (bottom) to 4 (top)
            this.x = 150;
            this.y = 550 - (stage * 120);
            this.targetY = this.y - 120;
            this.speed = 0.5 + Math.random() * 0.5;
            this.active = true;
            this.radius = 3 + Math.random() * 2;
        }

        update() {
            if (this.active) {
                this.y -= this.speed;

                // If reached target, move to next stage or finish
                if (this.y <= this.targetY) {
                    if (this.stage < 4) {
                        this.stage++;
                        this.targetY -= 120;
                    } else {
                        // Reached the top!
                        this.active = false;
                        waterLevel = Math.min(100, waterLevel + 0.5);
                        updateWaterLevel();
                    }
                }
            }
        }

        draw() {
            if (this.active) {
                ctx.fillStyle = '#0ea5e9';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fill();

                // Add shine effect
                ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
                ctx.beginPath();
                ctx.arc(this.x - 1, this.y - 1, this.radius / 2, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function drawSystem() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw sky
        const skyGradient = ctx.createLinearGradient(0, 0, 0, 300);
        skyGradient.addColorStop(0, '#bae6fd');
        skyGradient.addColorStop(1, '#fef3c7');
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, canvas.width, 600);

        // Draw hill/slope
        ctx.fillStyle = '#92400e';
        ctx.beginPath();
        ctx.moveTo(0, 600);
        ctx.lineTo(0, 550);
        ctx.lineTo(700, 150);
        ctx.lineTo(800, 150);
        ctx.lineTo(800, 600);
        ctx.closePath();
        ctx.fill();

        // Draw water source at bottom
        ctx.fillStyle = '#0369a1';
        ctx.fillRect(20, 520, 100, 60);
        ctx.fillStyle = '#0ea5e9';
        ctx.fillRect(20, 520, 100, 40);

        // Water source label
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 12px Arial';
        ctx.fillText('Water Source', 25, 510);

        // Draw clay pipes going up the hill (5 stages)
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';

        for (let i = 0; i < 5; i++) {
            const startY = 550 - (i * 120);
            const endY = startY - 120;
            const startX = 150;

            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(startX, endY);
            ctx.stroke();

            // Draw wheel at each stage
            drawWheel(startX, startY - 60, 25, wheelRotation + (i * 0.2));

            // Stage label
            ctx.fillStyle = '#422006';
            ctx.font = '10px Arial';
            ctx.fillText(`Stage ${i + 1}`, startX + 35, startY - 55);
        }

        // Draw Sultan's Palace at top
        drawPalace();

        // Draw water tank at palace
        const tankWaterHeight = (waterLevel / 100) * 60;
        ctx.fillStyle = '#92400e';
        ctx.fillRect(650, 100, 120, 80);
        ctx.fillStyle = '#0ea5e9';
        ctx.fillRect(655, 180 - tankWaterHeight, 110, tankWaterHeight);

        // Tank label
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 12px Arial';
        ctx.fillText('Palace Tank', 660, 95);

        // Draw bullock and wheel at bottom
        if (systemRunning) {
            drawBullockWheel();
        }

        // Draw water particles
        waterParticles.forEach(particle => particle.draw());

        // Draw info labels
        drawLabels();
    }

    function drawPalace() {
        // Palace building
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(650, 120, 120, 60);

        // Palace roof
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.moveTo(640, 120);
        ctx.lineTo(710, 90);
        ctx.lineTo(780, 120);
        ctx.closePath();
        ctx.fill();

        // Windows
        ctx.fillStyle = '#78350f';
        ctx.fillRect(665, 140, 15, 20);
        ctx.fillRect(700, 140, 15, 20);
        ctx.fillRect(735, 140, 15, 20);

        // Door
        ctx.fillRect(690, 155, 20, 25);

        // Palace label
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 14px Arial';
        ctx.fillText("Sultan's Palace", 660, 210);
    }

    function drawBullockWheel() {
        const centerX = 60;
        const centerY = 540;

        // Draw circular path
        ctx.strokeStyle = '#a16207';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(centerX, centerY, 40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Calculate bullock position on circular path
        const angle = bullockPosition;
        const bullockX = centerX + Math.cos(angle) * 40;
        const bullockY = centerY + Math.sin(angle) * 40;

        // Draw bullock (simplified)
        ctx.fillStyle = '#78350f';
        ctx.fillRect(bullockX - 8, bullockY - 6, 16, 12);

        // Bullock head
        ctx.fillStyle = '#92400e';
        ctx.fillRect(bullockX + 6, bullockY - 4, 6, 8);

        // Draw Persian wheel
        drawWheel(centerX, centerY, 30, wheelRotation);

        // Rope connecting to water system
        ctx.strokeStyle = '#44403c';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX + 30, centerY);
        ctx.lineTo(150, 550);
        ctx.stroke();
    }

    function drawWheel(x, y, radius, rotation) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);

        // Wheel outer circle
        ctx.strokeStyle = '#422006';
        ctx.fillStyle = '#92400e';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Spokes
        ctx.strokeStyle = '#422006';
        ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 / 8) * i;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
            ctx.stroke();
        }

        // Center hub
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    function drawLabels() {
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('💧 Ancient Water Lifting System', canvas.width / 2 - 120, 25);

        if (systemRunning) {
            ctx.fillStyle = '#15803d';
            ctx.font = '12px Arial';
            ctx.fillText('⚙️ System Running - Watch water climb the hill!', 10, canvas.height - 10);
        }
    }

    function animate() {
        if (!systemRunning) return;

        // Rotate wheels
        wheelRotation += 0.03;
        bullockPosition += 0.02;

        // Spawn water particles periodically
        if (Math.random() < 0.1) {
            waterParticles.push(new WaterDrop(0));
        }

        // Update water particles
        waterParticles.forEach(particle => particle.update());

        // Remove inactive particles
        waterParticles = waterParticles.filter(p => p.active);

        drawSystem();

        animationId = requestAnimationFrame(animate);
    }

    function startSystem() {
        systemRunning = true;
        document.getElementById('start-system').disabled = true;
        document.getElementById('stop-system').disabled = false;
        animate();
    }

    function stopSystem() {
        systemRunning = false;
        document.getElementById('start-system').disabled = false;
        document.getElementById('stop-system').disabled = true;
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        drawSystem();
    }

    function updateWaterLevel() {
        document.getElementById('water-level').textContent = `${Math.floor(waterLevel)}%`;

        if (waterLevel >= 100) {
            setTimeout(() => {
                alert('🎉 Success! The palace water tank is full! This ingenious system worked for hundreds of years, lifting water without any electricity—just animal power, wheels, and brilliant engineering!');
                resetSystem();
            }, 500);
        }
    }

    function resetSystem() {
        stopSystem();
        waterLevel = 0;
        wheelRotation = 0;
        bullockPosition = 0;
        waterParticles = [];
        updateWaterLevel();
        drawSystem();
    }

    // Event listeners
    document.getElementById('start-system').addEventListener('click', startSystem);
    document.getElementById('stop-system').addEventListener('click', stopSystem);

    // Initial draw
    drawSystem();

    console.log('💧 Water System initialized');
}

// Make function globally available
window.initWaterSystem = initWaterSystem;

console.log('📜 Water System demo script loaded');
