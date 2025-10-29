/**
 * Changpa Life Demo
 * Interactive simulation of nomadic lifestyle
 */

(function() {
    const container = document.getElementById('changpa-life');
    if (!container) return;

    container.innerHTML = `
        <div class="changpa-interface">
            <h4>🐐 Life of the Changpa Tribe</h4>
            <p>Experience the nomadic lifestyle of the Changpa people!</p>

            <div class="season-selector">
                <h5>Select Season:</h5>
                <div class="season-buttons">
                    <button class="season-btn active" onclick="changeSeason('summer')">☀️ Summer</button>
                    <button class="season-btn" onclick="changeSeason('winter')">❄️ Winter</button>
                </div>
            </div>

            <div class="life-canvas">
                <canvas id="changpa-canvas" width="700" height="400"></canvas>
            </div>

            <div class="changpa-stats">
                <div class="stat-card">
                    <div class="stat-icon">🐐</div>
                    <div class="stat-value" id="goat-count">50</div>
                    <div class="stat-label">Goats</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">🧣</div>
                    <div class="stat-value" id="pashmina-value">5kg</div>
                    <div class="stat-label">Pashmina Wool</div>
                </div>
                <div class="stat-icon">🌡️</div>
                    <div class="stat-value" id="temp-value">15°C</div>
                    <div class="stat-label">Temperature</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">⛺</div>
                    <div class="stat-value">2.5hr</div>
                    <div class="stat-label">Pack/Move Time</div>
                </div>
            </div>

            <div class="changpa-info" id="changpa-info">
            </div>
        </div>

        <style>
            .changpa-interface { background: white; padding: 1.5rem; border-radius: 12px; }
            .season-selector { background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%); padding: 1.5rem; border-radius: 8px; margin: 1rem 0; }
            .season-selector h5 { color: #7c3aed; margin-bottom: 0.75rem; }
            .season-buttons { display: flex; gap: 1rem; }
            .season-btn { flex: 1; padding: 0.75rem 1.5rem; background: white; border: 2px solid #7c3aed; color: #7c3aed; border-radius: 8px; cursor: pointer; font-weight: 500; transition: all 0.3s ease; }
            .season-btn:hover { background: #faf5ff; }
            .season-btn.active { background: #7c3aed; color: white; }
            .life-canvas { background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%); padding: 1rem; border-radius: 8px; margin: 1rem 0; }
            #changpa-canvas { display: block; margin: 0 auto; background: white; border-radius: 8px; max-width: 100%; height: auto; }
            .changpa-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin: 1rem 0; }
            .stat-card { background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%); padding: 1.5rem; border-radius: 8px; text-align: center; }
            .stat-icon { font-size: 2rem; margin-bottom: 0.5rem; }
            .stat-value { font-size: 1.5rem; font-weight: 700; color: #7c3aed; margin-bottom: 0.25rem; }
            .stat-label { color: #6b7280; font-size: 0.9rem; }
            .changpa-info { background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%); padding: 2rem; border-radius: 12px; margin-top: 1rem; }
        </style>
    `;

    changeSeason('summer');
})();

let currentSeason = 'summer';

