/**
 * Grade 5 Science - Chapter 1: Super Senses
 * Modular chapter content with interactive elements
 */

export const chapterData = {
    id: 'super-senses',
    title: 'Super Senses',
    subtitle: 'Discover how animals use their amazing senses to survive and thrive',
    
    metadata: {
        estimatedTime: '25-30 minutes',
        difficulty: 'beginner',
        activities: 8,
        achievements: ['ant-expert', 'vision-master', 'conservation-hero', 'quiz-champion'],
        standards: ['5-LS1-1', 'K-ESS3-1'],
        totalSections: 6
    },

    sections: [
        {
            id: 'intro',
            title: 'Amazing Animal Experiences',
            type: 'story',
            content: {
                intro: 'Have you ever wondered why animals seem to know things we don\'t? Let\'s explore real situations that show how animals have "super powers" compared to humans!',
                scenarios: [
                    {
                        icon: '🐕',
                        title: 'The Sleeping Dog Mystery',
                        description: 'As you walked softly past a sleeping dog, its ears shot up instantly. Even in deep sleep, the dog heard your quiet footsteps from far away!',
                        fact: 'Dogs can hear sounds 4 times fainter than humans can detect!'
                    },
                    {
                        icon: '🦅',
                        title: 'The Eagle\'s Sharp Eyes',
                        description: 'While eating in the playground, an eagle swooped down and snatched your roti. It spotted this small piece of food from hundreds of meters up in the sky!',
                        fact: 'Eagles can see a mouse from 3 kilometers away!'
                    },
                    {
                        icon: '🐜',
                        title: 'The Sweet Discovery',
                        description: 'You dropped a tiny piece of candy. Within minutes, dozens of ants appeared from nowhere and formed a perfect line to carry it away!',
                        fact: 'Ants can smell food from 10 times farther than humans!'
                    }
                ]
            }
        },
        
        {
            id: 'ants',
            title: 'The Secret Language of Ants',
            type: 'interactive',
            content: {
                description: 'Ants are master communicators who use invisible chemical messages called pheromones. These are like secret smells that only ants can detect and understand!',
                explanation: 'Pheromones are chemical compounds that ants produce in special glands. Different pheromones mean different things - some say "food this way," others warn "danger!" Scientists have discovered that ants can create over 20 different chemical messages!',
                steps: [
                    'Scout Ant Explores: A single ant leaves the nest to search for food',
                    'Chemical Trail: When food is found, the scout leaves a pheromone trail on its way back home',
                    'Message Spreads: Other ants detect this chemical signal and follow the exact same path',
                    'Trail Gets Stronger: More ants add their own pheromones, making the trail easier to follow',
                    'Efficient Harvesting: Soon hundreds of ants are working together to collect the food'
                ],
                interactive: {
                    id: 'ant-trail-demo',
                    type: 'simulation',
                    elements: ['scout-ant', 'trail-path', 'worker-ants', 'pheromone-indicators']
                },
                experiments: [
                    {
                        title: 'Block the Path',
                        description: 'Place a small obstacle in an ant trail',
                        result: 'Ants will find a way around and create a new chemical trail!'
                    },
                    {
                        title: 'Wash Away Trails',
                        description: 'Gently spray water on an ant trail',
                        result: 'Ants get confused and search for the lost scent!'
                    }
                ]
            }
        },

        {
            id: 'vision',
            title: 'Super Vision Powers',
            type: 'comparison',
            content: {
                description: 'Birds have some of the most advanced vision systems in the animal kingdom. Their eyes are specially designed for their lifestyle!',
                facts: [
                    'Predator Birds (Hawks, Eagles): Eyes face forward for precise hunting focus',
                    'Prey Birds (Pigeons, Chickens): Eyes on sides of head to watch for danger from all directions',
                    'Owls: Cannot move their eyes, so they turn their necks 270 degrees!',
                    'Eagles: See 8 times sharper than humans - can spot a rabbit from 2 miles away!',
                    'Hummingbirds: See ultraviolet colors that are invisible to humans!'
                ],
                interactive: {
                    id: 'vision-comparison',
                    type: 'slider',
                    comparison: ['human-vision', 'eagle-vision'],
                    range: [2, 100]
                }
            }
        },

        {
            id: 'hearing',
            title: 'Amazing Hearing Abilities',
            type: 'experiment',
            content: {
                description: 'Animals have much better hearing than humans, but you can improve your hearing with simple tricks!',
                experiment: {
                    title: 'The Cupped Hands Experiment',
                    description: 'Cup your hands behind your ears and listen. Sounds become clearer because you\'re collecting more sound waves - just like animal ears do naturally!',
                    steps: [
                        'Find a quiet place with some distant sounds',
                        'Listen normally and notice what you can hear',
                        'Cup both hands behind your ears like satellite dishes',
                        'Notice how sounds become clearer and louder!'
                    ]
                },
                animalFacts: [
                    'Elephants: Hear sounds too low for humans to detect',
                    'Bats: Use echolocation - they "see" with sound!',
                    'Dogs: Hear high-pitched sounds we can\'t hear',
                    'Snakes: Have no ears but feel sound vibrations through their bodies'
                ],
                warningSystems: [
                    {
                        animal: 'Langur Monkeys',
                        description: 'Act as forest guards, making specific calls when they spot tigers or leopards'
                    },
                    {
                        animal: 'Birds',
                        description: 'Create "alarm chains" - warnings spread from bird to bird across entire forests'
                    },
                    {
                        animal: 'Fish',
                        description: 'Use colors, movements, and chemical signals to warn each other of danger'
                    }
                ]
            }
        },

        {
            id: 'conservation',
            title: 'Protecting Animals and Their Super Senses',
            type: 'action',
            content: {
                description: 'Even with all their amazing abilities, many animals face serious threats from human activities. Here\'s how we can help protect them and their habitats!',
                threats: [
                    { title: 'Habitat Loss', description: 'Forests cut down for buildings and farms', icon: '🏗️' },
                    { title: 'Hunting & Poaching', description: 'Animals killed for fur, tusks, and body parts', icon: '🎯' },
                    { title: 'Pollution', description: 'Chemicals and noise damage animal senses', icon: '🏭' },
                    { title: 'Climate Change', description: 'Temperature changes affect food and shelter', icon: '🌡️' }
                ],
                tsunamiStory: {
                    title: 'The Andaman Islands Tsunami Story',
                    description: 'Before the devastating tsunami waves hit the Andaman Islands in 2004, animals sensed the danger before humans could!',
                    events: [
                        'Elephants trumpeted loudly and ran to higher ground',
                        'Dogs refused to go on their usual beach walks',
                        'Birds flew away from the coast in large flocks',
                        'Snakes came out of their hiding places'
                    ],
                    lesson: 'Many people who paid attention to animal behavior and followed them to safety survived the tsunami. Animals can sometimes be our early warning systems!'
                },
                sleepPatterns: [
                    { animal: 'Human', hours: 8, icon: '👤', fact: 'Humans are among the few animals that sleep all at once instead of taking multiple naps!' },
                    { animal: 'Cat', hours: 15, icon: '🐱', fact: 'Cats spend 70% of their lives sleeping - that\'s 13-16 hours a day!' },
                    { animal: 'Elephant', hours: 4, icon: '🐘', fact: 'Elephants often sleep standing up and only lie down for deep sleep for 1-2 hours!' },
                    { animal: 'Giraffe', hours: 2, icon: '🦒', fact: 'Giraffes have the shortest sleep requirement of any mammal!' },
                    { animal: 'Python', hours: 18, icon: '🐍', fact: 'After eating a large meal, pythons might sleep for weeks while digesting!' }
                ],
                pledges: [
                    'I will respect all animals and their habitats',
                    'I will learn more about wildlife and share knowledge',
                    'I will reduce waste and pollution in my daily life',
                    'I will support wildlife conservation efforts',
                    'I will teach others about the importance of animal senses'
                ]
            }
        },

        {
            id: 'quiz',
            title: 'Super Senses Knowledge Challenge',
            type: 'assessment',
            content: {
                description: 'Test your understanding of animal super senses! These questions test both facts and your understanding of concepts.',
                questions: [
                    {
                        question: 'What are pheromones and how do ants use them?',
                        options: [
                            'Sounds that ants make to call for help',
                            'Chemical signals that ants leave to communicate with other ants',
                            'Bright colors that ants use to scare predators',
                            'Physical movements that ants use to dance'
                        ],
                        correct: 1,
                        explanation: 'Pheromones are indeed chemical signals that ants use for communication. They create invisible trails that other ants can follow to find food, warn of danger, or mark territory.'
                    },
                    {
                        question: 'Why do predator birds (like eagles) have eyes facing forward while prey birds (like pigeons) have eyes on the sides of their heads?',
                        options: [
                            'Forward eyes look more beautiful and scary',
                            'Forward eyes help focus precisely on prey, while side eyes watch for danger from all directions',
                            'It\'s just a random difference with no purpose',
                            'Side eyes help birds fly faster'
                        ],
                        correct: 1,
                        explanation: 'Eye position is directly related to survival needs. Predators need precise focus to hunt successfully, while prey animals need wide vision to watch for danger from all directions.'
                    },
                    {
                        question: 'Based on the Andaman Islands tsunami story, what can we learn about animal senses?',
                        options: [
                            'Animals are just naturally afraid of water',
                            'Animals can detect environmental changes before humans and serve as natural early warning systems',
                            'Animals have psychic powers to predict the future',
                            'The story is just a myth with no scientific basis'
                        ],
                        correct: 1,
                        explanation: 'The tsunami story shows that animals can detect environmental changes (like ground vibrations and infrasound) that humans cannot sense, making them valuable early warning systems.'
                    },
                    {
                        question: 'If you were designing a robot to help find people trapped in earthquakes, which animal sense would be most important to copy and why?',
                        options: [
                            'Eagle eyesight because robots need to see far',
                            'Dog smell because it can detect specific human scents even under rubble',
                            'Tiger hearing because trapped people make noise',
                            'Ant pheromones because robots could leave trails'
                        ],
                        correct: 1,
                        explanation: 'Dog smell is incredibly powerful and can detect specific human scents even through debris, making it perfect for rescue operations where sight and hearing might not work.'
                    },
                    {
                        question: 'Why do different animals need different amounts of sleep, and what does this teach us about survival?',
                        options: [
                            'Bigger animals always need more sleep than smaller animals',
                            'All animals should sleep the same amount as humans',
                            'Sleep needs depend on an animal\'s lifestyle, diet, and survival requirements - predators and prey have different needs',
                            'Sleep patterns are random and don\'t affect survival'
                        ],
                        correct: 2,
                        explanation: 'Sleep patterns aren\'t random - they\'re carefully evolved based on each animal\'s lifestyle, food needs, and survival requirements. Prey animals often sleep less to watch for danger, while some predators sleep more to conserve energy.'
                    }
                ]
            }
        }
    ]
};

