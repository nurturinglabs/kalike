/**
 * Seed Identification Interactive Game
 * Match seeds to their plants
 */

class SeedIdentificationGame {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.score = 0;
        this.currentLevel = 0;
        this.selectedSeed = null;
        this.selectedPlant = null;
        this.attempts = 0;

        this.levels = [
            {
                seeds: [
                    { id: 'chana', name: 'Chana', image: '🫘', color: '#d4a574' },
                    { id: 'moong', name: 'Moong', image: '🫛', color: '#86c06c' },
                    { id: 'wheat', name: 'Wheat', image: '🌾', color: '#d4a017' }
                ],
                plants: [
                    { id: 'chana', name: 'Chickpea Plant', image: '🌱', description: 'Small white or yellow flowers' },
                    { id: 'moong', name: 'Green Gram Plant', image: '🪴', description: 'Green pods with small seeds' },
                    { id: 'wheat', name: 'Wheat Plant', image: '🌾', description: 'Tall grass with grain heads' }
                ]
            },
            {
                seeds: [
                    { id: 'coconut', name: 'Coconut', image: '🥥', color: '#8b4513' },
                    { id: 'sunflower', name: 'Sunflower', image: '🌻', color: '#ffd700' },
                    { id: 'pumpkin', name: 'Pumpkin', image: '🎃', color: '#ff6b35' }
                ],
                plants: [
                    { id: 'coconut', name: 'Coconut Palm', image: '🌴', description: 'Tall palm tree' },
                    { id: 'sunflower', name: 'Sunflower', image: '🌻', description: 'Tall plant with large yellow flowers' },
                    { id: 'pumpkin', name: 'Pumpkin Vine', image: '🎃', description: 'Creeping vine with large orange fruits' }
                ]
            }
        ];
    }

    initialize() {
        this.createUI();
        this.startLevel(0);
    }

    createUI() {
        this.container.innerHTML = `
            <div class="demo-container" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 2rem; border-radius: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.2);">
                <div style="background: white; border-radius: 16px; padding: 2rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                        <h3 style="color: #f59e0b; margin: 0;">🔍 Seed Identification Game</h3>
                        <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 0.75rem 1.5rem; border-radius: 12px; font-weight: 600; color: #92400e; border: 2px solid #f59e0b;">
                            Score: <span id="game-score">0</span>
                        </div>
                    </div>

                    <p style="text-align: center; color: #64748b; margin-bottom: 1.5rem; font-size: 1.1rem;">
                        <strong>Match each seed with its plant!</strong> Click a seed, then click the matching plant.
                    </p>

                    <div id="game-board" style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 1.5rem;">
                        <!-- Seeds Column -->
                        <div>
                            <h4 style="text-align: center; color: #92400e; margin-bottom: 1rem; padding: 0.75rem; background: #fef3c7; border-radius: 8px;">Seeds</h4>
                            <div id="seeds-container" style="display: flex; flex-direction: column; gap: 1rem;">
                                <!-- Seeds will be populated here -->
                            </div>
                        </div>

                        <!-- Plants Column -->
                        <div>
                            <h4 style="text-align: center; color: #065f46; margin-bottom: 1rem; padding: 0.75rem; background: #d1fae5; border-radius: 8px;">Plants</h4>
                            <div id="plants-container" style="display: flex; flex-direction: column; gap: 1rem;">
                                <!-- Plants will be populated here -->
                            </div>
                        </div>
                    </div>

                    <!-- Feedback Message -->
                    <div id="feedback-message" style="display: none; padding: 1.5rem; border-radius: 12px; text-align: center; margin-bottom: 1.5rem; font-size: 1.1rem; font-weight: 600;">
                    </div>

                    <!-- Buttons -->
                    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                        <button id="check-answer-btn" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px rgba(16,185,129,0.3); display: none;">
                            ✓ Check Match
                        </button>
                        <button id="next-level-btn" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px rgba(102,126,234,0.3); display: none;">
                            Next Level →
                        </button>
                        <button id="restart-game-btn" style="background: linear-gradient(135deg, #64748b 0%, #475569 100%); color: white; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px rgba(100,116,139,0.3);">
                            🔄 Restart
                        </button>
                    </div>

                    <!-- Progress -->
                    <div style="margin-top: 1.5rem; text-align: center; color: #64748b;">
                        Level <span id="current-level">1</span> of ${this.levels.length}
                    </div>
                </div>
            </div>
        `;

        this.setupEventListeners();
    }

    setupEventListeners() {
        document.getElementById('check-answer-btn').addEventListener('click', () => this.checkAnswer());
        document.getElementById('next-level-btn').addEventListener('click', () => this.nextLevel());
        document.getElementById('restart-game-btn').addEventListener('click', () => this.restart());
    }

    startLevel(levelIndex) {
        this.currentLevel = levelIndex;
        this.selectedSeed = null;
        this.selectedPlant = null;
        this.attempts = 0;

        document.getElementById('current-level').textContent = levelIndex + 1;
        document.getElementById('feedback-message').style.display = 'none';
        document.getElementById('check-answer-btn').style.display = 'none';
        document.getElementById('next-level-btn').style.display = 'none';

        const level = this.levels[levelIndex];

        // Shuffle arrays for variety
        const shuffledSeeds = [...level.seeds].sort(() => Math.random() - 0.5);
        const shuffledPlants = [...level.plants].sort(() => Math.random() - 0.5);

        this.renderSeeds(shuffledSeeds);
        this.renderPlants(shuffledPlants);
    }

    renderSeeds(seeds) {
        const container = document.getElementById('seeds-container');
        container.innerHTML = '';

        seeds.forEach(seed => {
            const seedCard = document.createElement('div');
            seedCard.className = 'seed-card';
            seedCard.dataset.id = seed.id;
            seedCard.innerHTML = `
                <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 1.5rem; border-radius: 12px; cursor: pointer; transition: all 0.3s; border: 3px solid transparent; display: flex; align-items: center; gap: 1rem;">
                    <div style="font-size: 3rem;">${seed.image}</div>
                    <div style="flex: 1;">
                        <div style="font-weight: 600; color: #92400e; font-size: 1.1rem;">${seed.name}</div>
                        <div style="width: 30px; height: 30px; background: ${seed.color}; border-radius: 50%; margin-top: 0.5rem; border: 2px solid #78350f;"></div>
                    </div>
                </div>
            `;

            seedCard.addEventListener('click', () => this.selectSeed(seed.id, seedCard));
            container.appendChild(seedCard);
        });
    }

    renderPlants(plants) {
        const container = document.getElementById('plants-container');
        container.innerHTML = '';

        plants.forEach(plant => {
            const plantCard = document.createElement('div');
            plantCard.className = 'plant-card';
            plantCard.dataset.id = plant.id;
            plantCard.innerHTML = `
                <div style="background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%); padding: 1.5rem; border-radius: 12px; cursor: pointer; transition: all 0.3s; border: 3px solid transparent; display: flex; align-items: center; gap: 1rem;">
                    <div style="font-size: 3rem;">${plant.image}</div>
                    <div style="flex: 1;">
                        <div style="font-weight: 600; color: #065f46; font-size: 1.1rem;">${plant.name}</div>
                        <div style="color: #047857; font-size: 0.9rem; margin-top: 0.25rem;">${plant.description}</div>
                    </div>
                </div>
            `;

            plantCard.addEventListener('click', () => this.selectPlant(plant.id, plantCard));
            container.appendChild(plantCard);
        });
    }

    selectSeed(id, element) {
        // Clear previous seed selection
        document.querySelectorAll('.seed-card > div').forEach(card => {
            card.style.border = '3px solid transparent';
            card.style.transform = 'scale(1)';
        });

        this.selectedSeed = id;
        element.firstElementChild.style.border = '3px solid #f59e0b';
        element.firstElementChild.style.transform = 'scale(1.05)';

        this.updateCheckButton();
    }

    selectPlant(id, element) {
        // Clear previous plant selection
        document.querySelectorAll('.plant-card > div').forEach(card => {
            card.style.border = '3px solid transparent';
            card.style.transform = 'scale(1)';
        });

        this.selectedPlant = id;
        element.firstElementChild.style.border = '3px solid #10b981';
        element.firstElementChild.style.transform = 'scale(1.05)';

        this.updateCheckButton();
    }

    updateCheckButton() {
        const checkBtn = document.getElementById('check-answer-btn');
        if (this.selectedSeed && this.selectedPlant) {
            checkBtn.style.display = 'inline-block';
        } else {
            checkBtn.style.display = 'none';
        }
    }

    checkAnswer() {
        this.attempts++;

        const feedbackDiv = document.getElementById('feedback-message');
        feedbackDiv.style.display = 'block';

        if (this.selectedSeed === this.selectedPlant) {
            // Correct match!
            this.score += 10;
            document.getElementById('game-score').textContent = this.score;

            feedbackDiv.style.background = 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)';
            feedbackDiv.style.color = '#065f46';
            feedbackDiv.style.border = '3px solid #10b981';
            feedbackDiv.innerHTML = '🎉 Perfect match! That\'s correct!';

            // Remove matched items
            document.querySelector(`.seed-card[data-id="${this.selectedSeed}"]`).style.opacity = '0.3';
            document.querySelector(`.plant-card[data-id="${this.selectedPlant}"]`).style.opacity = '0.3';
            document.querySelector(`.seed-card[data-id="${this.selectedSeed}"]`).style.pointerEvents = 'none';
            document.querySelector(`.plant-card[data-id="${this.selectedPlant}"]`).style.pointerEvents = 'none';

            this.selectedSeed = null;
            this.selectedPlant = null;
            document.getElementById('check-answer-btn').style.display = 'none';

            // Check if level complete
            const remainingSeeds = document.querySelectorAll('.seed-card[style*="opacity: 1"], .seed-card:not([style])');
            if (remainingSeeds.length === 0) {
                setTimeout(() => this.levelComplete(), 1000);
            }
        } else {
            // Wrong match
            feedbackDiv.style.background = 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)';
            feedbackDiv.style.color = '#991b1b';
            feedbackDiv.style.border = '3px solid #ef4444';
            feedbackDiv.innerHTML = '❌ Not quite! Try again - look at the characteristics carefully.';

            // Clear selections
            document.querySelectorAll('.seed-card > div, .plant-card > div').forEach(card => {
                card.style.border = '3px solid transparent';
                card.style.transform = 'scale(1)';
            });

            this.selectedSeed = null;
            this.selectedPlant = null;
            document.getElementById('check-answer-btn').style.display = 'none';
        }
    }

    levelComplete() {
        const feedbackDiv = document.getElementById('feedback-message');
        feedbackDiv.style.display = 'block';
        feedbackDiv.style.background = 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)';
        feedbackDiv.style.color = '#1e40af';
        feedbackDiv.style.border = '3px solid #3b82f6';
        feedbackDiv.innerHTML = `✨ Level ${this.currentLevel + 1} Complete! Great job identifying all the seeds!`;

        if (this.currentLevel < this.levels.length - 1) {
            document.getElementById('next-level-btn').style.display = 'inline-block';
        } else {
            feedbackDiv.innerHTML = `🏆 Congratulations! You've completed all levels! Final Score: ${this.score}`;
        }
    }

    nextLevel() {
        if (this.currentLevel < this.levels.length - 1) {
            this.startLevel(this.currentLevel + 1);
        }
    }

    restart() {
        this.score = 0;
        document.getElementById('game-score').textContent = '0';
        this.startLevel(0);
    }
}

// Initialize game when loaded
if (typeof window !== 'undefined') {
    window.SeedIdentificationGame = SeedIdentificationGame;
}
