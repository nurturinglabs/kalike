/**
 * Seed Sprouting Interactive Demo
 * Shows time-lapse of seed germination process
 */

class SeedSproutingDemo {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.canvas = null;
        this.ctx = null;
        this.animationId = null;
        this.day = 0;
        this.maxDays = 7;
        this.isRunning = false;
        this.seeds = [];
        this.selectedSeedType = 'chana';

        this.seedTypes = {
            'chana': { name: 'Chana (Chickpea)', color: '#d4a574', growthRate: 1, rootColor: '#f5f5dc' },
            'moong': { name: 'Moong (Green Gram)', color: '#86c06c', growthRate: 1.2, rootColor: '#e8f5e8' },
            'rajma': { name: 'Rajma (Kidney Bean)', color: '#8b4049', growthRate: 0.9, rootColor: '#fde8e9' },
            'wheat': { name: 'Wheat', color: '#d4a017', growthRate: 1.1, rootColor: '#fff8dc' }
        };
    }

    initialize() {
        this.createUI();
        this.setupCanvas();
        this.reset();
    }

    createUI() {
        this.container.innerHTML = `
            <div class="demo-container" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 2rem; border-radius: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.2);">
                <div style="background: white; border-radius: 16px; padding: 2rem;">
                    <h3 style="color: #667eea; margin-bottom: 1rem; text-align: center;">🌱 Seed Sprouting Experiment</h3>

                    <!-- Seed Selection -->
                    <div style="margin-bottom: 1.5rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #2d3748;">Choose a seed type:</label>
                        <select id="seed-type-selector" style="width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 1rem; background: white; cursor: pointer;">
                            <option value="chana">🫘 Chana (Chickpea)</option>
                            <option value="moong">🫛 Moong (Green Gram)</option>
                            <option value="rajma">🫘 Rajma (Kidney Bean)</option>
                            <option value="wheat">🌾 Wheat</option>
                        </select>
                    </div>

                    <!-- Canvas -->
                    <div style="background: #f7fafc; border-radius: 12px; padding: 1rem; margin-bottom: 1.5rem; border: 2px solid #e2e8f0;">
                        <canvas id="sprouting-canvas" width="600" height="400" style="display: block; width: 100%; border-radius: 8px;"></canvas>
                    </div>

                    <!-- Timeline Display -->
                    <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); padding: 1rem; border-radius: 12px; margin-bottom: 1.5rem; text-align: center; border: 2px solid #bae6fd;">
                        <div style="font-size: 2rem; font-weight: bold; color: #0369a1; margin-bottom: 0.5rem;">Day <span id="day-counter">0</span></div>
                        <div id="day-description" style="color: #075985; font-size: 1rem; line-height: 1.5;">Seeds soaked in water, waiting to sprout...</div>
                    </div>

                    <!-- Controls -->
                    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                        <button id="start-btn" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px rgba(16,185,129,0.3);">
                            ▶️ Start Growth
                        </button>
                        <button id="pause-btn" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px rgba(245,158,11,0.3); display: none;">
                            ⏸️ Pause
                        </button>
                        <button id="reset-btn" style="background: linear-gradient(135deg, #64748b 0%, #475569 100%); color: white; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px rgba(100,116,139,0.3);">
                            🔄 Reset
                        </button>
                    </div>

                    <!-- Info Box -->
                    <div style="margin-top: 1.5rem; padding: 1rem; background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); border-radius: 12px; border-left: 4px solid #f59e0b;">
                        <strong style="color: #92400e;">💡 Did you know?</strong>
                        <p style="margin: 0.5rem 0 0 0; color: #78350f; line-height: 1.6;">Seeds need water and warmth to sprout. The water softens the seed coat and activates the baby plant inside. The root always emerges first to anchor the plant!</p>
                    </div>
                </div>
            </div>
        `;

        this.setupEventListeners();
    }

    setupCanvas() {
        this.canvas = document.getElementById('sprouting-canvas');
        this.ctx = this.canvas.getContext('2d');
    }

    setupEventListeners() {
        document.getElementById('seed-type-selector').addEventListener('change', (e) => {
            this.selectedSeedType = e.target.value;
            this.reset();
        });

        document.getElementById('start-btn').addEventListener('click', () => this.start());
        document.getElementById('pause-btn').addEventListener('click', () => this.pause());
        document.getElementById('reset-btn').addEventListener('click', () => this.reset());
    }

    reset() {
        this.pause();
        this.day = 0;
        this.seeds = this.generateSeeds();
        document.getElementById('day-counter').textContent = '0';
        document.getElementById('day-description').textContent = 'Seeds soaked in water, waiting to sprout...';
        this.draw();
    }

    generateSeeds() {
        const seeds = [];
        const seedType = this.seedTypes[this.selectedSeedType];

        for (let i = 0; i < 5; i++) {
            seeds.push({
                x: 100 + i * 100,
                y: 200,
                size: 20,
                rootLength: 0,
                stemLength: 0,
                leaves: [],
                type: seedType
            });
        }
        return seeds;
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;

        document.getElementById('start-btn').style.display = 'none';
        document.getElementById('pause-btn').style.display = 'inline-block';

        this.animate();
    }

    pause() {
        this.isRunning = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }

        document.getElementById('start-btn').style.display = 'inline-block';
        document.getElementById('pause-btn').style.display = 'none';
    }

    animate() {
        if (!this.isRunning) return;

        // Increment day slowly (60 frames = 1 day)
        this.day += 0.016;

        if (this.day > this.maxDays) {
            this.pause();
            return;
        }

        this.updateSeeds();
        this.draw();
        this.updateDayDisplay();

        this.animationId = requestAnimationFrame(() => this.animate());
    }

    updateSeeds() {
        const currentDay = Math.floor(this.day);

        this.seeds.forEach((seed, index) => {
            const growthRate = seed.type.growthRate;
            const delay = index * 0.3; // Stagger the growth

            if (this.day > delay + 1) {
                // Day 1-2: Seed swells
                seed.size = 20 + Math.min((this.day - delay - 1) * 5, 10);
            }

            if (this.day > delay + 2) {
                // Day 2-4: Root grows
                const rootProgress = Math.min((this.day - delay - 2) / 2, 1);
                seed.rootLength = rootProgress * 80 * growthRate;
            }

            if (this.day > delay + 4) {
                // Day 4-6: Stem grows upward
                const stemProgress = Math.min((this.day - delay - 4) / 2, 1);
                seed.stemLength = stemProgress * 100 * growthRate;
            }

            if (this.day > delay + 5 && seed.leaves.length === 0) {
                // Day 5+: Leaves appear
                seed.leaves = [
                    { angle: -0.5, length: 0 },
                    { angle: 0.5, length: 0 }
                ];
            }

            if (seed.leaves.length > 0 && this.day > delay + 5) {
                const leafProgress = Math.min((this.day - delay - 5) / 1.5, 1);
                seed.leaves.forEach(leaf => {
                    leaf.length = leafProgress * 30 * growthRate;
                });
            }
        });
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#f7fafc';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw water line
        this.ctx.strokeStyle = '#60a5fa';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([5, 5]);
        this.ctx.beginPath();
        this.ctx.moveTo(0, 200);
        this.ctx.lineTo(this.canvas.width, 200);
        this.ctx.stroke();
        this.ctx.setLineDash([]);

        // Draw "Water Level" label
        this.ctx.fillStyle = '#3b82f6';
        this.ctx.font = '14px Inter, sans-serif';
        this.ctx.fillText('💧 Water Level', 10, 195);

        // Draw cloth/support
        this.ctx.fillStyle = '#e2e8f0';
        this.ctx.fillRect(50, 180, 500, 40);

        // Draw seeds
        this.seeds.forEach(seed => {
            // Draw root
            if (seed.rootLength > 0) {
                this.ctx.strokeStyle = seed.type.rootColor;
                this.ctx.lineWidth = 3;
                this.ctx.beginPath();
                this.ctx.moveTo(seed.x, seed.y);
                this.ctx.lineTo(seed.x, seed.y + seed.rootLength);
                this.ctx.stroke();

                // Root hairs
                for (let i = 0; i < seed.rootLength / 10; i++) {
                    const hairY = seed.y + i * 10;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(seed.x, hairY);
                    this.ctx.lineTo(seed.x - 5, hairY + 3);
                    this.ctx.moveTo(seed.x, hairY);
                    this.ctx.lineTo(seed.x + 5, hairY + 3);
                    this.ctx.stroke();
                }
            }

            // Draw seed
            this.ctx.fillStyle = seed.type.color;
            this.ctx.beginPath();
            this.ctx.arc(seed.x, seed.y, seed.size / 2, 0, Math.PI * 2);
            this.ctx.fill();

            // Seed highlight
            this.ctx.fillStyle = 'rgba(255,255,255,0.3)';
            this.ctx.beginPath();
            this.ctx.arc(seed.x - 3, seed.y - 3, seed.size / 6, 0, Math.PI * 2);
            this.ctx.fill();

            // Draw stem
            if (seed.stemLength > 0) {
                this.ctx.strokeStyle = '#86c06c';
                this.ctx.lineWidth = 4;
                this.ctx.beginPath();
                this.ctx.moveTo(seed.x, seed.y);
                this.ctx.lineTo(seed.x, seed.y - seed.stemLength);
                this.ctx.stroke();

                // Draw leaves
                seed.leaves.forEach(leaf => {
                    if (leaf.length > 0) {
                        const leafX = seed.x + Math.cos(leaf.angle) * leaf.length;
                        const leafY = seed.y - seed.stemLength + Math.sin(leaf.angle) * leaf.length * 0.5;

                        this.ctx.fillStyle = '#4ade80';
                        this.ctx.beginPath();
                        this.ctx.ellipse(leafX, leafY, leaf.length / 2, leaf.length / 3, leaf.angle, 0, Math.PI * 2);
                        this.ctx.fill();

                        // Leaf vein
                        this.ctx.strokeStyle = '#22c55e';
                        this.ctx.lineWidth = 1;
                        this.ctx.beginPath();
                        this.ctx.moveTo(seed.x, seed.y - seed.stemLength);
                        this.ctx.lineTo(leafX, leafY);
                        this.ctx.stroke();
                    }
                });
            }
        });
    }

    updateDayDisplay() {
        const currentDay = Math.floor(this.day);
        document.getElementById('day-counter').textContent = currentDay;

        const descriptions = {
            0: 'Seeds soaked in water, waiting to sprout...',
            1: 'Seeds are swelling as they absorb water!',
            2: 'Look! Tiny white roots are emerging from the seeds!',
            3: 'Roots are growing longer and developing root hairs!',
            4: 'The stem is starting to grow upward!',
            5: 'First leaves are appearing! The plant is growing!',
            6: 'Healthy seedlings with strong roots and leaves!',
            7: 'Fully sprouted! Ready to be planted in soil!'
        };

        document.getElementById('day-description').textContent =
            descriptions[currentDay] || descriptions[7];
    }
}

// Initialize demo when loaded
if (typeof window !== 'undefined') {
    window.SeedSproutingDemo = SeedSproutingDemo;
}
