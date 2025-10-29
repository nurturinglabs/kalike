/**
 * Water Distribution Challenge Game
 * Manage fair distribution of water across different communities
 */

let gameCanvas = null;
let gameCtx = null;
let gameAnimationFrame = null;
let totalWaterAvailable = 1000;
let communities = [];
let selectedCommunity = null;
let gameLevel = 1;
let score = 0;
let gameStarted = false;
let timeRemaining = 60;
let gameTimer = null;

function initWaterDistributionGame() {
    const container = document.getElementById('distribution-game-container');

    // Check if already initialized
    if (container.innerHTML.trim() !== '') {
        container.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    container.innerHTML = `
        <div class="demo-container" style="margin-top: 2rem;">
            <div style="text-align: center; margin-bottom: 2rem;">
                <h2 style="color: #667eea;">🌊 Water Distribution Challenge</h2>
                <p>Distribute water fairly across communities based on their needs</p>
            </div>

            <div style="background: linear-gradient(135deg, #fff9c4 0%, #fff59d 100%); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem; border-left: 4px solid #f9a825;">
                <h3 style="color: #f57f17; margin-top: 0;">🎯 Game Objective</h3>
                <p style="margin: 0;">You are the water manager! Distribute the available water to different communities based on their population and needs. Try to keep everyone's satisfaction high while managing limited resources!</p>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 320px; gap: 2rem; margin-bottom: 2rem;">
                <div>
                    <canvas id="distribution-canvas" width="700" height="500" style="border: 4px solid #667eea; border-radius: 12px; background: linear-gradient(135deg, #e0f7fa 0%, #f0f9ff 100%); display: block; width: 100%; max-width: 700px;"></canvas>

                    <div style="margin-top: 1rem; padding: 1rem; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                        <div style="display: flex; justify-content: space-around; flex-wrap: wrap; gap: 1rem;">
                            <button onclick="allocateWater(50)" style="background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%); color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 8px; font-weight: 600; cursor: pointer;">
                                +50L
                            </button>
                            <button onclick="allocateWater(100)" style="background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%); color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 8px; font-weight: 600; cursor: pointer;">
                                +100L
                            </button>
                            <button onclick="allocateWater(200)" style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 8px; font-weight: 600; cursor: pointer;">
                                +200L
                            </button>
                            <button onclick="allocateWater(-50)" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 8px; font-weight: 600; cursor: pointer;">
                                -50L
                            </button>
                        </div>
                    </div>
                </div>

                <div>
                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin-bottom: 1rem;">
                        <h3 style="color: #667eea; margin-top: 0;">Game Status</h3>

                        <div style="margin-bottom: 1rem;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                <span style="font-weight: 600;">Level:</span>
                                <span style="font-weight: 600; color: #667eea;" id="game-level">1</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                <span style="font-weight: 600;">Score:</span>
                                <span style="font-weight: 600; color: #10b981;" id="game-score">0</span>
                            </div>
                            <div style="display: flex; justify-content: space-between;">
                                <span style="font-weight: 600;">Time:</span>
                                <span style="font-weight: 600; color: #ef4444;" id="time-remaining">60s</span>
                            </div>
                        </div>

                        <div style="margin: 1.5rem 0;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                <span style="font-weight: 600;">Available Water</span>
                                <span style="font-weight: 600; color: #0ea5e9;"><span id="water-available">1000</span>L</span>
                            </div>
                            <div style="background: #e0e7ff; height: 20px; border-radius: 10px; overflow: hidden;">
                                <div id="water-bar" style="background: linear-gradient(90deg, #0ea5e9, #0284c7); height: 100%; width: 100%; transition: width 0.3s ease;"></div>
                            </div>
                        </div>

                        <button onclick="startDistributionGame()" id="start-game-btn" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%; margin-bottom: 0.5rem;">
                            🎮 Start Game
                        </button>

                        <button onclick="resetDistributionGame()" style="background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%;">
                            🔄 Reset
                        </button>
                    </div>

                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                        <h3 style="color: #667eea; margin-top: 0;">Selected Community</h3>
                        <div id="community-info" style="min-height: 100px;">
                            <p style="color: #64748b; margin: 0;">Click on a community to select it</p>
                        </div>
                    </div>

                    <div style="margin-top: 1rem; padding: 1rem; background: #eff6ff; border-radius: 8px; border-left: 4px solid #3b82f6;">
                        <p style="margin: 0; font-size: 0.9rem; color: #1e40af;"><strong>💡 Tip:</strong> Larger communities need more water. Keep satisfaction above 50% for all communities!</p>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); padding: 1.5rem; border-radius: 12px; border-left: 4px solid #10b981;">
                <h3 style="color: #166534; margin-top: 0;">📚 How to Play</h3>
                <ol style="line-height: 1.8; margin: 0;">
                    <li>Click "Start Game" to begin</li>
                    <li>Click on a community (village) to select it</li>
                    <li>Use the buttons to allocate or remove water</li>
                    <li>Bigger communities need more water to stay satisfied</li>
                    <li>Keep all communities above 50% satisfaction</li>
                    <li>Earn points for balanced distribution!</li>
                </ol>
            </div>
        </div>
    `;

    // Initialize canvas
    gameCanvas = document.getElementById('distribution-canvas');
    gameCtx = gameCanvas.getContext('2d');

    // Initialize communities
    resetDistributionGame();

    // Start animation
    animateDistributionGame();

    // Scroll to demo
    container.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function animateDistributionGame() {
    if (!gameCtx) return;

    const ctx = gameCtx;

    // Clear canvas
    ctx.fillStyle = '#f0f9ff';
    ctx.fillRect(0, 0, 700, 500);

    // Draw title
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 20px Inter';
    ctx.fillText('Click on a community to select it and manage water', 50, 30);

    // Draw communities
    communities.forEach((community, index) => {
        const isSelected = selectedCommunity === community;

        // Community circle
        ctx.beginPath();
        ctx.arc(community.x, community.y, community.size, 0, Math.PI * 2);

        // Color based on satisfaction
        if (community.satisfaction > 75) {
            ctx.fillStyle = isSelected ? '#10b981' : '#86efac';
        } else if (community.satisfaction > 50) {
            ctx.fillStyle = isSelected ? '#eab308' : '#fde047';
        } else if (community.satisfaction > 25) {
            ctx.fillStyle = isSelected ? '#f59e0b' : '#fbbf24';
        } else {
            ctx.fillStyle = isSelected ? '#ef4444' : '#fca5a5';
        }
        ctx.fill();

        // Border for selected
        if (isSelected) {
            ctx.strokeStyle = '#667eea';
            ctx.lineWidth = 4;
            ctx.stroke();
        }

        // Community icon
        ctx.fillStyle = '#fff';
        ctx.font = `${community.size}px Inter`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🏘️', community.x, community.y);

        // Community name
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 14px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(community.name, community.x, community.y + community.size + 20);

        // Population
        ctx.font = '12px Inter';
        ctx.fillText(`👥 ${community.population}`, community.x, community.y + community.size + 38);

        // Satisfaction bar
        const barWidth = community.size * 2;
        const barX = community.x - barWidth / 2;
        const barY = community.y + community.size + 48;

        ctx.fillStyle = '#e5e7eb';
        ctx.fillRect(barX, barY, barWidth, 8);

        const satisfactionColor = community.satisfaction > 75 ? '#10b981' :
                                   community.satisfaction > 50 ? '#eab308' :
                                   community.satisfaction > 25 ? '#f59e0b' : '#ef4444';
        ctx.fillStyle = satisfactionColor;
        ctx.fillRect(barX, barY, (community.satisfaction / 100) * barWidth, 8);

        // Satisfaction percentage
        ctx.fillStyle = '#64748b';
        ctx.font = '11px Inter';
        ctx.fillText(`${Math.round(community.satisfaction)}%`, community.x, barY + 20);

        // Water allocated
        ctx.fillText(`💧 ${community.waterAllocated}L`, community.x, barY + 33);
    });

    // Draw game over or level complete message
    if (!gameStarted && timeRemaining === 0) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, 700, 500);

        const allSatisfied = communities.every(c => c.satisfaction >= 50);

        if (allSatisfied) {
            ctx.fillStyle = '#10b981';
            ctx.font = 'bold 36px Inter';
            ctx.textAlign = 'center';
            ctx.fillText('🎉 Level Complete!', 350, 220);

            ctx.fillStyle = '#fff';
            ctx.font = '20px Inter';
            ctx.fillText(`Score: ${score}`, 350, 260);
            ctx.fillText('Click Start to play next level', 350, 290);
        } else {
            ctx.fillStyle = '#ef4444';
            ctx.font = 'bold 36px Inter';
            ctx.textAlign = 'center';
            ctx.fillText('⏰ Time Up!', 350, 220);

            ctx.fillStyle = '#fff';
            ctx.font = '20px Inter';
            ctx.fillText('Some communities are unsatisfied', 350, 260);
            ctx.fillText('Click Start to try again', 350, 290);
        }
    }

    gameAnimationFrame = requestAnimationFrame(animateDistributionGame);
}

