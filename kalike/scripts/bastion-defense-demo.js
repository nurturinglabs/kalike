/**
 * Bastion Defense Interactive Demo
 * Learn how soldiers used bastions to defend against enemies
 */

function initBastionDefense() {
    const container = document.getElementById('bastion-defense-container');
    if (!container) return;

    container.innerHTML = `
        <h3>🛡️ Defend the Bastion!</h3>
        <p>Enemy soldiers are approaching! Click on them to defend the fort from your bastion.</p>
        <canvas id="defense-canvas" width="800" height="500"></canvas>
        <div style="margin-top: 1rem; display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
            <div style="padding: 1rem; background: #fef3c7; border-radius: 0.5rem; flex: 1; min-width: 200px;">
                <strong>Enemies Stopped:</strong> <span id="enemies-stopped" style="color: #15803d; font-size: 1.5rem;">0</span>
            </div>
            <div style="padding: 1rem; background: #fee2e2; border-radius: 0.5rem; flex: 1; min-width: 200px;">
                <strong>Enemies Passed:</strong> <span id="enemies-passed" style="color: #991b1b; font-size: 1.5rem;">0</span>
            </div>
            <div style="padding: 1rem; background: #dbeafe; border-radius: 0.5rem; flex: 1; min-width: 200px;">
                <strong>Wave:</strong> <span id="wave-number" style="color: #1e40af; font-size: 1.5rem;">1</span>
            </div>
        </div>
        <div style="margin-top: 1rem;">
            <button id="start-defense" style="padding: 0.75rem 2rem; background: #15803d; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600;">Start Defense</button>
            <button id="pause-defense" style="padding: 0.75rem 2rem; background: #64748b; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600;" disabled>Pause</button>
            <button id="reset-defense" style="padding: 0.75rem 2rem; background: #991b1b; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600;">Reset</button>
        </div>
        <div id="defense-message" style="margin-top: 1rem; padding: 1rem; background: #e0f2fe; border-radius: 0.5rem; border-left: 4px solid: #0ea5e9;">
            <strong>Strategy Tip:</strong> Bastions were positioned at angles along fort walls, giving defenders a wide field of vision. Click on approaching enemies before they reach the fort wall!
        </div>
    `;

    const canvas = document.getElementById('defense-canvas');
    const ctx = canvas.getContext('2d');

    let gameState = {
        running: false,
        paused: false,
        wave: 1,
        enemiesStopped: 0,
        enemiesPassed: 0,
        enemies: [],
        arrows: [],
        lastSpawnTime: 0,
        spawnInterval: 2000, // ms between enemy spawns
        animationId: null
    };

    const bastion = {
        x: 50,
        y: canvas.height / 2 - 40,
        width: 60,
        height: 80,
        color: '#92400e'
    };

    const fortWall = {
        x: 0,
        y: 0,
        width: 20,
        height: canvas.height,
        color: '#78350f'
    };

    class Enemy {
        constructor(lane) {
            this.x = canvas.width;
            this.y = lane * (canvas.height / 3) + 50;
            this.width = 30;
            this.height = 40;
            this.speed = 0.5 + Math.random() * 0.5 + (gameState.wave * 0.1);
            this.alive = true;
            this.color = '#dc2626';
        }

        update() {
            if (this.alive) {
                this.x -= this.speed;

                // Check if reached the fort wall
                if (this.x <= fortWall.width) {
                    this.alive = false;
                    gameState.enemiesPassed++;
                    updateScore();
                    checkGameOver();
                }
            }
        }

        draw() {
            if (this.alive) {
                // Draw enemy (simple soldier shape)
                ctx.fillStyle = this.color;

                // Body
                ctx.fillRect(this.x, this.y, this.width, this.height);

                // Head
                ctx.fillStyle = '#fbbf24';
                ctx.beginPath();
                ctx.arc(this.x + this.width / 2, this.y - 10, 12, 0, Math.PI * 2);
                ctx.fill();

                // Shield
                ctx.fillStyle = '#44403c';
                ctx.fillRect(this.x - 5, this.y + 5, 8, 20);
            }
        }

        checkHit(clickX, clickY) {
            return clickX >= this.x && clickX <= this.x + this.width &&
                   clickY >= this.y - 15 && clickY <= this.y + this.height;
        }
    }

    class Arrow {
        constructor(targetX, targetY) {
            this.startX = bastion.x + bastion.width;
            this.startY = bastion.y + bastion.height / 2;
            this.x = this.startX;
            this.y = this.startY;
            this.targetX = targetX;
            this.targetY = targetY;

            // Calculate direction
            const dx = targetX - this.startX;
            const dy = targetY - this.startY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            this.vx = (dx / distance) * 8;
            this.vy = (dy / distance) * 8;

            this.active = true;
        }

        update() {
            if (this.active) {
                this.x += this.vx;
                this.y += this.vy;

                // Deactivate if off screen or reached target
                if (this.x > canvas.width || this.x < 0 ||
                    this.y > canvas.height || this.y < 0 ||
                    Math.abs(this.x - this.targetX) < 10 && Math.abs(this.y - this.targetY) < 10) {
                    this.active = false;
                }
            }
        }

        draw() {
            if (this.active) {
                ctx.strokeStyle = '#78350f';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(this.x - this.vx * 2, this.y - this.vy * 2);
                ctx.stroke();

                // Arrowhead
                ctx.fillStyle = '#92400e';
                ctx.beginPath();
                ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function drawScene() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw background
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw ground lanes (to show approach paths)
        ctx.strokeStyle = '#e7e5e4';
        ctx.lineWidth = 1;
        for (let i = 1; i < 3; i++) {
            const y = i * (canvas.height / 3);
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }

        // Draw fort wall
        ctx.fillStyle = fortWall.color;
        ctx.fillRect(fortWall.x, fortWall.y, fortWall.width, fortWall.height);

        // Draw bastion
        ctx.fillStyle = bastion.color;
        ctx.fillRect(bastion.x, bastion.y, bastion.width, bastion.height);

        // Bastion top (protruding part)
        ctx.fillStyle = '#78350f';
        ctx.fillRect(bastion.x + bastion.width, bastion.y + 10, 20, bastion.height - 20);

        // Draw defender on bastion
        ctx.fillStyle = '#15803d';
        ctx.fillRect(bastion.x + 15, bastion.y + 20, 20, 30);
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(bastion.x + 25, bastion.y + 15, 10, 0, Math.PI * 2);
        ctx.fill();

        // Draw enemies
        gameState.enemies.forEach(enemy => enemy.draw());

        // Draw arrows
        gameState.arrows.forEach(arrow => arrow.draw());
    }

    function spawnEnemy() {
        const lane = Math.floor(Math.random() * 3); // 3 lanes
        gameState.enemies.push(new Enemy(lane));
    }

    function gameLoop(timestamp) {
        if (!gameState.running || gameState.paused) return;

        // Spawn enemies at intervals
        if (timestamp - gameState.lastSpawnTime > gameState.spawnInterval) {
            spawnEnemy();
            gameState.lastSpawnTime = timestamp;
        }

        // Update enemies
        gameState.enemies.forEach(enemy => enemy.update());

        // Update arrows
        gameState.arrows.forEach(arrow => arrow.update());

        // Remove inactive arrows
        gameState.arrows = gameState.arrows.filter(arrow => arrow.active);

        // Draw everything
        drawScene();

        gameState.animationId = requestAnimationFrame(gameLoop);
    }

    function handleCanvasClick(event) {
        if (!gameState.running || gameState.paused) return;

        const rect = canvas.getBoundingClientRect();
        const clickX = event.clientX - rect.left;
        const clickY = event.clientY - rect.top;

        // Fire arrow
        gameState.arrows.push(new Arrow(clickX, clickY));

        // Check if hit any enemy
        let hitEnemy = false;
        gameState.enemies.forEach(enemy => {
            if (enemy.alive && enemy.checkHit(clickX, clickY)) {
                enemy.alive = false;
                gameState.enemiesStopped++;
                updateScore();
                hitEnemy = true;
                checkWaveProgress();
            }
        });

        // Visual feedback
        if (hitEnemy) {
            showMessage('🎯 Great shot! Enemy stopped!', '#15803d');
        }
    }

    function updateScore() {
        document.getElementById('enemies-stopped').textContent = gameState.enemiesStopped;
        document.getElementById('enemies-passed').textContent = gameState.enemiesPassed;
    }

    function checkWaveProgress() {
        // Advance wave every 10 enemies stopped
        if (gameState.enemiesStopped > 0 && gameState.enemiesStopped % 10 === 0) {
            gameState.wave++;
            document.getElementById('wave-number').textContent = gameState.wave;
            gameState.spawnInterval = Math.max(1000, gameState.spawnInterval - 100);
            showMessage(`🌊 Wave ${gameState.wave} incoming! Enemies are faster!`, '#1e40af');
        }
    }

    function checkGameOver() {
        if (gameState.enemiesPassed >= 10) {
            gameState.running = false;
            cancelAnimationFrame(gameState.animationId);
            showMessage(`⚔️ Fort breached! You stopped ${gameState.enemiesStopped} enemies across ${gameState.wave} waves. The 87 bastions of Golconda Fort working together could defend much longer!`, '#991b1b');
            document.getElementById('start-defense').disabled = true;
            document.getElementById('pause-defense').disabled = true;
        }
    }

    function showMessage(message, color) {
        const messageDiv = document.getElementById('defense-message');
        messageDiv.innerHTML = `<strong style="color: ${color}">${message}</strong>`;
    }

    function startGame() {
        if (!gameState.running) {
            gameState.running = true;
            gameState.paused = false;
            gameState.lastSpawnTime = performance.now();
            document.getElementById('start-defense').disabled = true;
            document.getElementById('pause-defense').disabled = false;
            showMessage('🛡️ Defense started! Click on enemies to shoot arrows!', '#15803d');
            requestAnimationFrame(gameLoop);
        }
    }

    function pauseGame() {
        gameState.paused = !gameState.paused;
        document.getElementById('pause-defense').textContent = gameState.paused ? 'Resume' : 'Pause';

        if (!gameState.paused) {
            gameState.lastSpawnTime = performance.now();
            requestAnimationFrame(gameLoop);
        }
    }

    function resetGame() {
        gameState = {
            running: false,
            paused: false,
            wave: 1,
            enemiesStopped: 0,
            enemiesPassed: 0,
            enemies: [],
            arrows: [],
            lastSpawnTime: 0,
            spawnInterval: 2000,
            animationId: null
        };

        updateScore();
        document.getElementById('wave-number').textContent = '1';
        document.getElementById('start-defense').disabled = false;
        document.getElementById('pause-defense').disabled = true;
        document.getElementById('pause-defense').textContent = 'Pause';
        showMessage('<strong>Strategy Tip:</strong> Bastions were positioned at angles along fort walls, giving defenders a wide field of vision. Click on approaching enemies before they reach the fort wall!', '#0ea5e9');
        drawScene();
    }

    // Event listeners
    document.getElementById('start-defense').addEventListener('click', startGame);
    document.getElementById('pause-defense').addEventListener('click', pauseGame);
    document.getElementById('reset-defense').addEventListener('click', resetGame);
    canvas.addEventListener('click', handleCanvasClick);

    // Initial draw
    drawScene();

    console.log('🛡️ Bastion Defense initialized');
}

// Make function globally available
window.initBastionDefense = initBastionDefense;

console.log('📜 Bastion Defense demo script loaded');