// Interactive Functions for Super Senses Chapter
export class SuperSensesInteractivity {
    constructor() {
        this.antDemo = {
            isRunning: false,
            elements: {}
        };
        this.currentQuizQuestion = 0;
        this.quizScore = 0;
        this.userAnswers = [];
        this.completedActivities = new Set();
    }

    initialize() {
        console.log('🎮 Initializing Super Senses interactivity...');
        
        setTimeout(() => {
            this.initializeAntDemo();
            this.initializeVisionComparison();
            this.initializeHearingTest();
            this.initializeSleepClocks();
            this.initializeConservationPledge();
            this.initializeQuiz();
            
            console.log('✅ Super Senses interactions ready');
            this.updateProgress(5);
        }, 500);
    }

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
            pheromoneIndicators: document.getElementById('pheromone-indicators')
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
                this.createWorkerAnts();

                setTimeout(() => {
                    elements.explanation.innerHTML = '<strong>Success!</strong> 🎉 The chemical communication system works perfectly!';
                    this.completeActivity('ant-demo');
                    this.updateProgress(25);
                }, 3000);
            }, 3000);
        }, 3000);
    }

    createPheromoneParticles(container) {
        if (!container) return;
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.textContent = '💨';
                particle.style.position = 'absolute';
                particle.style.left = (15 + i * 15) + '%';
                particle.style.top = '45%';
                particle.style.fontSize = '12px';
                particle.style.animation = 'fadeIn 1s ease-in-out';
                container.appendChild(particle);
            }, i * 200);
        }
    }

    createWorkerAnts() {
        const workerContainer = document.getElementById('worker-ants');
        if (!workerContainer) return;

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

    initializeVisionComparison() {
        const slider = document.getElementById('vision-distance-slider');
        if (slider) {
            slider.addEventListener('input', () => this.updateVisionComparison());
            this.updateVisionComparison();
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

        this.completeActivity('vision-comparison');
        this.updateProgress(45);
    }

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
                this.updateProgress(60);
            }
        }, 1500);
    }

    initializeSleepClocks() {
        const sleepClocks = document.querySelectorAll('.sleep-clock');
        sleepClocks.forEach(clock => {
            const sleepHours = parseInt(clock.dataset.sleep);
            const sleepPercentage = (sleepHours / 24) * 100;
            const sleepPortion = clock.querySelector('.sleep-portion');
            const wakePortion = clock.querySelector('.wake-portion');

            if (sleepPortion && wakePortion) {
                sleepPortion.style.background = '#4a5568';
                sleepPortion.style.height = sleepPercentage + '%';
                wakePortion.style.background = '#fed7aa';
                wakePortion.style.height = (100 - sleepPercentage) + '%';
            }
        });

        // Add click handlers for sleep pattern explanations
        const sleepAnimals = document.querySelectorAll('.sleep-animal');
        sleepAnimals.forEach(animal => {
            animal.addEventListener('click', (e) => {
                const animalType = e.currentTarget.dataset.animal;
                this.showSleepPattern(animalType);
            });
        });
    }

    showSleepPattern(animal) {
        const explanation = document.getElementById('sleep-explanation');
        if (!explanation) return;

        const patterns = {
            'human': {
                hours: 8,
                title: '👤 Human Sleep Pattern',
                description: 'Humans need 8 hours of continuous nighttime sleep for brain development, memory formation, and physical recovery.',
                fact: '💡 Humans are among the few animals that sleep all at once instead of taking multiple naps!'
            },
            'cat': {
                hours: 15,
                title: '🐱 Cat Sleep Pattern',
                description: 'Cats sleep 12-15 hours per day in short bursts. They\'re most active at dawn and dusk and need lots of rest between activities.',
                fact: '😴 Cats spend 70% of their lives sleeping - that\'s 13-16 hours a day!'
            },
            'elephant': {
                hours: 4,
                title: '🐘 Elephant Sleep Pattern',
                description: 'Elephants only need 3-4 hours of sleep per day! As large herbivores, they spend most time eating to get enough nutrition.',
                fact: '🌙 Elephants often sleep standing up and only lie down for deep sleep for 1-2 hours!'
            },
            'giraffe': {
                hours: 2,
                title: '🦒 Giraffe Sleep Pattern',
                description: 'Giraffes sleep only 1.5-2 hours per day in 5-minute power naps! Their height makes them vulnerable to predators.',
                fact: '⚡ Giraffes have the shortest sleep requirement of any mammal!'
            },
            'python': {
                hours: 18,
                title: '🐍 Python Sleep Pattern',
                description: 'Pythons can sleep 18-20 hours per day, especially after eating. Cold-blooded animals need less energy and more rest.',
                fact: '🍽️ After eating a large meal, pythons might sleep for weeks while digesting!'
            }
        };

        const pattern = patterns[animal];
        if (pattern) {
            explanation.innerHTML = `
                <h4>${pattern.title}</h4>
                <p><strong>${pattern.hours} hours</strong> of sleep per day</p>
                <p>${pattern.description}</p>
                <div class="sleep-fact">${pattern.fact}</div>
            `;
            this.completeActivity('sleep-patterns');
            this.updateProgress(70);
        }
    }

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
            this.completeActivity('conservation-pledge');
            this.updateProgress(80);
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

    initializeQuiz() {
        // Initialize quiz state
        this.currentQuizQuestion = 0;
        this.quizScore = 0;
        this.userAnswers = [];

        // Show only first question initially
        const questions = document.querySelectorAll('.quiz-question');
        questions.forEach((question, index) => {
            if (index === 0) {
                question.classList.add('active');
            } else {
                question.classList.remove('active');
            }
        });

        // Add click handlers to quiz options
        const quizOptions = document.querySelectorAll('.quiz-option');
        quizOptions.forEach(option => {
            option.addEventListener('click', (e) => this.handleQuizAnswer(e));
        });
    }

    handleQuizAnswer(event) {
        const button = event.target;
        const questionIndex = parseInt(button.dataset.question);
        const selectedOption = parseInt(button.dataset.option);
        const isCorrect = button.dataset.correct === 'true';

        const questionDiv = document.querySelector(`[data-question="${questionIndex}"]`);
        const options = questionDiv.querySelectorAll('.quiz-option');
        const feedback = questionDiv.querySelector('.quiz-feedback');

        // Disable all options
        options.forEach(option => option.disabled = true);

        // Store user answer
        this.userAnswers[questionIndex] = {
            selected: button.textContent,
            correct: isCorrect
        };

        // Visual feedback
        if (isCorrect) {
            button.style.background = '#28a745';
            button.style.color = 'white';
            this.quizScore++;
        } else {
            button.style.background = '#dc3545';
            button.style.color = 'white';
            // Highlight correct answer
            const correctOption = [...options].find(opt => opt.dataset.correct === 'true');
            if (correctOption) {
                correctOption.style.background = '#28a745';
                correctOption.style.color = 'white';
            }
        }

        // Show feedback
        const question = chapterData.sections.find(s => s.id === 'quiz').content.questions[questionIndex];
        feedback.innerHTML = `
            <div class="feedback-content ${isCorrect ? 'correct' : 'incorrect'}">
                <p>${isCorrect ? '✅ Excellent!' : '❌ Not quite.'} ${question.explanation}</p>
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
        }, 4000);
    }

    showNextQuestion(nextIndex) {
        const questions = document.querySelectorAll('.quiz-question');
        questions.forEach((question, index) => {
            if (index === nextIndex) {
                question.classList.add('active');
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

    completeActivity(activityId) {
        this.completedActivities.add(activityId);
        console.log(`✅ Activity completed: ${activityId}`);
        
        // Show achievement notifications
        const achievements = {
            'ant-demo': { title: 'Ant Communication Expert! 🐜', message: 'You understand how pheromones work!' },
            'vision-comparison': { title: 'Vision Master! 👁️', message: 'You explored animal super vision!' },
            'hearing-test': { title: 'Hearing Hero! 👂', message: 'You tested hearing improvements!' },
            'sleep-patterns': { title: 'Sleep Scientist! 😴', message: 'You learned about animal sleep cycles!' },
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
        if (percentage >= 50 && !this.achievements?.halfway) {
            setTimeout(() => this.showAchievement('Halfway There! 🚀', 'You\'re making excellent progress!'), 1000);
            this.achievements = { ...this.achievements, halfway: true };
        }
        if (percentage >= 100 && !this.achievements?.complete) {
            setTimeout(() => this.showAchievement('Chapter Complete! 🏆', 'You\'ve mastered Super Senses!'), 2000);
            this.achievements = { ...this.achievements, complete: true };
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

// Export the interactivity class for use by the main platform
export { SuperSensesInteractivity };