function setupCommunities(level) {
    communities = [];

    // Level determines number and difficulty
    const numCommunities = Math.min(3 + level, 6);
    const positions = [
        { x: 150, y: 150 },
        { x: 350, y: 120 },
        { x: 550, y: 150 },
        { x: 150, y: 350 },
        { x: 350, y: 380 },
        { x: 550, y: 350 }
    ];

    for (let i = 0; i < numCommunities; i++) {
        const population = 50 + Math.floor(Math.random() * 150);
        const size = 30 + (population / 200) * 20;

        communities.push({
            name: `Village ${String.fromCharCode(65 + i)}`,
            population: population,
            size: size,
            x: positions[i].x,
            y: positions[i].y,
            waterAllocated: 0,
            waterNeeded: population * 2, // 2 liters per person per day (basic need)
            satisfaction: 0
        });
    }

    totalWaterAvailable = numCommunities * 150;
    updateGameUI();
}

function startDistributionGame() {
    if (gameTimer) clearInterval(gameTimer);

    gameStarted = true;
    timeRemaining = 60;

    // Setup communities for current level
    setupCommunities(gameLevel);
    selectedCommunity = null;

    // Start timer
    gameTimer = setInterval(() => {
        timeRemaining--;
        document.getElementById('time-remaining').textContent = timeRemaining + 's';

        if (timeRemaining <= 0) {
            endGame();
        }
    }, 1000);

    document.getElementById('start-game-btn').textContent = '⏸️ Game Running';
    document.getElementById('start-game-btn').disabled = true;
}

