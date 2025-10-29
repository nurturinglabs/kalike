/**
 * Plant Growth Simulator
 * Control environmental factors to grow a healthy plant
 */

class PlantGrowthSimulator {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.canvas = null;
        this.ctx = null;
        this.animationId = null;

        // Environmental factors
        this.water = 50;
        this.sunlight = 50;
        this.temperature = 25; // Celsius

        // Plant state
        this.plantHealth = 100;
        this.plantSize = 0;
        this.rootLength = 0;
        this.stemHeight = 0;
        this.leafCount = 0;
        this.leaves = [];
        this.flowers = [];

        // Growth stages
        this.stage = 'seed'; // seed, sprout, seedling, young, mature, flowering
        this.day = 0;
        this.isGrowing = false;
        this.growthSpeed = 1;

        // Optimal conditions
        this.optimalWater = 60;
        this.optimalSunlight = 70;
        this.optimalTemp = 25;
    }

    initialize() {
        this.createUI();
        this.setupCanvas();
        this.reset();
        this.startGrowthCycle();
    }

    createUI() {
        this.container.innerHTML = `
            <div class="demo-container" style="background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%); padding: 2rem; border-radius: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.2);">
                <div style="background: white; border-radius: 16px; padding: 2rem;">
                    <h3 style="color: #8b5cf6; margin-bottom: 1rem; text-align: center;">🌿 Plant Growth Simulator</h3>
                    <p style="text-align: center; color: #64748b; margin-bottom: 1.5rem;">
                        Control water, sunlight, and temperature to grow a healthy plant!
                    </p>

                    <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 2rem;">
                        <!-- Controls Panel -->
                        <div>
                            <h4 style="color: #6d28d9; margin-bottom: 1rem;">Environmental Controls</h4>

                            <!-- Water Control -->
                            <div style="margin-bottom: 1.5rem;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                    <label style="font-weight: 600; color: #2d3748;">💧 Water</label>
                                    <span id="water-value" style="color: #06b6d4; font-weight: 600;">50%</span>
                                </div>
                                <input type="range" id="water-slider" min="0" max="100" value="50"
                                       style="width: 100%; cursor: pointer; accent-color: #06b6d4;">
                                <div style="font-size: 0.8rem; color: #64748b; margin-top: 0.25rem;">Optimal: ~60%</div>
                            </div>

                            <!-- Sunlight Control -->
                            <div style="margin-bottom: 1.5rem;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                    <label style="font-weight: 600; color: #2d3748;">☀️ Sunlight</label>
                                    <span id="sunlight-value" style="color: #f59e0b; font-weight: 600;">50%</span>
                                </div>
                                <input type="range" id="sunlight-slider" min="0" max="100" value="50"
                                       style="width: 100%; cursor: pointer; accent-color: #f59e0b;">
                                <div style="font-size: 0.8rem; color: #64748b; margin-top: 0.25rem;">Optimal: ~70%</div>
                            </div>

                            <!-- Temperature Control -->
                            <div style="margin-bottom: 1.5rem;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                    <label style="font-weight: 600; color: #2d3748;">🌡️ Temperature</label>
                                    <span id="temp-value" style="color: #ef4444; font-weight: 600;">25°C</span>
                                </div>
                                <input type="range" id="temp-slider" min="5" max="45" value="25"
                                       style="width: 100%; cursor: pointer; accent-color: #ef4444;">
                                <div style="font-size: 0.8rem; color: #64748b; margin-top: 0.25rem;">Optimal: ~25°C</div>
                            </div>

                            <!-- Plant Stats -->
                            <div style="background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%); padding: 1rem; border-radius: 12px; margin-bottom: 1rem;">
                                <h5 style="color: #6d28d9; margin-bottom: 0.75rem;">📊 Plant Stats</h5>
                                <div style="margin-bottom: 0.5rem;">
                                    <strong>Health:</strong> <span id="health-value" style="color: #10b981;">100%</span>
                                </div>
                                <div style="margin-bottom: 0.5rem;">
                                    <strong>Stage:</strong> <span id="stage-value" style="color: #8b5cf6;">Seed</span>
                                </div>
                                <div>
                                    <strong>Day:</strong> <span id="day-value" style="color: #64748b;">0</span>
                                </div>
                            </div>

                            <!-- Growth Speed -->
                            <div style="margin-bottom: 1rem;">
                                <label style="font-weight: 600; color: #2d3748; display: block; margin-bottom: 0.5rem;">⏱️ Growth Speed</label>
                                <select id="speed-selector" style="width: 100%; padding: 0.5rem; border: 2px solid #e2e8f0; border-radius: 8px; background: white; cursor: pointer;">
                                    <option value="0.5">0.5x Slow</option>
                                    <option value="1" selected>1x Normal</option>
                                    <option value="2">2x Fast</option>
                                    <option value="5">5x Very Fast</option>
                                </select>
                            </div>

                            <!-- Controls -->
                            <div style="display: flex; gap: 0.5rem; flex-direction: column;">
                                <button id="play-pause-btn" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 0.75rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
                                    ⏸️ Pause
                                </button>
                                <button id="reset-sim-btn" style="background: linear-gradient(135deg, #64748b 0%, #475569 100%); color: white; padding: 0.75rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
                                    🔄 Reset
                                </button>
                            </div>
                        </div>

                        <!-- Plant Display -->
                        <div>
                            <div style="background: linear-gradient(180deg, #dbeafe 0%, #86c06c 50%, #78350f 100%); border-radius: 12px; padding: 1rem; border: 2px solid #e2e8f0; position: relative;">
                                <canvas id="plant-canvas" width="500" height="500" style="display: block; width: 100%; border-radius: 8px;"></canvas>
                            </div>

                            <!-- Status Messages -->
                            <div id="status-message" style="margin-top: 1rem; padding: 1rem; border-radius: 12px; text-align: center; font-weight: 600;">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.setupEventListeners();
    }

    setupCanvas() {
        this.canvas = document.getElementById('plant-canvas');
        this.ctx = this.canvas.getContext('2d');
    }

    setupEventListeners() {
        document.getElementById('water-slider').addEventListener('input', (e) => {
            this.water = parseInt(e.target.value);
            document.getElementById('water-value').textContent = `${this.water}%`;
        });

        document.getElementById('sunlight-slider').addEventListener('input', (e) => {
            this.sunlight = parseInt(e.target.value);
            document.getElementById('sunlight-value').textContent = `${this.sunlight}%`;
        });

        document.getElementById('temp-slider').addEventListener('input', (e) => {
            this.temperature = parseInt(e.target.value);
            document.getElementById('temp-value').textContent = `${this.temperature}°C`;
        });

        document.getElementById('speed-selector').addEventListener('change', (e) => {
            this.growthSpeed = parseFloat(e.target.value);
        });

        document.getElementById('play-pause-btn').addEventListener('click', () => this.toggleGrowth());
        document.getElementById('reset-sim-btn').addEventListener('click', () => this.reset());
    }

    reset() {
        this.plantHealth = 100;
        this.plantSize = 0;
        this.rootLength = 0;
        this.stemHeight = 0;
        this.leafCount = 0;
        this.leaves = [];
        this.flowers = [];
        this.stage = 'seed';
        this.day = 0;
        this.water = 50;
        this.sunlight = 50;
        this.temperature = 25;

        document.getElementById('water-slider').value = 50;
        document.getElementById('sunlight-slider').value = 50;
        document.getElementById('temp-slider').value = 25;
        document.getElementById('water-value').textContent = '50%';
        document.getElementById('sunlight-value').textContent = '50%';
        document.getElementById('temp-value').textContent = '25°C';

        this.updateStats();
        this.draw();
    }

    toggleGrowth() {
        this.isGrowing = !this.isGrowing;
        const btn = document.getElementById('play-pause-btn');

        if (this.isGrowing) {
            btn.innerHTML = '⏸️ Pause';
            btn.style.background = 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
        } else {
            btn.innerHTML = '▶️ Play';
            btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        }
    }

    startGrowthCycle() {
        this.animate();
    }

    animate() {
        if (this.isGrowing) {
            this.updatePlant();
        }

        this.draw();
        this.updateStats();
        this.updateStatusMessage();

        requestAnimationFrame(() => this.animate());
    }

    updatePlant() {
        // Increment day based on growth speed
        this.day += 0.016 * this.growthSpeed;

        // Calculate health based on environmental factors
        let healthChange = 0;

        // Water factor
        const waterDiff = Math.abs(this.water - this.optimalWater);
        if (this.water < 20 || this.water > 90) {
            healthChange -= 0.2;
        } else {
            healthChange += (1 - waterDiff / 100) * 0.1;
        }

        // Sunlight factor
        const sunlightDiff = Math.abs(this.sunlight - this.optimalSunlight);
        if (this.sunlight < 20) {
            healthChange -= 0.15;
        } else {
            healthChange += (1 - sunlightDiff / 100) * 0.1;
        }

        // Temperature factor
        const tempDiff = Math.abs(this.temperature - this.optimalTemp);
        if (this.temperature < 10 || this.temperature > 35) {
            healthChange -= 0.3;
        } else {
            healthChange += (1 - tempDiff / 20) * 0.05;
        }

        this.plantHealth = Math.max(0, Math.min(100, this.plantHealth + healthChange * this.growthSpeed));

        // Stop growth if plant dies
        if (this.plantHealth <= 0) {
            this.isGrowing = false;
            document.getElementById('play-pause-btn').innerHTML = '☠️ Plant Died';
            return;
        }

        // Growth only happens with good health
        if (this.plantHealth < 30) return;

        const growthRate = (this.plantHealth / 100) * 0.5;

        // Update growth stages
        if (this.day > 2 && this.stage === 'seed') {
            this.stage = 'sprout';
            this.rootLength = 10;
        }

        if (this.day > 5 && this.stage === 'sprout') {
            this.stage = 'seedling';
            this.leaves.push({ angle: -0.5, length: 0 }, { angle: 0.5, length: 0 });
        }

        if (this.day > 10 && this.stage === 'seedling') {
            this.stage = 'young';
        }

        if (this.day > 20 && this.stage === 'young') {
            this.stage = 'mature';
        }

        if (this.day > 30 && this.stage === 'mature' && this.plantHealth > 70) {
            this.stage = 'flowering';
        }

        // Grow root
        if (this.stage !== 'seed' && this.rootLength < 100) {
            this.rootLength += growthRate * 0.8;
        }

        // Grow stem
        if (this.stage !== 'seed' && this.stemHeight < 200) {
            this.stemHeight += growthRate * 0.6;
        }

        // Grow leaves
        if (this.leaves.length > 0) {
            this.leaves.forEach(leaf => {
                if (leaf.length < 40) {
                    leaf.length += growthRate * 0.4;
                }
            });

            // Add more leaves as plant grows
            if (this.day > 15 && this.leaves.length < 6 && Math.random() < 0.01) {
                this.leaves.push({
                    angle: (Math.random() - 0.5) * Math.PI,
                    length: 0,
                    height: this.stemHeight * (0.3 + Math.random() * 0.4)
                });
            }
        }

        // Add flowers
        if (this.stage === 'flowering' && this.flowers.length < 3 && Math.random() < 0.01) {
            this.flowers.push({
                x: (Math.random() - 0.5) * 40,
                y: -this.stemHeight + (Math.random() * 50),
                size: 0,
                color: ['#f43f5e', '#ec4899', '#f59e0b', '#fbbf24'][Math.floor(Math.random() * 4)]
            });
        }

        // Grow flowers
        this.flowers.forEach(flower => {
            if (flower.size < 15) {
                flower.size += growthRate * 0.3;
            }
        });
    }

    draw() {
        // Sky gradient
        const skyGradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height * 0.6);
        const skyIntensity = this.sunlight / 100;
        skyGradient.addColorStop(0, `rgba(135, 206, 250, ${0.3 + skyIntensity * 0.7})`);
        skyGradient.addColorStop(1, `rgba(224, 242, 254, ${0.5 + skyIntensity * 0.5})`);
        this.ctx.fillStyle = skyGradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height * 0.6);

        // Draw sun
        const sunSize = 30 + (this.sunlight / 100) * 20;
        const sunOpacity = this.sunlight / 100;
        this.ctx.fillStyle = `rgba(251, 191, 36, ${sunOpacity})`;
        this.ctx.beginPath();
        this.ctx.arc(this.canvas.width - 60, 60, sunSize, 0, Math.PI * 2);
        this.ctx.fill();

        // Ground
        const groundGradient = this.ctx.createLinearGradient(0, this.canvas.height * 0.6, 0, this.canvas.height);
        const moisture = this.water / 100;
        groundGradient.addColorStop(0, `rgb(${134 - moisture * 40}, ${192 - moisture * 60}, ${108 - moisture * 40})`);
        groundGradient.addColorStop(1, `rgb(${120 - moisture * 50}, ${83 - moisture * 30}, ${15})`);
        this.ctx.fillStyle = groundGradient;
        this.ctx.fillRect(0, this.canvas.height * 0.6, this.canvas.width, this.canvas.height * 0.4);

        // Ground line
        this.ctx.strokeStyle = '#78350f';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.canvas.height * 0.6);
        this.ctx.lineTo(this.canvas.width, this.canvas.height * 0.6);
        this.ctx.stroke();

        // Draw plant centered
        const centerX = this.canvas.width / 2;
        const groundY = this.canvas.height * 0.6;

        // Draw roots underground
        if (this.rootLength > 0) {
            this.ctx.strokeStyle = '#fef3c7';
            this.ctx.lineWidth = 3;
            this.ctx.beginPath();
            this.ctx.moveTo(centerX, groundY);
            this.ctx.lineTo(centerX, groundY + this.rootLength);
            this.ctx.stroke();

            // Root branches
            for (let i = 0; i < this.rootLength / 15; i++) {
                const y = groundY + i * 15;
                this.ctx.lineWidth = 2;
                this.ctx.beginPath();
                this.ctx.moveTo(centerX, y);
                this.ctx.lineTo(centerX - 10 - Math.random() * 10, y + 10);
                this.ctx.moveTo(centerX, y);
                this.ctx.lineTo(centerX + 10 + Math.random() * 10, y + 10);
                this.ctx.stroke();
            }
        }

        // Draw seed
        if (this.stage === 'seed') {
            const seedSize = 10 + Math.min(this.day, 2) * 5;
            this.ctx.fillStyle = '#d4a574';
            this.ctx.beginPath();
            this.ctx.arc(centerX, groundY, seedSize, 0, Math.PI * 2);
            this.ctx.fill();
        }

        // Draw stem
        if (this.stemHeight > 0) {
            const stemThickness = Math.min(6, 2 + this.stemHeight / 50);
            this.ctx.strokeStyle = this.plantHealth > 50 ? '#86c06c' : '#a8a29e';
            this.ctx.lineWidth = stemThickness;
            this.ctx.beginPath();
            this.ctx.moveTo(centerX, groundY);
            this.ctx.lineTo(centerX, groundY - this.stemHeight);
            this.ctx.stroke();

            // Draw leaves
            this.leaves.forEach(leaf => {
                if (leaf.length > 0) {
                    const leafY = groundY - (leaf.height || this.stemHeight * 0.6);
                    const leafX = centerX + Math.cos(leaf.angle) * leaf.length;
                    const leafEndY = leafY + Math.sin(leaf.angle) * leaf.length * 0.3;

                    this.ctx.fillStyle = this.plantHealth > 50 ? '#4ade80' : '#94a3b8';
                    this.ctx.beginPath();
                    this.ctx.ellipse(leafX, leafEndY, leaf.length / 2.5, leaf.length / 4, leaf.angle, 0, Math.PI * 2);
                    this.ctx.fill();

                    // Leaf vein
                    this.ctx.strokeStyle = '#22c55e';
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(centerX, leafY);
                    this.ctx.lineTo(leafX, leafEndY);
                    this.ctx.stroke();
                }
            });

            // Draw flowers
            this.flowers.forEach(flower => {
                if (flower.size > 0) {
                    const flowerX = centerX + flower.x;
                    const flowerY = groundY + flower.y;

                    // Flower petals
                    for (let i = 0; i < 5; i++) {
                        const angle = (Math.PI * 2 * i) / 5;
                        this.ctx.fillStyle = flower.color;
                        this.ctx.beginPath();
                        this.ctx.ellipse(
                            flowerX + Math.cos(angle) * flower.size * 0.6,
                            flowerY + Math.sin(angle) * flower.size * 0.6,
                            flower.size / 2,
                            flower.size / 3,
                            angle,
                            0,
                            Math.PI * 2
                        );
                        this.ctx.fill();
                    }

                    // Flower center
                    this.ctx.fillStyle = '#fbbf24';
                    this.ctx.beginPath();
                    this.ctx.arc(flowerX, flowerY, flower.size * 0.3, 0, Math.PI * 2);
                    this.ctx.fill();
                }
            });
        }

        // Health overlay if dying
        if (this.plantHealth < 30) {
            this.ctx.fillStyle = `rgba(0, 0, 0, ${(30 - this.plantHealth) / 60})`;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }

    updateStats() {
        document.getElementById('health-value').textContent = `${Math.round(this.plantHealth)}%`;
        document.getElementById('health-value').style.color = this.plantHealth > 70 ? '#10b981' :
                                                              this.plantHealth > 40 ? '#f59e0b' : '#ef4444';

        const stageNames = {
            'seed': 'Seed',
            'sprout': 'Sprout',
            'seedling': 'Seedling',
            'young': 'Young Plant',
            'mature': 'Mature Plant',
            'flowering': 'Flowering'
        };
        document.getElementById('stage-value').textContent = stageNames[this.stage];
        document.getElementById('day-value').textContent = Math.floor(this.day);
    }

    updateStatusMessage() {
        const statusDiv = document.getElementById('status-message');
        let message = '';
        let bgColor = '';
        let textColor = '';

        if (this.plantHealth <= 0) {
            message = '☠️ Your plant has died! Try adjusting the environmental factors.';
            bgColor = '#fee2e2';
            textColor = '#991b1b';
        } else if (this.plantHealth < 30) {
            message = '⚠️ Warning! Plant health is critical. Check water, sunlight, and temperature!';
            bgColor = '#fef3c7';
            textColor = '#92400e';
        } else if (this.plantHealth < 60) {
            message = '😕 Plant is struggling. Try adjusting conditions closer to optimal levels.';
            bgColor = '#fed7aa';
            textColor = '#9a3412';
        } else if (this.stage === 'flowering') {
            message = '🌸 Excellent! Your plant is flowering! Keep up the good care!';
            bgColor = '#fce7f3';
            textColor = '#831843';
        } else if (this.plantHealth > 80) {
            message = '🌟 Great job! Your plant is thriving in these conditions!';
            bgColor = '#d1fae5';
            textColor = '#065f46';
        } else {
            message = '✓ Plant is healthy and growing steadily.';
            bgColor = '#e0f2fe';
            textColor = '#0c4a6e';
        }

        statusDiv.textContent = message;
        statusDiv.style.background = bgColor;
        statusDiv.style.color = textColor;
        statusDiv.style.border = `2px solid ${textColor}`;
    }
}

// Initialize simulator when loaded
if (typeof window !== 'undefined') {
    window.PlantGrowthSimulator = PlantGrowthSimulator;
}
