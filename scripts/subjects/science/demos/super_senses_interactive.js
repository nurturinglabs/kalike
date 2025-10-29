/**
 * Super Senses Interactive Functions
 * Companion JavaScript for the interactive chapter
 */

// Global state for interactive elements
window.SuperSensesInteractive = {
    antDemo: {
        isRunning: false,
        canvas: null,
        ctx: null,
        trail: []
    },
    currentQuizScore: 0,
    completedActivities: new Set()
};

/**
 * Initialize Ant Trail Demo
 */
function initializeAntTrailDemo() {
    const startBtn = document.getElementById('startAntDemo');
    const resetBtn = document.getElementById('resetAntDemo');
    const canvas = document.getElementById('trailCanvas');
    
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    window.SuperSensesInteractive.antDemo.canvas = canvas;
    window.SuperSensesInteractive.antDemo.ctx = ctx;
    
    // Set canvas size to match container
    canvas.width = 600;
    canvas.height = 300;
    
    startBtn?.addEventListener('click', startAntTrailAnimation);
    resetBtn?.addEventListener('click', resetAntTrailDemo);
}

function startAntTrailAnimation() {
    const state = window.SuperSensesInteractive.antDemo;
    const explanation = document.getElementById('antExplanation');
    const scoutAnt = document.getElementById('scoutAnt');
    const startBtn = document.getElementById('startAntDemo');
    
    if (state.isRunning) return;
    
    state.isRunning = true;
    startBtn.textContent = 'Demo Running...';
    startBtn.disabled = true;
    
    // Step 1: Scout ant finds food
    explanation.textContent = 'Step 1: Scout ant discovers food source!';
    
    // Animate scout ant to food
    scoutAnt.style.transition = 'left 2s ease-in-out';
    scoutAnt.style.left = '520px'; // Move to food source
    
    setTimeout(() => {
        explanation.textContent = 'Step 2: Scout ant returns, leaving a pheromone trail!';
        drawPheromoneTrail();
        
        // Animate scout ant back
        scoutAnt.style.left = '20px';
        
        setTimeout(() => {
            explanation.textContent = 'Step 3: Other ants follow the scent trail!';
            createWorkerAnts();
            
            setTimeout(() => {
                explanation.textContent = 'Amazing! The chemical trail helps all ants find food efficiently!';
                markActivityComplete('ant-demo');
            }, 3000);
        }, 2000);
    }, 2000);
}

function drawPheromoneTrail() {
    const ctx = window.SuperSensesInteractive.antDemo.ctx;
    const canvas = window.SuperSensesInteractive.antDemo.canvas;
    
    if (!ctx || !canvas) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw dashed trail line
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = '#ffeb3b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(40, 150);
    ctx.lineTo(520, 150);
    ctx.stroke();
    
    // Draw pheromone particles
    for (let i = 0; i < 20; i++) {
        const x = 40 + (i * 24);
        const y = 145 + Math.sin(i * 0.5) * 10;
        
        ctx.fillStyle = '#ffeb3b';
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, 2 * Math.PI);
        ctx.fill();
    }
}

function createWorkerAnts() {
    const workerAnts = document.getElementById('workerAnts');
    if (!workerAnts) return;
    
    // Create multiple worker ants
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const ant = document.createElement('div');
            ant.className = 'worker-ant';
            ant.textContent = '🐜';
            ant.style.position = 'absolute';
            ant.style.left = '20px';
            ant.style.top = '140px';
            ant.style.fontSize = '20px';
            ant.style.transition = `left ${3 + i}s linear`;
            ant.style.zIndex = '10';
            
            workerAnts.appendChild(ant);
            
            // Animate to food
            setTimeout(() => {
                ant.style.left = '520px';
            }, 100);
            
        }, i * 500);
    }
}

function resetAntTrailDemo() {
    const state = window.SuperSensesInteractive.antDemo;
    const ctx = state.ctx;
    const canvas = state.canvas;
    const scoutAnt = document.getElementById('scoutAnt');
    const workerAnts = document.getElementById('workerAnts');
    const startBtn = document.getElementById('startAntDemo');
    const explanation = document.getElementById('antExplanation');
    
    state.isRunning = false;
    
    // Clear canvas
    if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    
    // Reset scout ant
    if (scoutAnt) {
        scoutAnt.style.transition = 'none';
        scoutAnt.style.left = '20px';
    }
    
    // Clear worker ants
    if (workerAnts) {
        workerAnts.innerHTML = '';
    }
    
    // Reset button
    if (startBtn) {
        startBtn.textContent = 'Start Ant Trail Demo';
        startBtn.disabled = false;
    }
    
    // Reset explanation
    if (explanation) {
        explanation.textContent = 'Click "Start Demo" to see how one ant creates a chemical trail for others to follow!';
    }
}

