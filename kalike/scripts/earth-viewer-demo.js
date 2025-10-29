/**
 * Earth Viewer Interactive Demo
 * See Earth from space - no visible borders!
 */

function initEarthViewer() {
    const container = document.getElementById('earth-viewer-container');
    if (!container) return;

    container.innerHTML = `
        <h3>🌍 Earth from Space</h3>
        <p>See how beautiful Earth looks from space - notice there are no country borders!</p>

        <div style="text-align: center; margin: 1.5rem 0;">
            <canvas id="earth-canvas" width="600" height="600" style="border: 2px solid #cbd5e1; border-radius: 0.5rem; background: #000;"></canvas>
        </div>

        <div style="text-align: center; margin: 1rem 0;">
            <button id="rotate-earth" style="padding: 0.75rem 2rem; background: #1e3a8a; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600;">🔄 Rotate Earth</button>
            <button id="stop-rotation" style="padding: 0.75rem 2rem; background: #64748b; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600; margin-left: 0.5rem;" disabled>⏸️ Stop</button>
        </div>

        <div style="padding: 1rem; background: #dbeafe; border-radius: 0.5rem; border-left: 4px solid #1e40af; margin-top: 1rem;">
            <strong>🌏 Sunita's Observation:</strong>
            <p style="margin: 0.5rem 0 0 0;">"From space, you can only see land and sea. You cannot see the different countries. Division into countries has been done by us. All the lines on maps are made by us, they are in our minds. Where are the lines, really?"</p>
        </div>
    `;

    const canvas = document.getElementById('earth-canvas');
    const ctx = canvas.getContext('2d');

    let rotation = 0;
    let animationId = null;
    let isRotating = false;

    function drawEarth() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Space background
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Stars
        ctx.fillStyle = 'white';
        for (let i = 0; i < 200; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const size = Math.random() * 2;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const earthRadius = 200;

        // Earth
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(rotation);

        // Ocean (blue base)
        const oceanGradient = ctx.createRadialGradient(0, 0, earthRadius * 0.3, 0, 0, earthRadius);
        oceanGradient.addColorStop(0, '#3b82f6');
        oceanGradient.addColorStop(1, '#1e40af');
        ctx.fillStyle = oceanGradient;
        ctx.beginPath();
        ctx.arc(0, 0, earthRadius, 0, Math.PI * 2);
        ctx.fill();

        // Continents (simplified green shapes)
        ctx.fillStyle = '#86efac';

        // Asia/Europe
        ctx.beginPath();
        ctx.ellipse(50, -50, 80, 60, Math.PI/6, 0, Math.PI * 2);
        ctx.fill();

        // Africa
        ctx.beginPath();
        ctx.ellipse(-20, 40, 50, 70, 0, 0, Math.PI * 2);
        ctx.fill();

        // Americas
        ctx.beginPath();
        ctx.ellipse(-120, -30, 40, 80, -Math.PI/8, 0, Math.PI * 2);
        ctx.fill();

        // Australia
        ctx.beginPath();
        ctx.ellipse(100, 80, 35, 25, 0, 0, Math.PI * 2);
        ctx.fill();

        // White clouds
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        for (let i = 0; i < 8; i++) {
            const angle = (rotation + i * Math.PI / 4) % (Math.PI * 2);
            const distance = earthRadius * 0.6;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            ctx.beginPath();
            ctx.arc(x, y, 20 + Math.random() * 10, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();

        // Label
        ctx.fillStyle = 'white';
        ctx.font = 'bold 18px Arial';
        ctx.fillText('🌍 Earth - No Borders Visible', 20, 30);
    }

    function startRotation() {
        isRotating = true;
        document.getElementById('rotate-earth').disabled = true;
        document.getElementById('stop-rotation').disabled = false;

        function animate() {
            if (!isRotating) return;

            rotation += 0.01;
            drawEarth();

            animationId = requestAnimationFrame(animate);
        }

        animate();
    }

    function stopRotation() {
        isRotating = false;
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        document.getElementById('rotate-earth').disabled = false;
        document.getElementById('stop-rotation').disabled = true;
    }

    // Event listeners
    document.getElementById('rotate-earth').addEventListener('click', startRotation);
    document.getElementById('stop-rotation').addEventListener('click', stopRotation);

    // Initial draw
    drawEarth();

    console.log('🌍 Earth Viewer initialized');
}

// Make function globally available
window.initEarthViewer = initEarthViewer;

console.log('📜 Earth Viewer demo script loaded');
