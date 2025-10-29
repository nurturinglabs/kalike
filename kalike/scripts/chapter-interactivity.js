/**
 * Super Senses Chapter - Interactive Features
 * Standalone JavaScript for all interactive demos
 */

class SuperSensesInteractivity {
    constructor() {
        this.antDemo = {
            isRunning: false,
            elements: {}
        };
        this.currentQuizQuestion = 0;
        this.quizScore = 0;
        this.userAnswers = [];
        this.completedActivities = new Set();
        this.achievements = {};
    }

    initialize() {
        console.log('🎮 Initializing Super Senses interactivity...');

        // Small delay to ensure DOM is ready
        setTimeout(() => {
            this.initializeAntDemo();
            this.initializeVisionComparison();
            this.initializeHearingTest();
            this.initializeBatEcholocation();
            this.initializeDolphinSonar();
            this.initializeConservationPledge();
            this.initializeQuiz();

            console.log('✅ Super Senses interactions ready');
            this.updateProgress(5);
        }, 500);
    }

    // ===== ANT COMMUNICATION DEMO =====
    initializeAntDemo() {
        const startBtn = document.getElementById('ant-demo-start');
        const resetBtn = document.getElementById('ant-demo-reset');

        if (startBtn) {
            startBtn.addEventListener('click', () => this.startAntDemo());
        }
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetAntDemo());
        }
    }

    startAntDemo() {
        console.log('🐜 Starting ant trail demonstration...');

        const elements = {
            explanation: document.getElementById('ant-explanation'),
            scoutAnt: document.getElementById('scout-ant'),
            trailPath: document.getElementById('trail-path'),
            startBtn: document.getElementById('ant-demo-start'),
            pheromoneIndicators: document.getElementById('pheromone-indicators'),
            workerAnts: document.getElementById('worker-ants')
        };

        if (!elements.explanation || !elements.scoutAnt) {
            console.error('❌ Ant demo elements not found');
            return;
        }

        this.antDemo.isRunning = true;
        elements.startBtn.disabled = true;
        elements.startBtn.textContent = 'Demo Running...';

        // Step 1: Scout discovers food
        elements.explanation.innerHTML = '<strong>Step 1:</strong> 🔍 Scout ant explores and discovers food source!';
        elements.scoutAnt.style.transition = 'left 3s ease-in-out';
        elements.scoutAnt.style.left = '75%';

        setTimeout(() => {
            // Step 2: Scout returns with pheromone trail
            elements.explanation.innerHTML = '<strong>Step 2:</strong> 🧪 Scout returns home, releasing pheromones to mark the path!';

            if (elements.trailPath) {
                elements.trailPath.style.background = 'linear-gradient(90deg, transparent 0%, #ffeb3b 20%, #ff9800 50%, #ffeb3b 80%, transparent 100%)';
                elements.trailPath.style.height = '6px';
                elements.trailPath.style.boxShadow = '0 0 10px rgba(255, 193, 7, 0.5)';
            }

            // Add pheromone particles
            this.createPheromoneParticles(elements.pheromoneIndicators);

            elements.scoutAnt.style.left = '5%';

            setTimeout(() => {
                // Step 3: Worker ants follow trail
                elements.explanation.innerHTML = '<strong>Step 3:</strong> 👥 Other ants detect the pheromone trail and follow it!';
                this.createWorkerAnts(elements.workerAnts);

                setTimeout(() => {
                    elements.explanation.innerHTML = '<strong>Success!</strong> 🎉 The chemical communication system works perfectly!';
                    this.completeActivity('ant-demo');
                    this.updateProgress(20);
                }, 3000);
            }, 3000);
        }, 3000);
    }

    createPheromoneParticles(container) {
        if (!container) return;

        container.innerHTML = ''; // Clear previous particles
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.textContent = '💨';
                particle.style.position = 'absolute';
                particle.style.left = (15 + i * 15) + '%';
                particle.style.top = '45%';
                particle.style.fontSize = '12px';
                particle.style.opacity = '0';
                particle.style.animation = 'fadeIn 1s ease-in-out forwards';
                container.appendChild(particle);
            }, i * 200);
        }
    }

    createWorkerAnts(workerContainer) {
        if (!workerContainer) return;

        workerContainer.innerHTML = ''; // Clear previous ants
        for (let i = 0; i < 4; i++) {
            setTimeout(() => {
                const ant = document.createElement('div');
                ant.textContent = '🐜';
                ant.style.position = 'absolute';
                ant.style.left = '5%';
                ant.style.top = (45 + (i * 3)) + '%';
                ant.style.fontSize = '16px';
                ant.style.transition = `left ${2.5 + i * 0.2}s linear`;
                ant.style.zIndex = '10';

                workerContainer.appendChild(ant);

                setTimeout(() => {
                    ant.style.left = '75%';
                }, 100);
            }, i * 600);
        }
    }

    resetAntDemo() {
        const elements = {
            scoutAnt: document.getElementById('scout-ant'),
            trailPath: document.getElementById('trail-path'),
            startBtn: document.getElementById('ant-demo-start'),
            explanation: document.getElementById('ant-explanation'),
            workerAnts: document.getElementById('worker-ants'),
            pheromoneIndicators: document.getElementById('pheromone-indicators')
        };

        if (elements.scoutAnt) {
            elements.scoutAnt.style.transition = 'none';
            elements.scoutAnt.style.left = '5%';
        }

        if (elements.trailPath) {
            elements.trailPath.style.background = 'transparent';
            elements.trailPath.style.height = '2px';
            elements.trailPath.style.boxShadow = 'none';
        }

        if (elements.startBtn) {
            elements.startBtn.disabled = false;
            elements.startBtn.textContent = '🚀 Start Ant Communication';
        }

        if (elements.explanation) {
            elements.explanation.textContent = 'Watch how ants use chemical communication to work as a team!';
        }

        if (elements.workerAnts) {
            elements.workerAnts.innerHTML = '';
        }

        if (elements.pheromoneIndicators) {
            elements.pheromoneIndicators.innerHTML = '';
        }

        this.antDemo.isRunning = false;
    }

    // ===== VISION COMPARISON DEMO =====
    initializeVisionComparison() {
        const slider = document.getElementById('vision-distance-slider');
        if (slider) {
            slider.addEventListener('input', () => this.updateVisionComparison());
            this.updateVisionComparison(); // Initial update
        }
    }

    updateVisionComparison() {
        const slider = document.getElementById('vision-distance-slider');
        const distanceValue = document.getElementById('distance-value');
        const humanTarget = document.getElementById('human-vision-target');
        const eagleTarget = document.getElementById('eagle-vision-target');
        const explanation = document.getElementById('vision-explanation');

        if (!slider) return;

        const distance = parseInt(slider.value);
        if (distanceValue) distanceValue.textContent = `${distance} meters`;

        // More realistic vision degradation
        const humanOpacity = Math.max(0.05, 1 - (distance / 20));
        const eagleOpacity = Math.max(0.7, 1 - (distance / 80));

        if (humanTarget) {
            humanTarget.style.opacity = humanOpacity;
            humanTarget.style.transform = `scale(${0.2 + humanOpacity * 0.8})`;
            humanTarget.style.filter = `blur(${(1 - humanOpacity) * 5}px)`;
        }

        if (eagleTarget) {
            eagleTarget.style.opacity = eagleOpacity;
            eagleTarget.style.transform = `scale(${0.4 + eagleOpacity * 0.6})`;
            eagleTarget.style.filter = `blur(${(1 - eagleOpacity) * 2}px)`;
        }

        if (explanation) {
            if (distance <= 8) {
                explanation.innerHTML = '🎯 <strong>Close range:</strong> Both see clearly, but eagles see much finer details!';
            } else if (distance <= 20) {
                explanation.innerHTML = '👀 <strong>Medium range:</strong> Human vision starts getting fuzzy, eagles still crystal clear!';
            } else if (distance <= 50) {
                explanation.innerHTML = '🦅 <strong>Long range:</strong> Eagles excel! Humans can barely make out shapes!';
            } else {
                explanation.innerHTML = '🌟 <strong>Extreme range:</strong> Eagles spot prey perfectly while humans see nothing!';
            }
        }

        if (!this.completedActivities.has('vision-comparison')) {
            this.completeActivity('vision-comparison');
            this.updateProgress(35);
        }
    }

    // ===== HEARING TEST =====
    initializeHearingTest() {
        const testBtn = document.getElementById('hearing-test-start');
        if (testBtn) {
            testBtn.addEventListener('click', () => this.startHearingTest());
        }
    }

    startHearingTest() {
        const results = document.getElementById('hearing-test-results');
        const btn = document.getElementById('hearing-test-start');

        if (!btn || !results) return;

        btn.disabled = true;
        btn.textContent = 'Testing...';

        const steps = [
            'Cup your hands behind your ears...',
            'Notice how sounds become clearer!',
            'You\'re collecting more sound waves!',
            'This is how animal ears work naturally!'
        ];

        let step = 0;
        const interval = setInterval(() => {
            results.innerHTML = `<div class="hearing-step">${steps[step]}</div>`;
            step++;

            if (step >= steps.length) {
                clearInterval(interval);
                results.innerHTML = `
                    <div class="hearing-complete">
                        <h5>🎧 Test Complete!</h5>
                        <p>You experienced how animals naturally collect more sound!</p>
                    </div>
                `;
                btn.disabled = false;
                btn.textContent = '🎧 Test Hearing Improvement';
                this.completeActivity('hearing-test');
                this.updateProgress(45);
            }
        }, 1500);
    }

    // ===== BAT ECHOLOCATION DEMO =====
    initializeBatEcholocation() {
        const startBtn = document.getElementById('bat-demo-start');
        const resetBtn = document.getElementById('bat-demo-reset');

        if (startBtn) {
            startBtn.addEventListener('click', () => this.startBatDemo());
        }
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetBatDemo());
        }
    }

    startBatDemo() {
        console.log('🦇 Starting bat echolocation demonstration...');

        const bat = document.getElementById('demo-bat');
        const explanation = document.getElementById('bat-explanation');
        const soundWaves = document.getElementById('bat-sound-waves');
        const obstacles = document.getElementById('bat-obstacles');
        const startBtn = document.getElementById('bat-demo-start');

        if (!bat || !explanation) return;

        startBtn.disabled = true;
        startBtn.textContent = 'Demo Running...';

        // Step 1: Bat emits sound
        explanation.innerHTML = '<strong>Step 1:</strong> 🔊 Bat emits high-frequency sound waves!';
        bat.style.transition = 'left 4s ease-in-out';
        bat.style.left = '70%';

        // Create sound wave pulses
        this.createSoundWaves(soundWaves, bat);

        setTimeout(() => {
            explanation.innerHTML = '<strong>Step 2:</strong> 📡 Sound waves bounce off objects and return as echoes!';

            setTimeout(() => {
                explanation.innerHTML = '<strong>Step 3:</strong> 🧠 Bat\'s brain creates a 3D "sound picture" of surroundings!';

                setTimeout(() => {
                    explanation.innerHTML = '<strong>Success!</strong> 🎉 Bat navigates perfectly in total darkness!';
                    this.completeActivity('bat-demo');
                    this.updateProgress(60);

                    startBtn.disabled = false;
                    startBtn.textContent = '🚀 Start Bat Echolocation';
                }, 2000);
            }, 2000);
        }, 2000);
    }

    createSoundWaves(container, bat) {
        if (!container) return;

        container.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const wave = document.createElement('div');
                wave.textContent = '〰️';
                wave.style.position = 'absolute';
                wave.style.left = '15%';
                wave.style.top = '48%';
                wave.style.fontSize = '24px';
                wave.style.transition = 'all 1s ease-out';
                wave.style.opacity = '1';
                container.appendChild(wave);

                setTimeout(() => {
                    wave.style.left = '50%';
                    wave.style.opacity = '0';
                }, 50);
            }, i * 500);
        }
    }

    resetBatDemo() {
        const bat = document.getElementById('demo-bat');
        const explanation = document.getElementById('bat-explanation');
        const soundWaves = document.getElementById('bat-sound-waves');
        const startBtn = document.getElementById('bat-demo-start');

        if (bat) {
            bat.style.transition = 'none';
            bat.style.left = '10%';
        }

        if (soundWaves) {
            soundWaves.innerHTML = '';
        }

        if (explanation) {
            explanation.textContent = 'Watch how bats use sound to "see" in the dark!';
        }

        if (startBtn) {
            startBtn.disabled = false;
            startBtn.textContent = '🚀 Start Bat Echolocation';
        }
    }

    // ===== DOLPHIN SONAR DEMO =====
    initializeDolphinSonar() {
        const startBtn = document.getElementById('dolphin-demo-start');
        const resetBtn = document.getElementById('dolphin-demo-reset');

        if (startBtn) {
            startBtn.addEventListener('click', () => this.startDolphinDemo());
        }
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetDolphinDemo());
        }
    }

    startDolphinDemo() {
        console.log('🐬 Starting dolphin sonar demonstration...');

        const dolphin = document.getElementById('demo-dolphin');
        const explanation = document.getElementById('dolphin-explanation');
        const sonarWaves = document.getElementById('dolphin-sonar-waves');
        const fish = document.getElementById('target-fish');
        const startBtn = document.getElementById('dolphin-demo-start');

        if (!dolphin || !explanation) return;

        startBtn.disabled = true;
        startBtn.textContent = 'Demo Running...';

        // Step 1: Dolphin emits sonar clicks
        explanation.innerHTML = '<strong>Step 1:</strong> 🔊 Dolphin emits rapid sonar clicks (up to 1000/second)!';

        // Create sonar pulses
        this.createSonarWaves(sonarWaves);

        setTimeout(() => {
            explanation.innerHTML = '<strong>Step 2:</strong> 📡 Sonar bounces off fish and returns with information!';

            if (fish) {
                fish.style.transform = 'scale(1.2)';
                fish.style.filter = 'drop-shadow(0 0 10px #4facfe)';
            }

            setTimeout(() => {
                explanation.innerHTML = '<strong>Step 3:</strong> 🧠 Dolphin determines size, shape, distance, and speed of fish!';

                setTimeout(() => {
                    explanation.innerHTML = '<strong>Success!</strong> 🎉 Dolphin hunts perfectly even in murky water!';
                    dolphin.style.transition = 'left 2s ease-in-out';
                    dolphin.style.left = '55%';

                    this.completeActivity('dolphin-demo');
                    this.updateProgress(75);

                    setTimeout(() => {
                        startBtn.disabled = false;
                        startBtn.textContent = '🚀 Start Dolphin Sonar';
                    }, 2000);
                }, 2000);
            }, 2000);
        }, 2000);
    }

    createSonarWaves(container) {
        if (!container) return;

        container.innerHTML = '';
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const wave = document.createElement('div');
                wave.style.position = 'absolute';
                wave.style.left = '15%';
                wave.style.top = '45%';
                wave.style.width = '10px';
                wave.style.height = '10px';
                wave.style.borderRadius = '50%';
                wave.style.background = '#4facfe';
                wave.style.transition = 'all 0.8s ease-out';
                wave.style.opacity = '1';
                container.appendChild(wave);

                setTimeout(() => {
                    wave.style.width = '80px';
                    wave.style.height = '80px';
                    wave.style.left = '45%';
                    wave.style.top = '25%';
                    wave.style.opacity = '0';
                }, 50);
            }, i * 200);
        }
    }

    resetDolphinDemo() {
        const dolphin = document.getElementById('demo-dolphin');
        const explanation = document.getElementById('dolphin-explanation');
        const sonarWaves = document.getElementById('dolphin-sonar-waves');
        const fish = document.getElementById('target-fish');
        const startBtn = document.getElementById('dolphin-demo-start');

        if (dolphin) {
            dolphin.style.transition = 'none';
            dolphin.style.left = '10%';
        }

        if (fish) {
            fish.style.transform = 'scale(1)';
            fish.style.filter = 'none';
        }

        if (sonarWaves) {
            sonarWaves.innerHTML = '';
        }

        if (explanation) {
            explanation.textContent = 'Watch how dolphins use sonar to hunt underwater!';
        }

        if (startBtn) {
            startBtn.disabled = false;
            startBtn.textContent = '🚀 Start Dolphin Sonar';
        }
    }

    // ===== CONSERVATION PLEDGE =====
    initializeConservationPledge() {
        const pledgeCheckboxes = document.querySelectorAll('.pledge-checkbox');
        pledgeCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => this.updatePledge());
        });
    }

    updatePledge() {
        const checkedBoxes = document.querySelectorAll('.pledge-checkbox:checked');
        const result = document.getElementById('pledge-result');

        if (!result) return;

        if (checkedBoxes.length === 5) {
            result.innerHTML = `
                <div class="pledge-complete">
                    <h4>🌟 Conservation Champion!</h4>
                    <p>You've made all 5 commitments to protecting wildlife!</p>
                    <div class="champion-badge">🏆 Wildlife Protector Badge Earned!</div>
                </div>
            `;
            result.className = 'pledge-result complete';
            if (!this.completedActivities.has('conservation-pledge')) {
                this.completeActivity('conservation-pledge');
                this.updateProgress(85);
            }
        } else if (checkedBoxes.length >= 3) {
            result.innerHTML = `
                <div class="pledge-progress">
                    <h4>🌱 Great Progress!</h4>
                    <p>You've made ${checkedBoxes.length} out of 5 commitments. Keep going!</p>
                </div>
            `;
            result.className = 'pledge-result progress';
        } else if (checkedBoxes.length > 0) {
            result.innerHTML = `<p>Good start! ${5 - checkedBoxes.length} more commitments to go!</p>`;
            result.className = 'pledge-result';
        }
    }

    // ===== QUIZ FUNCTIONALITY =====
    initializeQuiz() {
        this.currentQuizQuestion = 0;
        this.quizScore = 0;
        this.userAnswers = [];

        const quizOptions = document.querySelectorAll('.quiz-option');
        quizOptions.forEach(option => {
            option.addEventListener('click', (e) => this.handleQuizAnswer(e));
        });
    }

    handleQuizAnswer(event) {
        const button = event.target;
        const questionIndex = parseInt(button.dataset.question);
        const isCorrect = button.dataset.correct === 'true';

        const questionDiv = button.closest('.quiz-question');
        const options = questionDiv.querySelectorAll('.quiz-option');
        const feedback = questionDiv.querySelector('.quiz-feedback');

        // Disable all options
        options.forEach(option => option.disabled = true);

        // Store answer
        this.userAnswers[questionIndex] = { correct: isCorrect };

        // Visual feedback
        if (isCorrect) {
            button.style.background = '#28a745';
            button.style.color = 'white';
            button.style.borderColor = '#28a745';
            this.quizScore++;
        } else {
            button.style.background = '#dc3545';
            button.style.color = 'white';
            button.style.borderColor = '#dc3545';

            // Highlight correct answer
            const correctOption = [...options].find(opt => opt.dataset.correct === 'true');
            if (correctOption) {
                correctOption.style.background = '#28a745';
                correctOption.style.color = 'white';
                correctOption.style.borderColor = '#28a745';
            }
        }

        // Show feedback
        const explanations = [
            'Pheromones are indeed chemical signals that ants use for communication.',
            'Eye position is directly related to survival needs - predators need focus, prey need wide vision.',
            'The tsunami story shows animals can detect environmental changes that humans cannot sense.',
            'Dog smell is incredibly powerful and can detect specific human scents even through debris.',
            'Sleep patterns are carefully evolved based on each animal\'s lifestyle and survival requirements.'
        ];

        feedback.innerHTML = `
            <div class="feedback-content ${isCorrect ? 'correct' : 'incorrect'}">
                <p>${isCorrect ? '✅ Excellent!' : '❌ Not quite.'} ${explanations[questionIndex]}</p>
            </div>
        `;
        feedback.style.display = 'block';

        // Move to next question or show results
        setTimeout(() => {
            if (questionIndex < 4) {
                this.showNextQuestion(questionIndex + 1);
            } else {
                this.showQuizResults();
            }
        }, 3000);
    }

    showNextQuestion(nextIndex) {
        const questions = document.querySelectorAll('.quiz-question');
        questions.forEach((question, index) => {
            if (index === nextIndex) {
                question.classList.add('active');
                question.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                question.classList.remove('active');
            }
        });
        this.currentQuizQuestion = nextIndex;
    }

    showQuizResults() {
        const quizContainer = document.getElementById('quiz-container');
        const resultsContainer = document.getElementById('quiz-results');

        if (quizContainer) quizContainer.style.display = 'none';
        if (resultsContainer) {
            resultsContainer.style.display = 'block';
            resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });

            const scoreDisplay = resultsContainer.querySelector('.final-score');
            const scoreMessage = resultsContainer.querySelector('.score-message');

            if (scoreDisplay) scoreDisplay.textContent = `${this.quizScore}/5`;

            let message = '';
            if (this.quizScore === 5) {
                message = '🌟 Perfect Score! You\'re a Super Senses Master!';
            } else if (this.quizScore >= 4) {
                message = '🎉 Outstanding! You really understand animal super senses!';
            } else if (this.quizScore >= 3) {
                message = '👍 Good job! You\'re learning the concepts well!';
            } else {
                message = '📚 Keep studying! Review the chapter and try again!';
            }

            if (scoreMessage) scoreMessage.textContent = message;
        }

        this.completeActivity('quiz');
        this.updateProgress(100);
    }

    // ===== HELPER FUNCTIONS =====
    completeActivity(activityId) {
        this.completedActivities.add(activityId);
        console.log(`✅ Activity completed: ${activityId}`);

        const achievements = {
            'ant-demo': { title: 'Ant Communication Expert! 🐜', message: 'You understand how pheromones work!' },
            'vision-comparison': { title: 'Vision Master! 👁️', message: 'You explored animal super vision!' },
            'hearing-test': { title: 'Hearing Hero! 👂', message: 'You tested hearing improvements!' },
            'bat-demo': { title: 'Echolocation Expert! 🦇', message: 'You understand how bats navigate in darkness!' },
            'dolphin-demo': { title: 'Sonar Specialist! 🐬', message: 'You learned how dolphins hunt underwater!' },
            'conservation-pledge': { title: 'Conservation Champion! 🌍', message: 'You committed to protecting wildlife!' },
            'quiz': { title: 'Quiz Master! 🧠', message: `You scored ${this.quizScore}/5 on the knowledge test!` }
        };

        if (achievements[activityId]) {
            setTimeout(() => {
                this.showAchievement(achievements[activityId].title, achievements[activityId].message);
            }, 500);
        }
    }

    updateProgress(percentage) {
        const progressFill = document.getElementById('chapterProgress');
        const progressText = document.getElementById('progressText');

        if (progressFill) progressFill.style.width = `${percentage}%`;
        if (progressText) progressText.textContent = `${percentage}% Complete`;

        // Major progress achievements
        if (percentage >= 50 && !this.achievements.halfway) {
            setTimeout(() => this.showAchievement('Halfway There! 🚀', 'You\'re making excellent progress!'), 1000);
            this.achievements.halfway = true;
        }
        if (percentage >= 100 && !this.achievements.complete) {
            setTimeout(() => this.showAchievement('Chapter Complete! 🏆', 'You\'ve mastered Super Senses!'), 2000);
            this.achievements.complete = true;
        }
    }

    showAchievement(title, message) {
        const notification = document.getElementById('achievementNotification');
        if (notification) {
            notification.innerHTML = `
                <div class="achievement-content">
                    <div class="achievement-icon">🏆</div>
                    <div class="achievement-text">
                        <h4>${title}</h4>
                        <p>${message}</p>
                    </div>
                    <button class="achievement-close" onclick="this.parentElement.parentElement.style.display='none'">×</button>
                </div>
            `;
            notification.style.display = 'block';
            notification.classList.add('show');

            setTimeout(() => {
                if (notification.classList.contains('show')) {
                    notification.classList.remove('show');
                    setTimeout(() => notification.style.display = 'none', 300);
                }
            }, 4000);
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎓 Loading Super Senses chapter...');
    const chapter = new SuperSensesInteractivity();
    chapter.initialize();
    console.log('✅ Super Senses chapter loaded!');
});