/**
 * Initialize Vision Comparison Demo
 */
function initializeVisionComparison() {
    const distanceSlider = document.getElementById('distanceSlider');
    const distanceValue = document.getElementById('distanceValue');
    const humanView = document.getElementById('humanView');
    const eagleView = document.getElementById('eagleView');
    const eagleFact = document.getElementById('eagleFact');
    
    if (!distanceSlider) return;
    
    distanceSlider.addEventListener('input', updateVisionComparison);
    updateVisionComparison(); // Initial setup
}

function updateVisionComparison() {
    const distance = parseInt(document.getElementById('distanceSlider').value);
    const distanceValue = document.getElementById('distanceValue');
    const humanView = document.getElementById('humanView');
    const eagleView = document.getElementById('eagleView');
    const eagleFact = document.getElementById('eagleFact');
    
    if (!distanceValue) return;
    
    distanceValue.textContent = `${distance} meters`;
    
    // Calculate visibility for human vs eagle
    // Eagles see 4x better, so at distance X, human sees like distance X*4
    const humanVisibility = Math.max(0.1, 1 - (distance / 20));
    const eagleVisibility = Math.max(0.3, 1 - (distance / 80));
    
    // Update human view
    if (humanView) {
        const roti = humanView.querySelector('.roti');
        if (roti) {
            roti.style.opacity = humanVisibility;
            roti.style.transform = `scale(${0.3 + humanVisibility * 0.7})`;
        }
    }
    
    // Update eagle view  
    if (eagleView) {
        const roti = eagleView.querySelector('.roti');
        if (roti) {
            roti.style.opacity = eagleVisibility;
            roti.style.transform = `scale(${0.5 + eagleVisibility * 0.5})`;
        }
    }
    
    // Update fact
    if (eagleFact) {
        if (distance <= 8) {
            eagleFact.textContent = 'At this distance, both can see clearly, but eagles see much more detail!';
        } else if (distance <= 20) {
            eagleFact.textContent = 'Eagles can still see clearly while humans struggle to make out details!';
        } else {
            eagleFact.textContent = 'Eagles can spot prey from this distance while humans see almost nothing!';
        }
    }
}

function showEyeExperiment() {
    const modal = createModal('Eye Experiment Results', `
        <div class="experiment-result">
            <h4>Why was it easier with both eyes?</h4>
            <p><strong>Two eyes help you judge distance!</strong></p>
            <ul>
                <li>With one eye: Hard to tell how far things are</li>
                <li>With both eyes: Your brain combines the images to judge distance perfectly</li>
            </ul>
            <p>This is why most predator animals (like tigers) have eyes in front of their heads - better for hunting!</p>
            <p>Prey animals (like rabbits) have eyes on the sides - better for spotting danger from all directions!</p>
        </div>
    `);
    markActivityComplete('eye-experiment');
}

/**
 * Initialize Tiger Showcase
 */
function initializeTigerShowcase() {
    const abilityCards = document.querySelectorAll('.ability-card');
    const tigerFace = document.getElementById('tigerFace');
    
    abilityCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove active from all cards
            abilityCards.forEach(c => c.classList.remove('active'));
            // Add active to clicked card
            card.classList.add('active');
            
            const ability = card.dataset.ability;
            highlightTigerFeature(ability);
        });
    });
    
    initializeSoundDemo();
    initializeNightVisionDemo();
}

function highlightTigerFeature(ability) {
    const tigerFace = document.getElementById('tigerFace');
    if (!tigerFace) return;
    
    // Reset all highlights
    tigerFace.querySelectorAll('[data-sense]').forEach(el => {
        el.style.animation = 'none';
    });
    
    // Highlight specific feature
    const feature = tigerFace.querySelector(`[data-sense="${ability}"]`);
    if (feature) {
        feature.style.animation = 'pulse 1s ease-in-out infinite';
    }
}

function initializeSoundDemo() {
    const soundBtns = document.querySelectorAll('.sound-btn');
    
    soundBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const soundType = btn.dataset.sound;
            playTigerSoundDemo(soundType);
        });
    });
}

function playTigerSoundDemo(soundType) {
    const explanation = document.querySelector('.sound-explanation');
    
    if (soundType === 'leaves') {
        explanation.textContent = 'Tigers know this is just wind blowing leaves - no danger or prey here.';
        explanation.style.color = '#4caf50';
    } else if (soundType === 'animal') {
        explanation.textContent = 'Tigers recognize this as potential prey moving - time to hunt!';
        explanation.style.color = '#ff5722';
    }
    
    // Reset color after 3 seconds
    setTimeout(() => {
        explanation.style.color = '';
        explanation.textContent = 'Tigers\' ears can move in different directions to catch sounds from all around!';
    }, 3000);
}

