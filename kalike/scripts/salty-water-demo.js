/**
 * Salty Water Magic Demo
 * Shows how adding salt makes objects float
 */

let saltyCanvas = null;
let saltyCtx = null;
let saltyAnimationFrame = null;
let saltLevel = 0;
let eggY = 450;
let eggFloating = false;
let maxSalt = 100;

function initSaltyWaterDemo() {
    const container = document.getElementById('salty-demo-container');

    if (container.innerHTML.trim() !== '') {
        container.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    container.innerHTML = `
        <div class="demo-container" style="margin-top: 2rem;">
            <div style="text-align: center; margin-bottom: 2rem;">
                <h2 style="color: #667eea;">🧂 Salty Water Magic</h2>
                <p>Watch how adding salt makes things float that normally sink!</p>
            </div>

            <div style="background: linear-gradient(135deg, #fff9c4 0%, #fff59d 100%); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem; border-left: 4px solid #f9a825;">
                <h3 style="color: #f57f17; margin-top: 0;">🍋 The Lemon Experiment</h3>
                <p>Put a lemon in plain water - it sinks. Add salt gradually, and watch the magic happen! The lemon starts to float as the water becomes denser (heavier).</p>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 350px; gap: 2rem; margin-bottom: 2rem;">
                <div>
                    <canvas id="salty-canvas" width="600" height="500" style="border: 4px solid #667eea; border-radius: 12px; background: #f0f9ff; display: block; width: 100%; max-width: 600px;"></canvas>
                </div>

                <div>
                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin-bottom: 1rem;">
                        <h3 style="color: #667eea; margin-top: 0;">Add Salt</h3>

                        <div style="margin-bottom: 1.5rem;">
                            <label style="display: block; font-weight: 600; color: #64748b; margin-bottom: 0.5rem;">Salt Amount: <span id="salt-amount">0</span>g</label>
                            <input type="range" id="salt-slider" min="0" max="100" value="0"
                                style="width: 100%; margin-bottom: 0.5rem;"
                                oninput="addSalt(this.value)">
                            <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: #94a3b8;">
                                <span>No Salt</span>
                                <span>Very Salty</span>
                            </div>
                        </div>

                        <button onclick="resetSaltyDemo()" style="background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%;">
                            🔄 Reset
                        </button>
                    </div>

                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                        <h3 style="color: #667eea; margin-top: 0;">Water Density</h3>
                        <div style="background: #e0e7ff; height: 30px; border-radius: 15px; overflow: hidden; margin-bottom: 1rem;">
                            <div id="density-bar" style="background: linear-gradient(90deg, #0ea5e9, #0284c7); height: 100%; width: 0%; transition: width 0.3s ease; display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; font-size: 0.9rem;"></div>
                        </div>
                        <p id="density-label" style="text-align: center; font-weight: 600; color: #0284c7; margin: 0;">Plain Water</p>
                    </div>

                    <div style="margin-top: 1rem; padding: 1rem; background: #eff6ff; border-radius: 8px; border-left: 4px solid #3b82f6;">
                        <p style="margin: 0; font-size: 0.9rem; color: #1e40af;"><strong>💡 Fact:</strong> The Dead Sea has 300g of salt per liter - you can't sink in it even if you try!</p>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); padding: 1.5rem; border-radius: 12px; border-left: 4px solid #10b981;">
                <h3 style="color: #166534; margin-top: 0;">🌊 Why Does This Work?</h3>
                <p style="margin: 0;">When you add salt to water, the water becomes <strong>denser</strong> (heavier for the same volume). Denser water can support heavier objects, making it easier for things to float. The saltier the water, the more it can hold up!</p>
            </div>
        </div>
    `;

    saltyCanvas = document.getElementById('salty-canvas');
    saltyCtx = saltyCanvas.getContext('2d');

    animateSaltyDemo();
    container.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function animateSaltyDemo() {
    if (!saltyCtx) return;

    const ctx = saltyCtx;

    // Background
    ctx.fillStyle = '#f0f9ff';
    ctx.fillRect(0, 0, 600, 500);

    // Glass/beaker
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(150, 100);
    ctx.lineTo(150, 480);
    ctx.lineTo(450, 480);
    ctx.lineTo(450, 100);
    ctx.stroke();

    // Water - color changes with salt
    const waterColor = `rgba(30, 144, 255, ${0.3 + (saltLevel / maxSalt) * 0.4})`;
    ctx.fillStyle = waterColor;
    ctx.fillRect(150, 150, 300, 330);

    // Water surface
    ctx.strokeStyle = 'rgba(30, 144, 255, 0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(150, 150);
    ctx.lineTo(450, 150);
    ctx.stroke();

    // Salt particles in water
    if (saltLevel > 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        for (let i = 0; i < saltLevel; i++) {
            const x = 160 + Math.random() * 280;
            const y = 160 + Math.random() * 310;
            ctx.beginPath();
            ctx.arc(x, y, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Calculate egg position based on salt level
    const targetY = saltLevel < 30 ? 450 :
                    saltLevel < 60 ? 400 - (saltLevel - 30) * 3 :
                    200;

    // Smooth transition
    eggY += (targetY - eggY) * 0.05;

    // Draw egg (lemon emoji)
    ctx.font = '60px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Bobbing effect when floating
    const bobOffset = saltLevel > 60 ? Math.sin(Date.now() / 500) * 5 : 0;

    ctx.fillText('🍋', 300, eggY + bobOffset);

    // Labels
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 16px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('Lemon', 300, eggY - 50);

    // Status label
    if (saltLevel < 30) {
        ctx.fillStyle = '#ef4444';
        ctx.fillText('⬇️ Sinking', 300, 50);
    } else if (saltLevel < 60) {
        ctx.fillStyle = '#f59e0b';
        ctx.fillText('🎈 Rising...', 300, 50);
    } else {
        ctx.fillStyle = '#10b981';
        ctx.fillText('⬆️ Floating!', 300, 50);
    }

    saltyAnimationFrame = requestAnimationFrame(animateSaltyDemo);
}

function addSalt(value) {
    saltLevel = parseInt(value);
    document.getElementById('salt-amount').textContent = saltLevel;

    // Update density bar
    const densityBar = document.getElementById('density-bar');
    const densityLabel = document.getElementById('density-label');

    const percentage = (saltLevel / maxSalt) * 100;
    densityBar.style.width = percentage + '%';

    if (percentage > 0) {
        densityBar.textContent = Math.round(percentage) + '%';
    } else {
        densityBar.textContent = '';
    }

    if (saltLevel < 30) {
        densityLabel.textContent = 'Plain Water - Low Density';
        densityBar.style.background = 'linear-gradient(90deg, #0ea5e9, #0284c7)';
    } else if (saltLevel < 60) {
        densityLabel.textContent = 'Salty Water - Medium Density';
        densityBar.style.background = 'linear-gradient(90deg, #f59e0b, #d97706)';
    } else {
        densityLabel.textContent = 'Very Salty - High Density!';
        densityBar.style.background = 'linear-gradient(90deg, #10b981, #059669)';
    }
}

function resetSaltyDemo() {
    saltLevel = 0;
    eggY = 450;
    document.getElementById('salt-slider').value = 0;
    addSalt(0);
}

// Cleanup
window.addEventListener('beforeunload', function() {
    if (saltyAnimationFrame) {
        cancelAnimationFrame(saltyAnimationFrame);
    }
});

console.log('🧂 Salty Water Magic demo loaded!');
