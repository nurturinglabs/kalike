/**
 * Seed Dispersal Interactive Demo
 * Shows different methods of seed dispersal
 */

class SeedDispersalDemo {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.canvas = null;
        this.ctx = null;
        this.animationId = null;
        this.dispersalType = 'wind';
        this.seeds = [];
        this.isRunning = false;
        this.time = 0;

        this.dispersalMethods = {
            'wind': {
                name: 'Wind Dispersal',
                icon: '🌬️',
                description: 'Seeds with wings or parachutes float on the breeze',
                examples: 'Dandelion, Maple, Drumstick',
                color: '#60a5fa'
            },
            'water': {
                name: 'Water Dispersal',
                icon: '💦',
                description: 'Seeds float on water and travel long distances',
                examples: 'Coconut, Water Lily, Lotus',
                color: '#06b6d4'
            },
            'animal': {
                name: 'Animal Dispersal',
                icon: '🐿️',
                description: 'Seeds stick to fur or are eaten by animals',
                examples: 'Burdock, Burrs, Berries',
                color: '#f59e0b'
            },
            'explosive': {
                name: 'Explosive Dispersal',
                icon: '💥',
                description: 'Pods burst open and shoot seeds out',
                examples: 'Balsam, Touch-me-not, Pea pods',
                color: '#ef4444'
            }
        };
    }

    initialize() {
        this.createUI();
        this.setupCanvas();
        this.reset();
    }

    createUI() {
        this.container.innerHTML = `
            <div class="demo-container" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 2rem; border-radius: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.2);">
                <div style="background: white; border-radius: 16px; padding: 2rem;">
                    <h3 style="color: #10b981; margin-bottom: 1rem; text-align: center;">🌬️ Seed Dispersal Methods</h3>

                    <!-- Dispersal Method Selection -->
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
                        <button class="dispersal-btn" data-type="wind" style="background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); border: 3px solid #60a5fa; padding: 1rem; border-radius: 12px; cursor: pointer; transition: all 0.3s;">
                            <div style="font-size: 2rem; margin-bottom: 0.5rem;">🌬️</div>
                            <div style="font-weight: 600; color: #1e40af;">Wind</div>
                        </button>
                        <button class="dispersal-btn" data-type="water" style="background: linear-gradient(135deg, #cffafe 0%, #a5f3fc 100%); border: 3px solid transparent; padding: 1rem; border-radius: 12px; cursor: pointer; transition: all 0.3s;">
                            <div style="font-size: 2rem; margin-bottom: 0.5rem;">💦</div>
                            <div style="font-weight: 600; color: #0e7490;">Water</div>
                        </button>
                        <button class="dispersal-btn" data-type="animal" style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); border: 3px solid transparent; padding: 1rem; border-radius: 12px; cursor: pointer; transition: all 0.3s;">
                            <div style="font-size: 2rem; margin-bottom: 0.5rem;">🐿️</div>
                            <div style="font-weight: 600; color: #92400e;">Animal</div>
                        </button>
                        <button class="dispersal-btn" data-type="explosive" style="background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%); border: 3px solid transparent; padding: 1rem; border-radius: 12px; cursor: pointer; transition: all 0.3s;">
                            <div style="font-size: 2rem; margin-bottom: 0.5rem;">💥</div>
                            <div style="font-weight: 600; color: #991b1b;">Explosive</div>
                        </button>
                    </div>

                    <!-- Info Display -->
                    <div id="dispersal-info" style="background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); padding: 1.5rem; border-radius: 12px; margin-bottom: 1.5rem; border: 2px solid #60a5fa;">
                        <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🌬️ <strong>Wind Dispersal</strong></div>
                        <p style="margin: 0.5rem 0; color: #1e3a8a;">Seeds with wings or parachutes float on the breeze</p>
                        <p style="margin: 0; color: #475569; font-size: 0.9rem;"><strong>Examples:</strong> Dandelion, Maple, Drumstick</p>
                    </div>

                    <!-- Canvas -->
                    <div style="background: #f0f9ff; border-radius: 12px; padding: 1rem; margin-bottom: 1.5rem; border: 2px solid #e0f2fe; position: relative; overflow: hidden;">
                        <canvas id="dispersal-canvas" width="600" height="400" style="display: block; width: 100%; border-radius: 8px;"></canvas>
                    </div>

                    <!-- Controls -->
                    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                        <button id="dispersal-start-btn" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px rgba(16,185,129,0.3);">
                            ▶️ Start Dispersal
                        </button>
                        <button id="dispersal-reset-btn" style="background: linear-gradient(135deg, #64748b 0%, #475569 100%); color: white; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px rgba(100,116,139,0.3);">
                            🔄 Reset
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.setupEventListeners();
    }

    setupCanvas() {
        this.canvas = document.getElementById('dispersal-canvas');
        this.ctx = this.canvas.getContext('2d');
    }

    setupEventListeners() {
        // Dispersal method buttons
        document.querySelectorAll('.dispersal-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const button = e.currentTarget;
                const type = button.getAttribute('data-type');
                this.selectDispersalType(type);

                // Update button styles
                document.querySelectorAll('.dispersal-btn').forEach(b => {
                    b.style.border = '3px solid transparent';
                });
                button.style.border = `3px solid ${this.dispersalMethods[type].color}`;
            });
        });

        document.getElementById('dispersal-start-btn').addEventListener('click', () => this.start());
        document.getElementById('dispersal-reset-btn').addEventListener('click', () => this.reset());
    }

    selectDispersalType(type) {
        this.dispersalType = type;
        this.updateInfo();
        this.reset();
    }

    updateInfo() {
        const method = this.dispersalMethods[this.dispersalType];
        const infoDiv = document.getElementById('dispersal-info');

        const colorMap = {
            'wind': { bg: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)', border: '#60a5fa', text: '#1e3a8a' },
            'water': { bg: 'linear-gradient(135deg, #cffafe 0%, #a5f3fc 100%)', border: '#06b6d4', text: '#164e63' },
            'animal': { bg: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', border: '#f59e0b', text: '#78350f' },
            'explosive': { bg: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)', border: '#ef4444', text: '#7f1d1d' }
        };

        const colors = colorMap[this.dispersalType];

        infoDiv.style.background = colors.bg;
        infoDiv.style.borderColor = colors.border;
        infoDiv.innerHTML = `
            <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">${method.icon} <strong>${method.name}</strong></div>
            <p style="margin: 0.5rem 0; color: ${colors.text};">${method.description}</p>
            <p style="margin: 0; color: #475569; font-size: 0.9rem;"><strong>Examples:</strong> ${method.examples}</p>
        `;
    }

    reset() {
        this.pause();
        this.time = 0;
        this.seeds = this.generateSeeds();
        this.draw();
    }

    generateSeeds() {
        const seeds = [];
        const method = this.dispersalType;

        if (method === 'wind') {
            // Multiple dandelion seeds
            for (let i = 0; i < 8; i++) {
                seeds.push({
                    x: 100,
                    y: 200,
                    vx: Math.random() * 2 + 1,
                    vy: -Math.random() * 2 - 1,
                    rotation: 0,
                    rotationSpeed: Math.random() * 0.1 + 0.05
                });
            }
        } else if (method === 'water') {
            // Coconuts floating
            for (let i = 0; i < 3; i++) {
                seeds.push({
                    x: 50 + i * 50,
                    y: 200 + Math.sin(i) * 10,
                    vx: 1.5,
                    vy: 0,
                    bobPhase: i * Math.PI / 2
                });
            }
        } else if (method === 'animal') {
            // Seeds on animal path
            seeds.push({
                animalX: -50,
                animalY: 200,
                attachedSeeds: [
                    { offsetX: 10, offsetY: -20 },
                    { offsetX: -15, offsetY: -15 },
                    { offsetX: 20, offsetY: -10 }
                ]
            });
        } else if (method === 'explosive') {
            // Pod at center, seeds explode outward
            seeds.push({
                podX: 300,
                podY: 200,
                exploded: false,
                particles: []
            });
        }

        return seeds;
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.animate();
    }

    pause() {
        this.isRunning = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }

    animate() {
        if (!this.isRunning) return;

        this.time += 0.016;
        this.updateSeeds();
        this.draw();

        // Auto-reset after animation completes
        if (this.time > 10 && this.dispersalType !== 'explosive') {
            this.reset();
        } else if (this.dispersalType === 'explosive' && this.time > 5 && this.seeds[0].particles.length > 0) {
            const allOffScreen = this.seeds[0].particles.every(p =>
                p.x < 0 || p.x > this.canvas.width || p.y < 0 || p.y > this.canvas.height
            );
            if (allOffScreen) {
                setTimeout(() => this.reset(), 1000);
            }
        }

        this.animationId = requestAnimationFrame(() => this.animate());
    }

    updateSeeds() {
        if (this.dispersalType === 'wind') {
            this.seeds.forEach(seed => {
                seed.x += seed.vx;
                seed.y += seed.vy + Math.sin(this.time * 2) * 0.5; // Floating motion
                seed.rotation += seed.rotationSpeed;
            });
        } else if (this.dispersalType === 'water') {
            this.seeds.forEach(seed => {
                seed.x += seed.vx;
                seed.y = 200 + Math.sin(this.time * 2 + seed.bobPhase) * 15; // Bobbing motion
            });
        } else if (this.dispersalType === 'animal') {
            const seed = this.seeds[0];
            seed.animalX += 2;
            seed.animalY = 200 + Math.sin(this.time * 4) * 5; // Walking bounce
        } else if (this.dispersalType === 'explosive') {
            const seed = this.seeds[0];
            if (!seed.exploded && this.time > 1) {
                seed.exploded = true;
                // Create explosion particles
                for (let i = 0; i < 12; i++) {
                    const angle = (Math.PI * 2 * i) / 12;
                    seed.particles.push({
                        x: seed.podX,
                        y: seed.podY,
                        vx: Math.cos(angle) * (Math.random() * 3 + 2),
                        vy: Math.sin(angle) * (Math.random() * 3 + 2),
                        rotation: 0
                    });
                }
            }

            if (seed.exploded) {
                seed.particles.forEach(p => {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.vy += 0.1; // Gravity
                    p.rotation += 0.1;
                });
            }
        }
    }

    draw() {
        // Clear canvas with sky gradient
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#e0f2fe');
        gradient.addColorStop(1, '#f0f9ff');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw environment based on dispersal type
        if (this.dispersalType === 'wind') {
            this.drawWindEnvironment();
            this.drawWindSeeds();
        } else if (this.dispersalType === 'water') {
            this.drawWaterEnvironment();
            this.drawWaterSeeds();
        } else if (this.dispersalType === 'animal') {
            this.drawAnimalEnvironment();
            this.drawAnimalSeeds();
        } else if (this.dispersalType === 'explosive') {
            this.drawExplosiveEnvironment();
            this.drawExplosiveSeeds();
        }
    }

    drawWindEnvironment() {
        // Ground
        this.ctx.fillStyle = '#86c06c';
        this.ctx.fillRect(0, 350, this.canvas.width, 50);

        // Plant stem
        this.ctx.strokeStyle = '#4ade80';
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.moveTo(100, 350);
        this.ctx.lineTo(100, 200);
        this.ctx.stroke();

        // Wind lines
        this.ctx.strokeStyle = 'rgba(96, 165, 250, 0.3)';
        this.ctx.lineWidth = 2;
        for (let i = 0; i < 5; i++) {
            const y = 50 + i * 50;
            const offset = Math.sin(this.time * 2 + i) * 20;
            this.ctx.beginPath();
            this.ctx.moveTo(150 + offset, y);
            this.ctx.lineTo(250 + offset, y);
            this.ctx.stroke();
        }
    }

    drawWindSeeds() {
        this.seeds.forEach(seed => {
            this.ctx.save();
            this.ctx.translate(seed.x, seed.y);
            this.ctx.rotate(seed.rotation);

            // Parachute (dandelion style)
            this.ctx.strokeStyle = '#e5e7eb';
            this.ctx.lineWidth = 1;
            for (let i = 0; i < 8; i++) {
                const angle = (Math.PI * 2 * i) / 8;
                this.ctx.beginPath();
                this.ctx.moveTo(0, 0);
                this.ctx.lineTo(Math.cos(angle) * 10, Math.sin(angle) * 10 - 5);
                this.ctx.stroke();
            }

            // Seed
            this.ctx.fillStyle = '#78350f';
            this.ctx.fillRect(-2, 8, 4, 6);

            this.ctx.restore();
        });
    }

    drawWaterEnvironment() {
        // Water
        this.ctx.fillStyle = '#67e8f9';
        this.ctx.fillRect(0, 200, this.canvas.width, 200);

        // Waves
        this.ctx.strokeStyle = '#06b6d4';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        for (let x = 0; x < this.canvas.width; x += 10) {
            const y = 200 + Math.sin((x + this.time * 50) / 20) * 5;
            if (x === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }
        this.ctx.stroke();

        // Sky reflection
        this.ctx.fillStyle = 'rgba(224, 242, 254, 0.3)';
        this.ctx.fillRect(0, 200, this.canvas.width, 50);
    }

    drawWaterSeeds() {
        this.seeds.forEach(seed => {
            // Coconut
            this.ctx.fillStyle = '#78350f';
            this.ctx.beginPath();
            this.ctx.ellipse(seed.x, seed.y, 20, 15, 0, 0, Math.PI * 2);
            this.ctx.fill();

            // Coconut fiber texture
            this.ctx.strokeStyle = '#92400e';
            this.ctx.lineWidth = 1;
            for (let i = 0; i < 3; i++) {
                this.ctx.beginPath();
                this.ctx.arc(seed.x, seed.y, 15 - i * 3, 0, Math.PI * 2);
                this.ctx.stroke();
            }

            // Reflection in water
            this.ctx.fillStyle = 'rgba(120, 53, 15, 0.3)';
            this.ctx.beginPath();
            this.ctx.ellipse(seed.x, seed.y + 30, 15, 8, 0, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    drawAnimalEnvironment() {
        // Ground
        this.ctx.fillStyle = '#86c06c';
        this.ctx.fillRect(0, 250, this.canvas.width, 150);

        // Path
        this.ctx.fillStyle = '#d4a574';
        this.ctx.fillRect(0, 280, this.canvas.width, 40);

        // Grass
        this.ctx.strokeStyle = '#4ade80';
        this.ctx.lineWidth = 2;
        for (let i = 0; i < 20; i++) {
            const x = i * 30 + Math.sin(this.time + i) * 5;
            this.ctx.beginPath();
            this.ctx.moveTo(x, 250);
            this.ctx.lineTo(x - 3, 240);
            this.ctx.stroke();
        }
    }

    drawAnimalSeeds() {
        const seed = this.seeds[0];

        // Draw squirrel/animal
        this.ctx.save();
        this.ctx.translate(seed.animalX, seed.animalY);

        // Body
        this.ctx.fillStyle = '#8b4513';
        this.ctx.beginPath();
        this.ctx.ellipse(0, 0, 25, 20, 0, 0, Math.PI * 2);
        this.ctx.fill();

        // Head
        this.ctx.beginPath();
        this.ctx.arc(-15, -10, 12, 0, Math.PI * 2);
        this.ctx.fill();

        // Ears
        this.ctx.beginPath();
        this.ctx.arc(-20, -18, 6, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.arc(-10, -18, 6, 0, Math.PI * 2);
        this.ctx.fill();

        // Tail
        this.ctx.strokeStyle = '#8b4513';
        this.ctx.lineWidth = 8;
        this.ctx.beginPath();
        this.ctx.moveTo(20, -5);
        this.ctx.quadraticCurveTo(35, -15, 40, -25);
        this.ctx.stroke();

        // Attached seeds (burrs)
        seed.attachedSeeds.forEach(offset => {
            this.ctx.fillStyle = '#713f12';
            this.ctx.beginPath();
            this.ctx.arc(offset.offsetX, offset.offsetY, 4, 0, Math.PI * 2);
            this.ctx.fill();

            // Hooks
            this.ctx.strokeStyle = '#92400e';
            this.ctx.lineWidth = 1;
            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI * 2 * i) / 6;
                this.ctx.beginPath();
                this.ctx.moveTo(offset.offsetX + Math.cos(angle) * 3, offset.offsetY + Math.sin(angle) * 3);
                this.ctx.lineTo(offset.offsetX + Math.cos(angle) * 6, offset.offsetY + Math.sin(angle) * 6);
                this.ctx.stroke();
            }
        });

        this.ctx.restore();
    }

    drawExplosiveEnvironment() {
        // Ground
        this.ctx.fillStyle = '#86c06c';
        this.ctx.fillRect(0, 300, this.canvas.width, 100);

        // Plant stem
        this.ctx.strokeStyle = '#4ade80';
        this.ctx.lineWidth = 4;
        this.ctx.beginPath();
        this.ctx.moveTo(300, 300);
        this.ctx.lineTo(300, 220);
        this.ctx.stroke();
    }

    drawExplosiveSeeds() {
        const seed = this.seeds[0];

        if (!seed.exploded) {
            // Draw intact pod
            this.ctx.fillStyle = '#86c06c';
            this.ctx.beginPath();
            this.ctx.ellipse(seed.podX, seed.podY, 15, 25, 0, 0, Math.PI * 2);
            this.ctx.fill();

            // Pod details
            this.ctx.strokeStyle = '#4ade80';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.moveTo(seed.podX, seed.podY - 20);
            this.ctx.lineTo(seed.podX, seed.podY + 20);
            this.ctx.stroke();

            // Pulsing effect before explosion
            if (this.time > 0.5) {
                const pulse = Math.sin(this.time * 10) * 3;
                this.ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)';
                this.ctx.lineWidth = 3;
                this.ctx.beginPath();
                this.ctx.ellipse(seed.podX, seed.podY, 15 + pulse, 25 + pulse, 0, 0, Math.PI * 2);
                this.ctx.stroke();
            }
        } else {
            // Draw explosion particles
            seed.particles.forEach(p => {
                this.ctx.save();
                this.ctx.translate(p.x, p.y);
                this.ctx.rotate(p.rotation);

                // Seed
                this.ctx.fillStyle = '#78350f';
                this.ctx.fillRect(-3, -4, 6, 8);

                this.ctx.restore();
            });

            // Explosion flash at the beginning
            if (this.time < 1.2) {
                const alpha = 1 - (this.time - 1) / 0.2;
                this.ctx.fillStyle = `rgba(251, 191, 36, ${alpha * 0.5})`;
                this.ctx.beginPath();
                this.ctx.arc(seed.podX, seed.podY, 40, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }
    }
}

// Initialize demo when loaded
if (typeof window !== 'undefined') {
    window.SeedDispersalDemo = SeedDispersalDemo;
}
