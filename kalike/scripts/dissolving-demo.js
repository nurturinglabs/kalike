/**
 * Dissolving Explorer Demo
 * Test what dissolves in water and what doesn't
 */

let dissolvingCanvas = null;
let dissolvingCtx = null;
let dissolvingAnimationFrame = null;
let selectedSubstance = null;
let particles = [];
let dissolveTime = 0;
let stirring = false;

const substances = [
    { id: 'salt', name: 'Salt', emoji: '🧂', dissolves: true, color: '#ffffff', particleSize: 3 },
    { id: 'sugar', name: 'Sugar', emoji: '🍬', dissolves: true, color: '#ffe4e1', particleSize: 4 },
    { id: 'oil', name: 'Oil', emoji: '🛢️', dissolves: false, color: '#ffd700', particleSize: 8 },
    { id: 'chalk', name: 'Chalk Powder', emoji: '✏️', dissolves: false, color: '#f0f0f0', particleSize: 5 },
    { id: 'soil', name: 'Soil', emoji: '🏔️', dissolves: false, color: '#8b4513', particleSize: 6 }
];

function initDissolvingDemo() {
    const container = document.getElementById('dissolving-demo-container');

    if (container.innerHTML.trim() !== '') {
        container.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    container.innerHTML = `
        <div class="demo-container" style="margin-top: 2rem;">
            <div style="text-align: center; margin-bottom: 2rem;">
                <h2 style="color: #667eea;">💧 Dissolving Explorer</h2>
                <p>Discover what dissolves in water and what doesn't!</p>
            </div>

            <div style="background: linear-gradient(135deg, #e1bee7 0%, #ce93d8 100%); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem; border-left: 4px solid #9c27b0;">
                <h3 style="color: #6a1b9a; margin-top: 0;">🔬 What is Dissolving?</h3>
                <p style="margin: 0;">When something dissolves, it breaks into tiny particles that spread evenly throughout the water. Things that don't dissolve either float, settle, or stay as droplets.</p>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 350px; gap: 2rem; margin-bottom: 2rem;">
                <div>
                    <canvas id="dissolving-canvas" width="600" height="500" style="border: 4px solid #667eea; border-radius: 12px; background: #ffffff; display: block; width: 100%; max-width: 600px;"></canvas>
                </div>

                <div>
                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin-bottom: 1rem;">
                        <h3 style="color: #667eea; margin-top: 0;">Select Substance</h3>

                        <div style="display: grid; gap: 0.5rem; margin-bottom: 1rem;">
                            ${substances.map(sub => `
                                <button onclick="selectSubstance('${sub.id}')" id="sub-${sub.id}" style="background: #f0f4f8; border: 2px solid #e0e7ff; padding: 0.8rem; border-radius: 8px; cursor: pointer; text-align: left; transition: all 0.3s ease; display: flex; align-items: center; gap: 0.5rem;">
                                    <span style="font-size: 1.5rem;">${sub.emoji}</span>
                                    <span style="font-weight: 600;">${sub.name}</span>
                                </button>
                            `).join('')}
                        </div>

                        <button onclick="addToWater()" id="add-btn" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%; margin-bottom: 0.5rem;" disabled>
                            ➕ Add to Water
                        </button>

                        <button onclick="toggleStir()" id="stir-btn" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%; margin-bottom: 0.5rem;">
                            🥄 Start Stirring
                        </button>

                        <button onclick="resetDissolvingDemo()" style="background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%;">
                            🔄 Empty Glass
                        </button>
                    </div>

                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                        <h3 style="color: #667eea; margin-top: 0;">Observation</h3>
                        <div id="observation-text" style="font-size: 0.95rem; line-height: 1.6;">
                            <p style="color: #64748b; margin: 0;">Select a substance and add it to water to observe!</p>
                        </div>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #c8e6c9 0%, #a5d6a7 100%); padding: 1.5rem; border-radius: 12px; border-left: 4px solid #43a047;">
                <h3 style="color: #2e7d32; margin-top: 0;">📋 Results Summary</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div>
                        <h4 style="color: #1b5e20; margin: 0.5rem 0;">✅ Dissolves:</h4>
                        <ul style="margin: 0.5rem 0; padding-left: 1.5rem;">
                            <li>Salt - Becomes invisible in water</li>
                            <li>Sugar - Sweetens the water</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style="color: #1b5e20; margin: 0.5rem 0;">❌ Doesn't Dissolve:</h4>
                        <ul style="margin: 0.5rem 0; padding-left: 1.5rem;">
                            <li>Oil - Forms droplets, floats on top</li>
                            <li>Chalk - Makes water cloudy, settles</li>
                            <li>Soil - Makes water muddy, settles</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;

    dissolvingCanvas = document.getElementById('dissolving-canvas');
    dissolvingCtx = dissolvingCanvas.getContext('2d');

    animateDissolvingDemo();
    container.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function animateDissolvingDemo() {
    if (!dissolvingCtx) return;

    const ctx = dissolvingCtx;

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 600, 500);

    // Glass
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(200, 100);
    ctx.lineTo(200, 450);
    ctx.lineTo(400, 450);
    ctx.lineTo(400, 100);
    ctx.stroke();

    // Water
    ctx.fillStyle = 'rgba(173, 216, 230, 0.3)';
    ctx.fillRect(200, 150, 200, 300);

    // Water surface
    ctx.strokeStyle = 'rgba(30, 144, 255, 0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(200, 150);
    ctx.lineTo(400, 150);
    ctx.stroke();

    // Stirring spoon
    if (stirring) {
        const angle = (Date.now() / 100) % (Math.PI * 2);
        const spoonX = 300 + Math.cos(angle) * 30;

        ctx.strokeStyle = '#9ca3af';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(spoonX, 80);
        ctx.lineTo(spoonX, 350);
        ctx.stroke();
    }

    // Update particles
    particles.forEach((p, index) => {
        if (p.dissolving) {
            // Dissolving particles become smaller and fade
            p.size *= 0.98;
            p.opacity *= 0.99;
            p.x += (Math.random() - 0.5) * 2;
            p.y += (Math.random() - 0.5) * 2;

            if (p.size < 0.5 || p.opacity < 0.01) {
                particles.splice(index, 1);
                return;
            }
        } else if (p.settling) {
            // Non-dissolving particles settle
            p.y += p.settleSpeed;
            if (p.y > 440) {
                p.y = 440;
                p.settled = true;
            }
        } else if (p.floating) {
            // Oil floats to top
            p.y -= 0.5;
            if (p.y < 155) {
                p.y = 155;
                p.floated = true;
            }
        }

        // Stirring effect
        if (stirring && !p.dissolved) {
            p.x += (Math.random() - 0.5) * 3;
            p.y += (Math.random() - 0.5) * 3;

            // Keep in bounds
            p.x = Math.max(205, Math.min(395, p.x));
            p.y = Math.max(155, Math.min(445, p.y));
        }

        // Draw particle
        ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16).padStart(2, '0');
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    if (stirring) {
        dissolveTime++;
    }

    dissolvingAnimationFrame = requestAnimationFrame(animateDissolvingDemo);
}

function selectSubstance(subId) {
    selectedSubstance = substances.find(s => s.id === subId);

    // Update button styles
    substances.forEach(sub => {
        const btn = document.getElementById(`sub-${sub.id}`);
        if (sub.id === subId) {
            btn.style.background = '#667eea';
            btn.style.color = 'white';
            btn.style.borderColor = '#667eea';
        } else {
            btn.style.background = '#f0f4f8';
            btn.style.color = 'inherit';
            btn.style.borderColor = '#e0e7ff';
        }
    });

    document.getElementById('add-btn').disabled = false;
}

function addToWater() {
    if (!selectedSubstance) return;

    const sub = selectedSubstance;

    // Create particles
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: 280 + (Math.random() - 0.5) * 40,
            y: 160 + (Math.random() - 0.5) * 20,
            size: sub.particleSize,
            color: sub.color,
            opacity: 1,
            dissolving: sub.dissolves,
            settling: !sub.dissolves && sub.id !== 'oil',
            floating: sub.id === 'oil',
            settleSpeed: Math.random() * 0.5 + 0.3,
            dissolved: false,
            settled: false,
            floated: false
        });
    }

    // Update observation
    updateObservation(sub);

    // Deselect
    selectedSubstance = null;
    substances.forEach(sub => {
        const btn = document.getElementById(`sub-${sub.id}`);
        btn.style.background = '#f0f4f8';
        btn.style.color = 'inherit';
        btn.style.borderColor = '#e0e7ff';
    });
    document.getElementById('add-btn').disabled = true;
}

function toggleStir() {
    stirring = !stirring;
    const btn = document.getElementById('stir-btn');

    if (stirring) {
        btn.textContent = '⏸️ Stop Stirring';
        btn.style.background = 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
    } else {
        btn.textContent = '🥄 Start Stirring';
        btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    }
}

function updateObservation(sub) {
    const obs = document.getElementById('observation-text');

    if (sub.dissolves) {
        obs.innerHTML = `
            <p style="color: #059669; margin: 0; font-weight: 600;">✅ ${sub.name} is DISSOLVING!</p>
            <p style="margin: 0.5rem 0 0 0;">The ${sub.name.toLowerCase()} is breaking into tiny particles and spreading throughout the water. It's becoming invisible! Stirring helps it dissolve faster.</p>
        `;
    } else {
        if (sub.id === 'oil') {
            obs.innerHTML = `
                <p style="color: #dc2626; margin: 0; font-weight: 600;">❌ ${sub.name} is NOT dissolving!</p>
                <p style="margin: 0.5rem 0 0 0;">The oil stays as droplets and floats to the top. Oil and water don't mix - even if you stir vigorously!</p>
            `;
        } else {
            obs.innerHTML = `
                <p style="color: #dc2626; margin: 0; font-weight: 600;">❌ ${sub.name} is NOT dissolving!</p>
                <p style="margin: 0.5rem 0 0 0;">The ${sub.name.toLowerCase()} makes the water cloudy at first, but it will settle to the bottom. You can separate it by straining with a cloth.</p>
            `;
        }
    }
}

function resetDissolvingDemo() {
    particles = [];
    stirring = false;
    dissolveTime = 0;
    selectedSubstance = null;

    const btn = document.getElementById('stir-btn');
    btn.textContent = '🥄 Start Stirring';
    btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';

    substances.forEach(sub => {
        const btn = document.getElementById(`sub-${sub.id}`);
        btn.style.background = '#f0f4f8';
        btn.style.color = 'inherit';
        btn.style.borderColor = '#e0e7ff';
    });

    document.getElementById('add-btn').disabled = true;
    document.getElementById('observation-text').innerHTML = '<p style="color: #64748b; margin: 0;">Select a substance and add it to water to observe!</p>';
}

// Cleanup
window.addEventListener('beforeunload', function() {
    if (dissolvingAnimationFrame) {
        cancelAnimationFrame(dissolvingAnimationFrame);
    }
});

console.log('💧 Dissolving Explorer demo loaded!');