function endGame() {
    clearInterval(gameTimer);
    gameStarted = false;

    // Check if all communities satisfied
    const allSatisfied = communities.every(c => c.satisfaction >= 50);

    if (allSatisfied) {
        // Calculate score
        const avgSatisfaction = communities.reduce((sum, c) => sum + c.satisfaction, 0) / communities.length;
        const levelBonus = gameLevel * 100;
        const timeBonus = timeRemaining * 10;
        score += Math.round(avgSatisfaction * 10 + levelBonus + timeBonus);

        gameLevel++;

        setTimeout(() => {
            alert(`🎉 Level ${gameLevel - 1} Complete!\n\nYour Score: ${score}\n\nClick Start to continue to Level ${gameLevel}!`);
        }, 500);
    } else {
        setTimeout(() => {
            alert(`⏰ Time's up!\n\nSome communities didn't get enough water.\n\nTry again to balance the distribution better!`);
        }, 500);
    }

    document.getElementById('start-game-btn').textContent = '🎮 Start Game';
    document.getElementById('start-game-btn').disabled = false;

    updateGameUI();
}

function resetDistributionGame() {
    if (gameTimer) clearInterval(gameTimer);

    gameLevel = 1;
    score = 0;
    timeRemaining = 60;
    gameStarted = false;
    selectedCommunity = null;

    setupCommunities(1);

    document.getElementById('start-game-btn').textContent = '🎮 Start Game';
    document.getElementById('start-game-btn').disabled = false;
    document.getElementById('community-info').innerHTML = '<p style="color: #64748b; margin: 0;">Click on a community to select it</p>';

    updateGameUI();
}

