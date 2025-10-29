/**
 * Fort Explorer Interactive Demo
 * Navigate through Golconda Fort and discover key features
 */

function initFortExplorer() {
    const container = document.getElementById('fort-explorer-container');
    if (!container) return;

    container.innerHTML = `
        <h3>🏰 Explore Golconda Fort</h3>
        <p>Click on different locations in the fort to learn about them!</p>
        <canvas id="fort-canvas" width="800" height="600"></canvas>
        <div id="fort-info" style="margin-top: 1rem; padding: 1rem; background: #fef3c7; border-radius: 0.5rem; min-height: 80px;">
            <strong>Welcome Explorer!</strong> Click on any area of the fort to discover its secrets.
        </div>
        <div style="margin-top: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
            <button onclick="resetFortView()" style="padding: 0.5rem 1rem; background: #d97706; color: white; border: none; border-radius: 0.5rem; cursor: pointer;">Reset View</button>
            <span style="padding: 0.5rem; color: #92400e;">
                📍 Discovered: <strong id="discovered-count">0/8</strong> locations
            </span>
        </div>
    `;

    const canvas = document.getElementById('fort-canvas');
    const ctx = canvas.getContext('2d');

    // Fort locations with information
    const fortLocations = [
        {
            id: 'main-gate',
            x: 100, y: 500, width: 80, height: 60,
            color: '#92400e',
            name: 'Main Gate',
            info: '🚪 <strong>Main Gate with Iron Spikes</strong><br>The massive entrance gate reinforced with iron spikes to prevent enemy elephants from breaking through. Guards stationed here could alert the entire fort with a simple clap, thanks to the acoustic design!',
            discovered: false
        },
        {
            id: 'bastion-1',
            x: 50, y: 350, width: 50, height: 70,
            color: '#b45309',
            name: 'Western Bastion',
            info: '🛡️ <strong>Western Bastion (Burj)</strong><br>One of 87 bastions! Soldiers stationed here could watch the western approach for miles. The protruding design allowed defenders to fire arrows at enemies trying to climb the walls from multiple angles.',
            discovered: false
        },
        {
            id: 'bastion-2',
            x: 700, y: 350, width: 50, height: 70,
            color: '#b45309',
            name: 'Eastern Bastion',
            info: '🛡️ <strong>Eastern Bastion (Burj)</strong><br>Another strategic watchtower! With bastions placed all around the fort, enemies could never approach unseen. This bastion offers a perfect view of sunrise—imagine ancient soldiers watching from here!',
            discovered: false
        },
        {
            id: 'palace',
            x: 350, y: 100, width: 100, height: 80,
            color: '#fbbf24',
            name: "Sultan's Palace",
            info: '👑 <strong>Sultan\'s Palace</strong><br>The magnificent two-story residence of the Qutubshahi Sultans! Beautiful carvings adorn the walls, fountains grace the terraces, and the rooms are cleverly designed to stay cool. This is where the rulers lived in luxury while governing their kingdom.',
            discovered: false
        },
        {
            id: 'gardens',
            x: 550, y: 200, width: 120, height: 90,
            color: '#84cc16',
            name: 'Royal Gardens',
            info: '🌳 <strong>Royal Gardens</strong><br>Lush gardens with fruit trees, flowers, and shaded pathways. These weren\'t just decorative—they provided fresh fruit, herbs for medicine, and cooling shade. Gardens were places for the royal family to relax and enjoy nature.',
            discovered: false
        },
        {
            id: 'water-system',
            x: 200, y: 250, width: 80, height: 100,
            color: '#0ea5e9',
            name: 'Water Lifting System',
            info: '💧 <strong>Water Lifting System</strong><br>Marvel at ancient engineering! Bullocks walking in circles turned large wheels, which connected to pulleys and lifted water through clay pipes from the bottom of the hill to the palace at the top. No electricity needed—just brilliant design!',
            discovered: false
        },
        {
            id: 'workshops',
            x: 550, y: 400, width: 100, height: 70,
            color: '#f59e0b',
            name: 'Workshops',
            info: '🔨 <strong>Artisan Workshops</strong><br>Busy workshops where skilled craftsmen created jewelry, weapons, tools, and beautiful artifacts. Golconda was famous for diamond cutting and polishing. The world\'s most precious diamonds passed through these workshops!',
            discovered: false
        },
        {
            id: 'market',
            x: 300, y: 400, width: 120, height: 80,
            color: '#f97316',
            name: 'Market Area',
            info: '🏪 <strong>Market Area</strong><br>The bustling heart of daily life! Merchants sold food, cloth, spices, and crafts. Over 50,000 people lived in the fort, so markets were always busy. You could buy everything from fresh vegetables to fine silk here!',
            discovered: false
        }
    ];

    let discoveredCount = 0;

    function drawFort() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw sky gradient
        const skyGradient = ctx.createLinearGradient(0, 0, 0, 300);
        skyGradient.addColorStop(0, '#bae6fd');
        skyGradient.addColorStop(1, '#fef3c7');
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, canvas.width, 300);

        // Draw ground
        ctx.fillStyle = '#a16207';
        ctx.fillRect(0, 300, canvas.width, 300);

        // Draw hill
        ctx.fillStyle = '#92400e';
        ctx.beginPath();
        ctx.movePath(0, 450);
        ctx.lineTo(400, 200);
        ctx.lineTo(800, 450);
        ctx.lineTo(800, 600);
        ctx.lineTo(0, 600);
        ctx.closePath();
        ctx.fill();

        // Draw outer fort walls
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(50, 550);
        ctx.lineTo(50, 320);
        ctx.lineTo(750, 320);
        ctx.lineTo(750, 550);
        ctx.stroke();

        // Draw locations
        fortLocations.forEach(location => {
            // Shadow for depth
            ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
            ctx.shadowBlur = 5;
            ctx.shadowOffsetX = 3;
            ctx.shadowOffsetY = 3;

            // Draw location rectangle
            ctx.fillStyle = location.color;
            ctx.fillRect(location.x, location.y, location.width, location.height);

            // Draw border
            ctx.strokeStyle = location.discovered ? '#22c55e' : '#44403c';
            ctx.lineWidth = location.discovered ? 4 : 2;
            ctx.strokeRect(location.x, location.y, location.width, location.height);

            // Reset shadow
            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;

            // Draw checkmark if discovered
            if (location.discovered) {
                ctx.fillStyle = '#22c55e';
                ctx.font = 'bold 24px Arial';
                ctx.fillText('✓', location.x + location.width - 20, location.y + 25);
            }

            // Draw label
            ctx.fillStyle = '#1c1917';
            ctx.font = 'bold 12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(location.name, location.x + location.width / 2, location.y - 5);
        });

        // Draw title
        ctx.fillStyle = '#78350f';
        ctx.font = 'bold 20px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('🏰 Golconda Fort - Click to Explore', canvas.width / 2, 30);
    }

    function handleCanvasClick(event) {
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        fortLocations.forEach(location => {
            if (x >= location.x && x <= location.x + location.width &&
                y >= location.y && y <= location.y + location.height) {

                // Mark as discovered
                if (!location.discovered) {
                    location.discovered = true;
                    discoveredCount++;
                    document.getElementById('discovered-count').textContent = `${discoveredCount}/8`;

                    // Check if all discovered
                    if (discoveredCount === fortLocations.length) {
                        setTimeout(() => {
                            alert('🎉 Congratulations! You\'ve explored the entire Golconda Fort! You\'ve discovered all 8 key locations and learned about this magnificent fortress city.');
                        }, 500);
                    }
                }

                // Display information
                const infoDiv = document.getElementById('fort-info');
                infoDiv.innerHTML = location.info;

                // Redraw with updated discovery state
                drawFort();
            }
        });
    }

    window.resetFortView = function() {
        fortLocations.forEach(location => location.discovered = false);
        discoveredCount = 0;
        document.getElementById('discovered-count').textContent = '0/8';
        document.getElementById('fort-info').innerHTML = '<strong>Welcome Explorer!</strong> Click on any area of the fort to discover its secrets.';
        drawFort();
    };

    canvas.addEventListener('click', handleCanvasClick);

    // Initial draw
    drawFort();

    console.log('🏰 Fort Explorer initialized');
}

// Make function globally available
window.initFortExplorer = initFortExplorer;

console.log('📜 Fort Explorer demo script loaded');
