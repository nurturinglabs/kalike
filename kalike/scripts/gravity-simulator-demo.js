/**
 * Gravity Simulator Interactive Demo
 * Compare how objects fall on Earth vs in Space
 */

function initGravitySimulator() {
    const container = document.getElementById('gravity-simulator-container');
    if (!container) return;

    container.innerHTML = `
        <h3>⬇️ Gravity Simulator</h3>
        <p>Drop different objects and see how gravity affects them on Earth vs in Space!</p>

        <div style="display: flex; gap: 1rem; margin: 1.5rem 0; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 200px;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Select Location:</label>
                <select id="gravity-location" style="width: 100%; padding: 0.5rem; border: 2px solid #1e3a8a; border-radius: 0.5rem; font-size: 1rem;">
                    <option value="earth">🌍 Earth (Strong Gravity)</option>
                    <option value="space">🚀 Space (Zero Gravity)</option>
                </select>
            </div>
            <div style="flex: 1; min-width: 200px;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Select Object:</label>
                <select id="gravity-object" style="width: 100%; padding: 0.5rem; border: 2px solid #1e3a8a; border-radius: 0.5rem; font-size: 1rem;">
                    <option value="ball">⚽ Ball</option>
                    <option value="feather">🪶 Feather</option>
                    <option value="apple">🍎 Apple</option>
                    <option value="book">📚 Book</option>
                    <option value="hair">💇 Hair</option>
                </select>
            </div>
        </div>

        <div style="text-align: center; margin: 1rem 0;">
            <button id="drop-btn" style="padding: 0.75rem 2rem; background: #1e3a8a; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600;">
                Drop Object 👇
            </button>
            <button id="reset-gravity" style="padding: 0.75rem 2rem; background: #64748b; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600; margin-left: 0.5rem;">
                Reset
            </button>
        </div>

        <canvas id="gravity-canvas" width="700" height="500" style="border: 2px solid #cbd5e1; border-radius: 0.5rem; display: block; margin: 1rem auto; background: linear-gradient(to bottom, #dbeafe 0%, #e0e7ff 100%);"></canvas>

        <div id="gravity-info" style="padding: 1rem; background: #dbeafe; border-radius: 0.5rem; border-left: 4px solid #1e40af; margin-top: 1rem;">
            <strong>ℹ️ How it works:</strong>
            <p style="margin: 0.5rem 0 0 0;">On Earth, gravity pulls everything down at the same rate. In space, there's no gravity, so objects just float!</p>
        </div>
    `;

    const canvas = document.getElementById('gravity-canvas');
    const ctx = canvas.getContext('2d');

    let animationId = null;
    let droppingObject = null;

    const objects = {
        ball: { emoji: '⚽', size: 30, mass: 1 },
        feather: { emoji: '🪶', size: 25, mass: 0.1 },
        apple: { emoji: '🍎', size: 28, mass: 0.8 },
        book: { emoji: '📚', size: 35, mass: 1.2 },
        hair: { emoji: '💇', size: 30, mass: 0.05 }
    };

    function drawScene(isSpace, objectType, yPosition) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw background
        if (isSpace) {
            // Space background
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Stars
            ctx.fillStyle = 'white';
            for (let i = 0; i < 50; i++) {
                const x = Math.random() * canvas.width;
                const y = Math.random() * canvas.height;
                ctx.beginPath();
                ctx.arc(x, y, 1, 0, Math.PI * 2);
                ctx.fill();
            }

            // Label
            ctx.fillStyle = 'white';
            ctx.font = 'bold 20px Arial';
            ctx.fillText('🚀 SPACE - Zero Gravity', 20, 40);
        } else {
            // Earth background
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            gradient.addColorStop(0, '#bae6fd');
            gradient.addColorStop(1, '#e0e7ff');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Ground
            ctx.fillStyle = '#86efac';
            ctx.fillRect(0, canvas.height - 50, canvas.width, 50);

            // Label
            ctx.fillStyle = '#1e3a8a';
            ctx.font = 'bold 20px Arial';
            ctx.fillText('🌍 EARTH - Strong Gravity', 20, 40);

            // Gravity arrow
            ctx.strokeStyle = '#dc2626';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(canvas.width - 50, 100);
            ctx.lineTo(canvas.width - 50, 200);
            ctx.stroke();

            // Arrowhead
            ctx.beginPath();
            ctx.moveTo(canvas.width - 50, 200);
            ctx.lineTo(canvas.width - 60, 185);
            ctx.lineTo(canvas.width - 40, 185);
            ctx.closePath();
            ctx.fillStyle = '#dc2626';
            ctx.fill();

            ctx.fillStyle = '#dc2626';
            ctx.font = '14px Arial';
            ctx.fillText('Gravity', canvas.width - 80, 160);
        }

        // Draw object if it exists
        if (droppingObject) {
            const obj = objects[objectType];
            ctx.font = `${obj.size}px Arial`;
            ctx.fillText(obj.emoji, droppingObject.x - obj.size/2, droppingObject.y);
        }
    }

    function dropObject() {
        const location = document.getElementById('gravity-location').value;
        const objectType = document.getElementById('gravity-object').value;
        const isSpace = location === 'space';

        // Initialize dropping object
        droppingObject = {
            x: canvas.width / 2,
            y: 100,
            velocityY: 0,
            type: objectType
        };

        // Cancel any existing animation
        if (animationId) {
            cancelAnimationFrame(animationId);
        }

        function animate() {
            if (isSpace) {
                // In space - very slow drift (to show weightlessness)
                droppingObject.velocityY += 0.01; // Tiny drift
                droppingObject.y += droppingObject.velocityY;

                // Add slight floating motion
                droppingObject.x += Math.sin(droppingObject.y * 0.02) * 0.5;

            } else {
                // On Earth - gravity acceleration
                droppingObject.velocityY += 0.5; // Gravity acceleration
                droppingObject.y += droppingObject.velocityY;

                // Check if hit ground
                if (droppingObject.y >= canvas.height - 80) {
                    droppingObject.y = canvas.height - 80;
                    droppingObject.velocityY = 0;
                    updateInfo(`The ${objectType} landed on the ground! Gravity pulled it down.`);
                    return;
                }
            }

            drawScene(isSpace, objectType, droppingObject.y);

            // Continue animation if object still on screen
            if (droppingObject.y < canvas.height + 50) {
                animationId = requestAnimationFrame(animate);
            } else {
                if (isSpace) {
                    updateInfo(`The ${objectType} drifted away! In space, there's no gravity to pull it down.`);
                }
            }
        }

        if (isSpace) {
            updateInfo(`Watch the ${objectType} float in space! Notice how it barely moves without gravity.`);
        } else {
            updateInfo(`Watch the ${objectType} fall! Earth's gravity pulls it down at increasing speed.`);
        }

        animate();
    }

    function resetSimulation() {
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
        droppingObject = null;
        const location = document.getElementById('gravity-location').value;
        drawScene(location === 'space', 'ball', 0);
        updateInfo('On Earth, gravity pulls everything down at the same rate. In space, there\'s no gravity, so objects just float!');
    }

    function updateInfo(message) {
        const infoDiv = document.getElementById('gravity-info');
        infoDiv.innerHTML = `<strong>ℹ️ Observation:</strong><p style="margin: 0.5rem 0 0 0;">${message}</p>`;
    }

    // Event listeners
    document.getElementById('drop-btn').addEventListener('click', dropObject);
    document.getElementById('reset-gravity').addEventListener('click', resetSimulation);

    document.getElementById('gravity-location').addEventListener('change', () => {
        resetSimulation();
    });

    // Initial draw
    drawScene(false, 'ball', 0);

    console.log('⬇️ Gravity Simulator initialized');
}

// Make function globally available
window.initGravitySimulator = initGravitySimulator;

console.log('📜 Gravity Simulator demo script loaded');