function allocateWater(amount) {
    if (!selectedCommunity || !gameStarted) return;

    const newTotal = selectedCommunity.waterAllocated + amount;
    const waterUsed = amount;

    // Check if we have enough water
    if (waterUsed > 0 && totalWaterAvailable - waterUsed < 0) {
        alert('Not enough water available!');
        return;
    }

    // Can't go below 0
    if (newTotal < 0) return;

    selectedCommunity.waterAllocated = newTotal;
    totalWaterAvailable -= waterUsed;

    // Calculate satisfaction based on water allocated vs needed
    const ratio = selectedCommunity.waterAllocated / selectedCommunity.waterNeeded;
    selectedCommunity.satisfaction = Math.min(100, ratio * 100);

    updateGameUI();
    updateCommunityInfo();
}

// Handle canvas clicks
if (gameCanvas) {
    gameCanvas.addEventListener('click', function(e) {
        if (!gameStarted) return;

        const rect = gameCanvas.getBoundingClientRect();
        const scaleX = gameCanvas.width / rect.width;
        const scaleY = gameCanvas.height / rect.height;
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;

        // Check if clicked on a community
        communities.forEach(community => {
            const distance = Math.sqrt((x - community.x) ** 2 + (y - community.y) ** 2);
            if (distance < community.size) {
                selectedCommunity = community;
                updateCommunityInfo();
            }
        });
    });
}

function updateCommunityInfo() {
    if (!selectedCommunity) return;

    const info = document.getElementById('community-info');
    info.innerHTML = `
        <div>
            <h4 style="color: #667eea; margin: 0 0 0.5rem 0;">${selectedCommunity.name}</h4>
            <div style="font-size: 0.9rem; line-height: 1.8;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.3rem;">
                    <span>Population:</span>
                    <strong>${selectedCommunity.population}</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.3rem;">
                    <span>Water Needed:</span>
                    <strong>${selectedCommunity.waterNeeded}L</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.3rem;">
                    <span>Water Allocated:</span>
                    <strong style="color: #0ea5e9;">${selectedCommunity.waterAllocated}L</strong>
                </div>
                <div style="display: flex; justify-content: space-between;">
                    <span>Satisfaction:</span>
                    <strong style="color: ${selectedCommunity.satisfaction >= 75 ? '#10b981' : selectedCommunity.satisfaction >= 50 ? '#eab308' : '#ef4444'};">${Math.round(selectedCommunity.satisfaction)}%</strong>
                </div>
            </div>
        </div>
    `;
}

function updateGameUI() {
    document.getElementById('game-level').textContent = gameLevel;
    document.getElementById('game-score').textContent = score;
    document.getElementById('time-remaining').textContent = timeRemaining + 's';
    document.getElementById('water-available').textContent = Math.round(totalWaterAvailable);

    const totalCapacity = communities.reduce((sum, c) => sum + c.waterNeeded, 0);
    const percentage = (totalWaterAvailable / totalCapacity) * 100;
    document.getElementById('water-bar').style.width = Math.min(100, percentage) + '%';
}

// Cleanup
window.addEventListener('beforeunload', function() {
    if (gameAnimationFrame) {
        cancelAnimationFrame(gameAnimationFrame);
    }
    if (gameTimer) {
        clearInterval(gameTimer);
    }
});

console.log('🌊 Water Distribution Challenge loaded!');
