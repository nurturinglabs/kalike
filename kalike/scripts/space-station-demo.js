/**
 * Space Station Interactive Demo
 * Experience floating objects in zero gravity
 */

function initSpaceStation() {
    const container = document.getElementById('space-station-container');
    if (!container) return;

    container.innerHTML = `
        <h3>🛸 Life in the Space Station</h3>
        <p>Click to add floating objects and experience zero gravity like Sunita Williams!</p>

        <div style="text-align: center; margin: 1.5rem 0;">
            <canvas id="station-canvas" width="700" height="500" style="border: 2px solid #cbd5e1; border-radius: 0.5rem; background: #1e293b; cursor: pointer;"></canvas>
        </div>

        <div style="display: flex; gap: 1rem; justify-content: center; margin: 1rem 0; flex-wrap: wrap;">
            <button id="add-food" style="padding: 0.75rem 1.5rem; background: #1e3a8a; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600;">🍎 Add Food</button>
            <button id="add-water" style="padding: 0.75rem 1.5rem; background: #0ea5e9; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600;">💧 Add Water Blob</button>
            <button id="add-book" style="padding: 0.75rem 1.5rem; background: #f59e0b; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600;">📚 Add Book</button>
            <button id="clear-station" style="padding: 0.75rem 1.5rem; background: #64748b; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600;">🗑️ Clear All</button>
        </div>

        <div style="padding: 1rem; background: #dbeafe; border-radius: 0.5rem; border-left: 4px solid #1e40af; margin-top: 1rem;">
            <strong>🚀 What Sunita Said:</strong>
            <p style="margin: 0.5rem 0 0 0;">"We could not sit at one place. We kept floating in the spaceship from one end to another. Water floated as blobs, food packets floated, and my hair kept standing all the time! To stay at one place, we had to strap ourselves there."</p>
        </div>
    `;

    const canvas = document.getElementById('station-canvas');
    const ctx = canvas.getContext('2d');

    let floatingObjects = [];
    let animationId = null;

    class FloatingObject {
        constructor(type, x, y) {
            this.type = type;
            this.x = x;
            this.y = y;
            this.vx = (Math.random() - 0.5) * 2; // Random horizontal velocity
            this.vy = (Math.random() - 0.5) * 2; // Random vertical velocity
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.1;
            this.size = this.getSize();
            this.emoji = this.getEmoji();
        }

        getSize() {
            switch(this.type) {
                case 'food': return 30;
                case 'water': return 25;
                case 'book': return 35;
                default: return 30;
            }
        }

        getEmoji() {
            switch(this.type) {
                case 'food': return ['🍎', '🍌', '🍊', '🥪', '🍕'][Math.floor(Math.random() * 5)];
                case 'water': return '💧';
                case 'book': return '📚';
                default: return '📦';
            }
        }

        update() {
            // Slow floating movement
            this.x += this.vx;
            this.y += this.vy;
            this.rotation += this.rotationSpeed;

            // Bounce off walls
            if (this.x < this.size || this.x > canvas.width - this.size) {
                this.vx = -this.vx;
            }
            if (this.y < this.size || this.y > canvas.height - this.size) {
                this.vy = -this.vy;
            }

            // Keep in bounds
            this.x = Math.max(this.size, Math.min(canvas.width - this.size, this.x));
            this.y = Math.max(this.size, Math.min(canvas.height - this.size, this.y));
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.font = `${this.size}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.emoji, 0, 0);
            ctx.restore();

            // Add slight glow for water blobs
            if (this.type === 'water') {
                ctx.save();
                ctx.globalAlpha = 0.3;
                ctx.fillStyle = '#3b82f6';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }
    }

    function drawStation() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Space station interior
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Windows showing space
        ctx.fillStyle = '#000';
        ctx.fillRect(20, 20, 120, 80);
        ctx.fillRect(canvas.width - 140, 20, 120, 80);

        // Stars through windows
        ctx.fillStyle = 'white';
        for (let i = 0; i < 20; i++) {
            ctx.beginPath();
            ctx.arc(30 + Math.random() * 100, 30 + Math.random() * 60, 1, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.arc(canvas.width - 130 + Math.random() * 100, 30 + Math.random() * 60, 1, 0, Math.PI * 2);
            ctx.fill();
        }

        // Station walls
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

        // Panels
        for (let i = 0; i < 5; i++) {
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 1;
            ctx.strokeRect(20, 120 + i * 70, 100, 60);
        }

        // Label
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 16px Arial';
        ctx.fillText('🛸 International Space Station', 20, canvas.height - 20);

        // Update and draw floating objects
        floatingObjects.forEach(obj => {
            obj.update();
            obj.draw();
        });
    }

    function animate() {
        drawStation();
        animationId = requestAnimationFrame(animate);
    }

    function addObject(type) {
        const x = canvas.width / 2 + (Math.random() - 0.5) * 200;
        const y = canvas.height / 2 + (Math.random() - 0.5) * 200;
        floatingObjects.push(new FloatingObject(type, x, y));

        // Limit number of objects
        if (floatingObjects.length > 20) {
            floatingObjects.shift();
        }
    }

    function clearAll() {
        floatingObjects = [];
    }

    // Event listeners
    document.getElementById('add-food').addEventListener('click', () => addObject('food'));
    document.getElementById('add-water').addEventListener('click', () => addObject('water'));
    document.getElementById('add-book').addEventListener('click', () => addObject('book'));
    document.getElementById('clear-station').addEventListener('click', clearAll);

    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const types = ['food', 'water', 'book'];
        const type = types[Math.floor(Math.random() * types.length)];

        floatingObjects.push(new FloatingObject(type, x, y));
    });

    // Start animation
    animate();

    // Add initial objects
    addObject('food');
    addObject('water');
    addObject('book');

    console.log('🛸 Space Station initialized');
}

// Make function globally available
window.initSpaceStation = initSpaceStation;

console.log('📜 Space Station demo script loaded');