function initializeNightVisionDemo() {
    const nightScene = document.getElementById('nightVision');
    if (!nightScene) return;
    
    // Animate night vision comparison
    setInterval(() => {
        const humanVis = nightScene.querySelector('.human-visibility');
        const tigerVis = nightScene.querySelector('.tiger-visibility');
        
        if (humanVis && tigerVis) {
            humanVis.style.opacity = humanVis.style.opacity === '0.3' ? '0.1' : '0.3';
            tigerVis.style.opacity = tigerVis.style.opacity === '1' ? '0.8' : '1';
        }
    }, 2000);
}

function simulateRoar() {
    const roarDistance = document.getElementById('roarDistance');
    if (!roarDistance) return;
    
    // Clear existing circles
    roarDistance.innerHTML = '';
    
    // Create expanding sound circles
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const circle = document.createElement('div');
            circle.className = 'sound-circle';
            circle.style.cssText = `
                position: absolute;
                border: 2px solid #ff9800;
                border-radius: 50%;
                width: 50px;
                height: 50px;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
                animation: expandSound 2s ease-out forwards;
                opacity: 0.8;
            `;
            roarDistance.appendChild(circle);
            
            // Add distance label
            setTimeout(() => {
                const label = document.createElement('div');
                label.textContent = `${(i + 1)} km`;
                label.style.cssText = `
                    position: absolute;
                    right: 10px;
                    top: ${20 + i * 30}px;
                    color: #ff9800;
                    font-weight: bold;
                `;
                roarDistance.appendChild(label);
            }, 500 + i * 200);
            
        }, i * 700);
    }
    
    markActivityComplete('tiger-roar');
}

/**
 * Initialize Hearing Experiment
 */
function initializeHearingExperiment() {
    // This would typically integrate with device audio if available
    // For now, we'll simulate the experience
}

function startHearingTest(type) {
    const results = document.getElementById('hearingResults');
    if (!results) return;
    
    if (type === 'normal') {
        results.innerHTML = `
            <h5>Normal Hearing Test</h5>
            <p>You probably heard some sounds, but they might have been faint or unclear.</p>
        `;
        results.style.backgroundColor = '#fff3e0';
    } else if (type === 'cupped') {
        results.innerHTML = `
            <h5>Cupped Ears Test</h5>
            <p>🎉 Sounds were clearer and louder! Your hands worked like bigger ears, collecting more sound waves.</p>
            <p><strong>This is exactly why elephants have such huge ears!</strong></p>
        `;
        results.style.backgroundColor = '#e8f5e8';
        markActivityComplete('hearing-test');
    }
}

/**
 * Initialize Sleep Comparison
 */
function initializeSleepComparison() {
    const sleepItems = document.querySelectorAll('.animal-sleep-item');
    
    sleepItems.forEach(item => {
        item.addEventListener('click', () => {
            const animal = item.dataset.animal;
            showSleepFacts(animal);
        });
    });
    
    // Animate clocks
    animateSleepClocks();
}

function animateSleepClocks() {
    const clocks = document.querySelectorAll('.sleep-clock');
    
    clocks.forEach(clock => {
        const hours = parseInt(clock.dataset.hours);
        const sleepPortion = clock.querySelector('.sleep-portion');
        
        if (sleepPortion) {
            // Animate the sleep portion
            sleepPortion.style.animation = 'fillClock 2s ease-in-out';
        }
    });
}

function showSleepFacts(animal) {
    const facts = {
        'sloth': 'Sloths are the ultimate sleepyheads! They hang upside down for 17 hours and only move between 8 trees in their entire 40-year life!',
        'cat': 'Cats sleep 12 hours a day and can fall asleep almost anywhere! They\'re always ready to pounce when awake.',
        'human': 'Humans need about 8 hours of sleep to stay healthy and learn well. You spend 1/3 of your life sleeping!',
        'giraffe': 'Giraffes barely sleep 2 hours! They have to stay alert for predators and their long necks make lying down difficult.'
    };
    
    const modal = createModal(`${animal.charAt(0).toUpperCase() + animal.slice(1)} Sleep Facts`, `
        <div class="sleep-facts">
            <p>${facts[animal]}</p>
        </div>
    `);
}

function revealWinterSleep() {
    const winterAnswer = document.getElementById('winterAnswer');
    if (winterAnswer) {
        winterAnswer.style.display = 'block';
        winterAnswer.style.animation = 'fadeIn 0.5s ease-in';
        markActivityComplete('winter-sleep');
    }
}

/**
 * Initialize Conservation Actions
 */