window.changeSeason = function(season) {
    currentSeason = season;

    // Update button states
    document.querySelectorAll('.season-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Update stats
    if (season === 'summer') {
        document.getElementById('temp-value').textContent = '15°C';
        document.getElementById('pashmina-value').textContent = '5kg';
    } else {
        document.getElementById('temp-value').textContent = '-25°C';
        document.getElementById('pashmina-value').textContent = '0kg';
    }

    // Draw scene
    drawChangpaLife();
    updateInfo();
};

function drawChangpaLife() {
    const canvas = document.getElementById('changpa-canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Sky
    const skyColor = currentSeason === 'summer' ? '#87ceeb' : '#b0c4de';
    ctx.fillStyle = skyColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height * 0.6);

    // Ground
    const groundColor = currentSeason === 'summer' ? '#90EE90' : '#FFFFFF';
    ctx.fillStyle = groundColor;
    ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height * 0.4);

    // Mountains in background
    ctx.fillStyle = '#8b7355';
    ctx.beginPath();
    ctx.moveTo(0, 250);
    ctx.lineTo(150, 150);
    ctx.lineTo(300, 200);
    ctx.lineTo(450, 120);
    ctx.lineTo(600, 180);
    ctx.lineTo(700, 220);
    ctx.lineTo(700, 400);
    ctx.lineTo(0, 400);
    ctx.closePath();
    ctx.fill();

    // Snow on mountains
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.moveTo(130, 150);
    ctx.lineTo(150, 150);
    ctx.lineTo(170, 150);
    ctx.lineTo(160, 170);
    ctx.lineTo(140, 170);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(430, 120);
    ctx.lineTo(450, 120);
    ctx.lineTo(470, 120);
    ctx.lineTo(460, 145);
    ctx.lineTo(440, 145);
    ctx.closePath();
    ctx.fill();

    // Draw Rebo tent
    ctx.fillStyle = '#654321';
    ctx.beginPath();
    ctx.moveTo(200, 350);
    ctx.lineTo(250, 280);
    ctx.lineTo(300, 350);
    ctx.closePath();
    ctx.fill();

    // Tent opening
    ctx.fillStyle = '#333';
    ctx.beginPath();
    ctx.moveTo(235, 320);
    ctx.lineTo(250, 300);
    ctx.lineTo(265, 320);
    ctx.lineTo(265, 350);
    ctx.lineTo(235, 350);
    ctx.closePath();
    ctx.fill();

    // Draw goats grazing
    for (let i = 0; i < 8; i++) {
        const x = 350 + i * 40;
        const y = 320 + Math.sin(i) * 10;

        // Goat body
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.ellipse(x, y, 12, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Goat head
        ctx.beginPath();
        ctx.arc(x + 10, y - 5, 5, 0, Math.PI * 2);
        ctx.fill();

        // Legs
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x - 5, y + 8);
        ctx.lineTo(x - 5, y + 15);
        ctx.moveTo(x + 5, y + 8);
        ctx.lineTo(x + 5, y + 15);
        ctx.stroke();
    }

    // Snow falling in winter
    if (currentSeason === 'winter') {
        ctx.fillStyle = 'white';
        for (let i = 0; i < 30; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height * 0.6;
            ctx.beginPath();
            ctx.arc(x, y, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Sun or clouds
    if (currentSeason === 'summer') {
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(600, 80, 30, 0, Math.PI * 2);
        ctx.fill();
    }

    // Title
    ctx.fillStyle = '#7c3aed';
    ctx.font = 'bold 18px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(currentSeason === 'summer' ? 'Summer: Grazing Time' : 'Winter: Extreme Cold', canvas.width / 2, 30);
}

function updateInfo() {
    const container = document.getElementById('changpa-info');

    if (currentSeason === 'summer') {
        container.innerHTML = `
            <h4 style="color: #7c3aed; margin-bottom: 1rem;">☀️ Summer Activities</h4>
            <div style="background: white; padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem;">
                <h5 style="color: #7c3aed;">🐐 Grazing Goats</h5>
                <p>The Changpa graze their goats at higher, colder altitudes (5000m) so the goats grow thicker, softer pashmina wool. The grasslands are green and provide good food for the animals.</p>
            </div>
            <div style="background: white; padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem;">
                <h5 style="color: #7c3aed;">🧣 Collecting Pashmina</h5>
                <p>In summer, goats shed their thick winter coat. The Changpa carefully collect this incredibly fine hair. Six pashmina hairs are as thick as one of your hairs! This wool is sold and woven into expensive shawls.</p>
            </div>
            <div style="background: white; padding: 1.5rem; border-radius: 8px;">
                <h5 style="color: #7c3aed;">🎒 Moving to New Grazing Lands</h5>
                <p>The Changpa pack everything on horses and yaks and move to areas with fresh grass. It takes only 2.5 hours to pack the entire camp, move, and set up the Rebo tent at a new location!</p>
            </div>
        `;
    } else {
        container.innerHTML = `
            <h4 style="color: #7c3aed; margin-bottom: 1rem;">❄️ Winter Survival</h4>
            <div style="background: white; padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem;">
                <h5 style="color: #dc2626;">🌡️ Extreme Cold</h5>
                <p>Winter temperatures drop to -40°C! Winds blow at 70 km/hour. The Changpa stay in their Rebo tents made from warm yak hair. The tent design protects them from the freezing wind.</p>
            </div>
            <div style="background: white; padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem;">
                <h5 style="color: #7c3aed;">🐐 Goats Grow Thick Coat</h5>
                <p>In extreme cold, the goats grow a very thick, soft coat of hair to protect themselves. This is the pashmina wool! The colder it is, the softer and more valuable the wool becomes.</p>
            </div>
            <div style="background: white; padding: 1.5rem; border-radius: 8px;">
                <h5 style="color: #7c3aed;">🍲 Using Stored Supplies</h5>
                <p>The Changpa survive on dried meat, milk products, and stored food from summer. They keep their animals close to the Rebo tent in a stone enclosure called 'lekha'. The animals' body heat also helps keep the area warmer!</p>
            </div>
        `;
    }
}