function initializeConservationActions() {
    const actionCheckboxes = document.querySelectorAll('.action-checkbox input[type="checkbox"]');
    
    actionCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const checkedCount = document.querySelectorAll('.action-checkbox input[type="checkbox"]:checked').length;
            
            if (checkedCount === actionCheckboxes.length) {
                showConservationCelebration();
            }
        });
    });
}

function showConservationCelebration() {
    const modal = createModal('Conservation Champion! 🏆', `
        <div class="conservation-celebration">
            <h3>🌟 You're a Wildlife Protection Hero!</h3>
            <p>By committing to all these actions, you're helping protect tigers and other amazing animals!</p>
            <p>Remember: Every small action makes a big difference for our planet's incredible creatures.</p>
        </div>
    `);
    markActivityComplete('conservation-pledge');
}

/**
 * Quiz Functions
 */
function checkDogUsesAnswer() {
    const answer = document.getElementById('dogUsesAnswer');
    if (!answer) return;
    
    const userAnswer = answer.value.trim();
    
    if (userAnswer.length > 20) {
        const modal = createModal('Great Thinking! 🐕', `
            <div class="answer-feedback">
                <h4>Your Ideas:</h4>
                <p>"${userAnswer}"</p>
                <h4>Common Uses of Dogs' Super Smell:</h4>
                <ul>
                    <li>Police dogs find hidden drugs and explosives</li>
                    <li>Search and rescue dogs find missing people</li>
                    <li>Medical dogs detect diseases</li>
                    <li>Guide dogs help people navigate safely</li>
                </ul>
                <p>Dogs truly are humans' best friends with super senses!</p>
            </div>
        `);
        markActivityComplete('dog-uses-question');
    } else {
        alert('Try to think of more ways humans use dogs\' amazing sense of smell! Think about police work, finding people, or detecting things.');
    }
}

/**
 * Utility Functions
 */
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'interactive-modal';
    modal.innerHTML = `
        <div class="modal-backdrop"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close" onclick="closeModal(this)">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles if not already present
    if (!document.getElementById('modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'modal-styles';
        styles.textContent = `
            .interactive-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .modal-backdrop {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                cursor: pointer;
            }
            .modal-content {
                position: relative;
                background: white;
                border-radius: 16px;
                max-width: 500px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            }
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 20px;
                border-bottom: 1px solid #eee;
            }
            .modal-close {
                background: none;
                border: none;
                font-size: 24px;
                cursor: pointer;
                color: #999;
            }
            .modal-close:hover {
                color: #333;
            }
            .modal-body {
                padding: 20px;
            }
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.1); }
            }
            @keyframes expandSound {
                from { width: 50px; height: 50px; opacity: 0.8; }
                to { width: 300px; height: 300px; opacity: 0; }
            }
            @keyframes fillClock {
                from { transform: rotate(0deg); }
                to { transform: rotate(var(--sleep-angle, 180deg)); }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Close modal when clicking backdrop
    modal.querySelector('.modal-backdrop').addEventListener('click', () => {
        closeModal(modal.querySelector('.modal-close'));
    });
    
    return modal;
}

function closeModal(closeBtn) {
    const modal = closeBtn.closest('.interactive-modal');
    if (modal) {
        modal.remove();
    }
}

function markActivityComplete(activityId) {
    window.SuperSensesInteractive.completedActivities.add(activityId);
    
    // Show achievement if multiple activities completed
    if (window.SuperSensesInteractive.completedActivities.size >= 3) {
        showAchievement('Super Senses Explorer! 🏆', 'You\'ve completed multiple interactive activities!');
    }
}

function showAchievement(title, message) {
    const achievement = document.getElementById('achievement-notification');
    if (achievement) {
        achievement.innerHTML = `
            <div class="achievement-content">
                <div class="achievement-icon">🏆</div>
                <div class="achievement-text">
                    <h4>${title}</h4>
                    <p>${message}</p>
                </div>
            </div>
        `;
        achievement.classList.add('show');
        
        setTimeout(() => {
            achievement.classList.remove('show');
        }, 4000);
    }
}

/**
 * Initialize all interactive elements when chapter loads
 */
function initializeSuperSensesChapter() {
    // Wait for DOM to be ready
    setTimeout(() => {
        initializeAntTrailDemo();
        initializeVisionComparison();
        initializeTigerShowcase();
        initializeHearingExperiment();
        initializeSleepComparison();
        initializeConservationActions();
        
        console.log('✅ Super Senses interactive elements initialized');
    }, 500);
}

// Auto-initialize if DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSuperSensesChapter);
} else {
    initializeSuperSensesChapter();
}

// Export for global access
window.SuperSensesInteractive.init = initializeSuperSensesChapter;
    