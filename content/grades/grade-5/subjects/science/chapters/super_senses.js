/**
 * Kalike - Super Senses Interactive Chapter
 * Based on Grade 5 Science textbook content
 */

export const chapterData = {
    id: 'super-senses',
    title: 'Super Senses',
    subtitle: 'Discover the amazing world of animal senses - better than humans!',
    
    metadata: {
        estimatedTime: '25-30 minutes',
        difficulty: 'beginner',
        activities: 6,
        achievements: ['sense-explorer', 'ant-expert', 'tiger-tracker'],
        standards: ['5-LS1-1', 'K-ESS3-1'],
        totalSections: 8
    },

    hero: {
        title: 'Super Senses',
        subtitle: 'Have you ever wondered how a sleeping dog hears your footsteps, or how ants find sweet food so quickly?',
        backgroundImage: 'assets/subjects/science/images/animals/super-senses-hero.jpg',
        hookQuestion: "Why does it happen? Animals have senses much more powerful than ours!"
    },

    sections: [
        {
            id: 'introduction',
            title: 'Amazing Animal Experiences',
            type: 'story-intro',
            content: `
                <div class="story-scenarios">
                    <div class="scenario-card">
                        <div class="scenario-icon">🐕</div>
                        <h4>The Sleeping Dog</h4>
                        <p>As you walked softly past a sleeping dog, its ears shot up at once.</p>
                    </div>
                    <div class="scenario-card">
                        <div class="scenario-icon">🦅</div>
                        <h4>The Eagle's Lunch</h4>
                        <p>You were eating in the playground, an eagle flew down and took away your roti.</p>
                    </div>
                    <div class="scenario-card">
                        <div class="scenario-icon">🐜</div>
                        <h4>The Sweet Discovery</h4>
                        <p>You dropped something sweet on the ground and within minutes many ants collected around it.</p>
                    </div>
                </div>
                
                <div class="chapter-question">
                    <div class="question-bubble">
                        <h3>🤔 Why does it happen? Think and tell!</h3>
                        <p>Animals have different senses just like us - they can see, hear, taste, smell and feel. But some animals have <strong>super-powered senses</strong> that are much better than ours!</p>
                    </div>
                </div>
            `
        },
        
        {
            id: 'ant-trail-experiment',
            title: '🐜 How Ants Find Food',
            type: 'interactive-demo',
            demoType: 'ant-communication',
            content: `
                <div class="experiment-intro">
                    <p>Let's discover the secret of how ants communicate and find food so quickly!</p>
                </div>
                
                <div class="demo-container" id="antTrailDemo">
                    <div class="forest-ground">
                        <div class="food-source" id="foodSource">🍯</div>
                        <div class="ant-home" id="antHome">🏠</div>
                        <canvas id="trailCanvas" width="600" height="300"></canvas>
                        <div class="ant" id="scoutAnt">🐜</div>
                        <div class="ant-group" id="workerAnts"></div>
                    </div>
                    
                    <div class="demo-controls">
                        <button class="demo-btn" id="startAntDemo">Start Ant Trail Demo</button>
                        <button class="demo-btn secondary" id="resetAntDemo">Reset</button>
                        <div class="demo-explanation" id="antExplanation">
                            Click "Start Demo" to see how one ant creates a chemical trail for others to follow!
                        </div>
                    </div>
                </div>
                
                <div class="experiment-section">
                    <h4>🧪 Try This at Home!</h4>
                    <div class="experiment-steps">
                        <div class="step">
                            <span class="step-number">1</span>
                            <p>Drop some sugar or jaggery on the ground</p>
                        </div>
                        <div class="step">
                            <span class="step-number">2</span>
                            <p>Wait and observe - How long did it take for ants to come?</p>
                        </div>
                        <div class="step">
                            <span class="step-number">3</span>
                            <p>Did one ant come first or many together?</p>
                        </div>
                        <div class="step">
                            <span class="step-number">4</span>
                            <p>Do they move in a line?</p>
                        </div>
                    </div>
                </div>
                
                <div class="science-fact">
                    <h4>🧬 The Science Behind It</h4>
                    <p>Ants leave special chemicals called <strong>pheromones</strong> on the ground as they walk. Other ants can smell these chemicals and follow the trail to find food. The more ants use the trail, the stronger the smell becomes!</p>
                </div>
            `
        },
        
        {
            id: 'animal-smell-powers',
            title: '👃 Amazing Smell Powers',
            type: 'interactive-content',
            content: `
                <div class="smell-powers-grid">
                    <div class="animal-card" data-animal="dog">
                        <div class="animal-image">🐕</div>
                        <h4>Dogs</h4>
                        <p>Can smell things 10,000 times better than humans! They help police find hidden things.</p>
                        <button class="learn-more-btn" data-info="dog-smell">Learn More</button>
                    </div>
                    
                    <div class="animal-card" data-animal="silkworm">
                        <div class="animal-image">🐛</div>
                        <h4>Silk Worms</h4>
                        <p>"I can find my female worm from many kilometres away by her smell!"</p>
                        <button class="learn-more-btn" data-info="silkworm-smell">Amazing!</button>
                    </div>
                    
                    <div class="animal-card" data-animal="mosquito">
                        <div class="animal-image">🦟</div>
                        <h4>Mosquitoes</h4>
                        <p>They find you by the smell of your body, your feet, and your body heat!</p>
                        <button class="learn-more-btn" data-info="mosquito-smell">Yikes!</button>
                    </div>
                </div>
                
                <div class="interactive-question">
                    <h4>🤔 Think About This</h4>
                    <p>Have you seen a dog sniffing here and there? Dogs mark their area with their smell. They know if another dog came to their area just by smelling!</p>
                    
                    <div class="question-box">
                        <label>What are 3 ways humans use dogs' amazing sense of smell?</label>
                        <textarea id="dogUsesAnswer" placeholder="Think about police work, finding people, detecting things..."></textarea>
                        <button onclick="checkDogUsesAnswer()">Share Your Ideas</button>
                    </div>
                </div>
            `
        },
        
        {
            id: 'vision-comparison',
            title: '👁️ Super Vision Powers',
            type: 'interactive-demo',
            demoType: 'vision-comparison',
            content: `
                <div class="vision-intro">
                    <h4>Did you know some birds can see 4 times farther than humans?</h4>
                    <p>Eagles, kites, and vultures have incredible eyesight. What they can see from 8 meters away, we can only see from 2 meters!</p>
                </div>
                
                <div class="vision-demo" id="visionDemo">
                    <div class="distance-slider-container">
                        <label>Distance from eagle:</label>
                        <input type="range" id="distanceSlider" min="2" max="50" value="8" step="2">
                        <span id="distanceValue">8 meters</span>
                    </div>
                    
                    <div class="vision-comparison">
                        <div class="vision-view human-view">
                            <h5>👤 What Human Sees</h5>
                            <div class="view-content" id="humanView">
                                <div class="roti" style="opacity: 0.3; transform: scale(0.5);">🫓</div>
                            </div>
                        </div>
                        
                        <div class="vision-view eagle-view">
                            <h5>🦅 What Eagle Sees</h5>
                            <div class="view-content" id="eagleView">
                                <div class="roti" style="opacity: 1; transform: scale(1);">🫓</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="vision-facts">
                        <p><strong>Amazing fact:</strong> <span id="eagleFact">At this distance, the eagle can clearly see the roti while humans can barely make it out!</span></p>
                    </div>
                </div>
                
                <div class="eye-position-demo">
                    <h4>🦆 Where Are the Eyes?</h4>
                    <p>Most birds have eyes on the sides of their heads. This helps them see danger from all directions!</p>
                    
                    <div class="eye-experiment">
                        <div class="experiment-instruction">
                            <p><strong>Try this:</strong> Close one eye and try to catch a ball. Then try with both eyes open. Which was easier?</p>
                            <button class="experiment-btn" onclick="showEyeExperiment()">See Why This Happens</button>
                        </div>
                    </div>
                </div>
            `
        },
        
        {
            id: 'tiger-senses',
            title: '🐅 Tiger Super Senses',
            type: 'interactive-showcase',
            content: `
                <div class="tiger-showcase">
                    <div class="tiger-image-container">
                        <div class="tiger-face" id="tigerFace">
                            <div class="tiger-eye left-eye" data-sense="vision">👁️</div>
                            <div class="tiger-eye right-eye" data-sense="vision">👁️</div>
                            <div class="tiger-whiskers left-whiskers" data-sense="whiskers">|||</div>
                            <div class="tiger-whiskers right-whiskers" data-sense="whiskers">|||</div>
                            <div class="tiger-ears" data-sense="hearing">📡</div>
                            <div class="tiger-nose" data-sense="smell">👃</div>
                        </div>
                    </div>
                    
                    <div class="tiger-abilities">
                        <div class="ability-card active" data-ability="vision">
                            <h4>🌙 Night Vision</h4>
                            <p>Tigers can see <strong>6 times better</strong> at night than humans!</p>
                            <div class="ability-demo">
                                <div class="night-scene" id="nightVision">
                                    <div class="visibility human-visibility">Human sees: Very dark 🌚</div>
                                    <div class="visibility tiger-visibility">Tiger sees: Clear as day! 🐅</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="ability-card" data-ability="hearing">
                            <h4>👂 Super Hearing</h4>
                            <p>Tigers can tell the difference between rustling leaves and an animal walking on grass!</p>
                            <div class="sound-demo">
                                <button class="sound-btn" data-sound="leaves">🍃 Leaves</button>
                                <button class="sound-btn" data-sound="animal">🦌 Animal</button>
                                <p class="sound-explanation">Tigers' ears can move in different directions to catch sounds from all around!</p>
                            </div>
                        </div>
                        
                        <div class="ability-card" data-ability="whiskers">
                            <h4>😺 Sensitive Whiskers</h4>
                            <p>Tiger whiskers can sense tiny movements and vibrations in the air!</p>
                            <div class="whisker-demo">
                                <p>This helps tigers hunt in complete darkness and sense prey nearby.</p>
                            </div>
                        </div>
                        
                        <div class="ability-card" data-ability="roar">
                            <h4>🔊 Powerful Roar</h4>
                            <p>A tiger's roar can be heard up to <strong>3 kilometers</strong> away!</p>
                            <div class="roar-demo">
                                <button class="roar-btn" onclick="simulateRoar()">Hear the Distance 📢</button>
                                <div class="distance-circles" id="roarDistance"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="tiger-territory">
                    <h4>🗺️ Tiger Territory</h4>
                    <p>Each tiger has its own area that can be several kilometers wide. They mark it with their scent so other tigers know to stay away!</p>
                </div>
            `
        },
        
        {
            id: 'hearing-experiment',
            title: '👂 Test Your Hearing',
            type: 'interactive-experiment',
            content: `
                <div class="hearing-experiment">
                    <h4>🔬 Experiment: Cupping Your Ears</h4>
                    <p>Let's discover how animals with big ears hear better!</p>
                    
                    <div class="experiment-steps">
                        <div class="step-card">
                            <span class="step-num">1</span>
                            <div class="step-content">
                                <h5>Normal Hearing</h5>
                                <p>Ask a friend to whisper something from across the room</p>
                                <button class="step-btn" onclick="startHearingTest('normal')">Try Normal Hearing</button>
                            </div>
                        </div>
                        
                        <div class="step-card">
                            <span class="step-num">2</span>
                            <div class="step-content">
                                <h5>Cup Your Ears</h5>
                                <p>Put your hands behind your ears like big elephant ears!</p>
                                <div class="ear-demo">
                                    <div class="ear-illustration">👂➡️🤲👂</div>
                                </div>
                                <button class="step-btn" onclick="startHearingTest('cupped')">Try Cupped Hearing</button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="hearing-results" id="hearingResults">
                        <h5>What did you notice?</h5>
                        <p>When you cupped your ears, sounds became clearer and louder! This is why elephants have such big ears.</p>
                    </div>
                </div>
                
                <div class="animal-ears-comparison">
                    <h4>🐘 Big Ears vs Small Ears</h4>
                    <div class="ears-grid">
                        <div class="ear-animal">
                            <div class="animal-icon">🐘</div>
                            <h5>Elephant</h5>
                            <p>Huge ears = Amazing hearing!</p>
                        </div>
                        <div class="ear-animal">
                            <div class="animal-icon">🐰</div>
                            <h5>Rabbit</h5>
                            <p>Long ears = Hear predators coming</p>
                        </div>
                        <div class="ear-animal">
                            <div class="animal-icon">🐦</div>
                            <h5>Birds</h5>
                            <p>Hidden ears under feathers</p>
                        </div>
                        <div class="ear-animal">
                            <div class="animal-icon">🐍</div>
                            <h5>Snake</h5>
                            <p>No ears! Feels vibrations instead</p>
                        </div>
                    </div>
                </div>
            `
        },
        
        {
            id: 'sleep-patterns',
            title: '😴 Animal Sleep Champions',
            type: 'interactive-comparison',
            content: `
                <div class="sleep-intro">
                    <h4>How Long Do Animals Sleep?</h4>
                    <p>Some animals are sleepyheads, while others barely sleep at all!</p>
                </div>
                
                <div class="sleep-comparison">
                    <div class="animal-clock-container">
                        <div class="animal-sleep-item" data-animal="sloth">
                            <div class="animal-avatar">🦥</div>
                            <h5>Sloth</h5>
                            <div class="sleep-clock" data-hours="17">
                                <div class="clock-face">
                                    <div class="sleep-portion" style="--sleep-angle: 255deg;"></div>
                                    <div class="clock-center"></div>
                                </div>
                                <p><strong>17 hours!</strong> Almost all day</p>
                            </div>
                        </div>
                        
                        <div class="animal-sleep-item" data-animal="cat">
                            <div class="animal-avatar">🐱</div>
                            <h5>Cat</h5>
                            <div class="sleep-clock" data-hours="12">
                                <div class="clock-face">
                                    <div class="sleep-portion" style="--sleep-angle: 180deg;"></div>
                                    <div class="clock-center"></div>
                                </div>
                                <p><strong>12 hours</strong> Half the day</p>
                            </div>
                        </div>
                        
                        <div class="animal-sleep-item" data-animal="human">
                            <div class="animal-avatar">👦</div>
                            <h5>Human (You!)</h5>
                            <div class="sleep-clock" data-hours="8">
                                <div class="clock-face">
                                    <div class="sleep-portion" style="--sleep-angle: 120deg;"></div>
                                    <div class="clock-center"></div>
                                </div>
                                <p><strong>8 hours</strong> One-third of day</p>
                            </div>
                        </div>
                        
                        <div class="animal-sleep-item" data-animal="giraffe">
                            <div class="animal-avatar">🦒</div>
                            <h5>Giraffe</h5>
                            <div class="sleep-clock" data-hours="2">
                                <div class="clock-face">
                                    <div class="sleep-portion" style="--sleep-angle: 30deg;"></div>
                                    <div class="clock-center"></div>
                                </div>
                                <p><strong>Only 2 hours!</strong> Always alert</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="sloth-story">
                    <h4>🦥 The Ultimate Sleepyhead</h4>
                    <div class="sloth-facts">
                        <p>Sloths are the sleepiest animals on Earth! They:</p>
                        <ul>
                            <li>Sleep 17 hours hanging upside down</li>
                            <li>Live in the same tree, eating its leaves</li>
                            <li>Only move to 8 different trees in their entire 40-year life!</li>
                            <li>Come down from the tree just once a week</li>
                        </ul>
                    </div>
                </div>
                
                <div class="seasonal-sleep">
                    <h4>🥶 Winter Sleepers</h4>
                    <p>Some animals sleep for months during cold weather! Where do you think lizards go in winter?</p>
                    <button class="reveal-btn" onclick="revealWinterSleep()">Find Out!</button>
                    <div class="winter-answer" id="winterAnswer" style="display: none;">
                        <p>Lizards hide in warm, safe places and sleep deeply until spring comes. This is called hibernation!</p>
                    </div>
                </div>
            `
        },
        
        {
            id: 'conservation-action',
            title: '🌍 Protecting Amazing Animals',
            type: 'conservation-focus',
            content: `
                <div class="conservation-intro">
                    <h4>Tigers Are in Danger!</h4>
                    <p>Even though tigers have super senses and are amazing hunters, they need our help.</p>
                </div>
                
                <div class="threats-to-tigers">
                    <div class="threat-card">
                        <div class="threat-icon">🔫</div>
                        <h5>Poachers and Hunters</h5>
                        <p>Some bad people kill tigers for their skin and body parts</p>
                    </div>
                    <div class="threat-card">
                        <div class="threat-icon">🌲➡️🏠</div>
                        <h5>Losing Their Homes</h5>
                        <p>Forests are cut down for roads and buildings</p>
                    </div>
                    <div class="threat-card">
                        <div class="threat-icon">📉</div>
                        <h5>Fewer Tigers</h5>
                        <p>There are much fewer tigers now than before</p>
                    </div>
                </div>
                
                <div class="protection-efforts">
                    <h4>🛡️ How We're Helping</h4>
                    <div class="protection-grid">
                        <div class="protection-item">
                            <div class="protection-icon">🏞️</div>
                            <h5>National Parks</h5>
                            <p>Safe places where no one can hurt animals</p>
                            <ul>
                                <li>Jim Corbett National Park</li>
                                <li>Ranthambore National Park</li>
                                <li>Sundarbans National Park</li>
                            </ul>
                        </div>
                        <div class="protection-item">
                            <div class="protection-icon">👮</div>
                            <h5>Forest Guards</h5>
                            <p>Brave people who protect animals from poachers</p>
                        </div>
                        <div class="protection-item">
                            <div class="protection-icon">📚</div>
                            <h5>Learning and Caring</h5>
                            <p>Students like you learning why animals are important!</p>
                        </div>
                    </div>
                </div>
                
                <div class="student-action">
                    <h4>🙋 What Can You Do?</h4>
                    <div class="action-items">
                        <div class="action-checkbox">
                            <input type="checkbox" id="action1">
                            <label for="action1">Never buy products made from animal parts</label>
                        </div>
                        <div class="action-checkbox">
                            <input type="checkbox" id="action2">
                            <label for="action2">Tell others about protecting animals</label>
                        </div>
                        <div class="action-checkbox">
                            <input type="checkbox" id="action3">
                            <label for="action3">Visit national parks to support them</label>
                        </div>
                        <div class="action-checkbox">
                            <input type="checkbox" id="action4">
                            <label for="action4">Respect animals and their homes</label>
                        </div>
                    </div>
                </div>
            `
        },
        
        {
            id: 'chapter-quiz',
            title: '🧠 Test Your Super Senses Knowledge',
            type: 'comprehensive-quiz',
            questions: [
                {
                    id: 'q1',
                    question: 'What special chemicals do ants use to create trails for other ants to follow?',
                    type: 'multiple-choice',
                    options: [
                        'Hormones',
                        'Pheromones',
                        'Enzymes',
                        'Vitamins'
                    ],
                    correct: 1,
                    explanation: 'Pheromones are special chemical signals that ants release to communicate with each other and mark trails to food sources.',
                    points: 10
                },
                {
                    id: 'q2',
                    question: 'How much better can eagles see compared to humans?',
                    type: 'multiple-choice',
                    options: [
                        '2 times better',
                        '4 times better',
                        '6 times better',
                        '10 times better'
                    ],
                    correct: 1,
                    explanation: 'Eagles can see 4 times farther than humans! They can see clearly from 8 meters what we can only see from 2 meters.',
                    points: 10
                },
                {
                    id: 'q3',
                    question: 'How many times better can tigers see at night compared to humans?',
                    type: 'multiple-choice',
                    options: [
                        '2 times better',
                        '4 times better',
                        '6 times better',
                        '8 times better'
                    ],
                    correct: 2,
                    explanation: 'Tigers can see 6 times better at night than humans, making them excellent nighttime hunters.',
                    points: 10
                },
                {
                    id: 'q4',
                    question: 'Which animal sleeps the most hours per day?',
                    type: 'multiple-choice',
                    options: [
                        'Cat (12 hours)',
                        'Human (8 hours)',
                        'Sloth (17 hours)',
                        'Giraffe (2 hours)'
                    ],
                    correct: 2,
                    explanation: 'Sloths are the ultimate sleepyheads, sleeping 17 hours a day while hanging upside down!',
                    points: 10
                },
                {
                    id: 'q5',
                    question: 'True or False: Most birds have their eyes on the front of their heads like humans.',
                    type: 'true-false',
                    options: ['True', 'False'],
                    correct: 1,
                    explanation: 'False! Most birds have their eyes on the sides of their heads so they can see predators coming from many directions.',
                    points: 10
                },
                {
                    id: 'q6',
                    question: 'What helps tiger whiskers detect prey in the dark?',
                    type: 'multiple-choice',
                    options: [
                        'They glow in the dark',
                        'They make sound waves',
                        'They sense vibrations and movements in air',
                        'They can see through walls'
                    ],
                    correct: 2,
                    explanation: 'Tiger whiskers are super sensitive and can detect tiny vibrations and air movements, helping them hunt in complete darkness.',
                    points: 10
                }
            ]
        }
    ],
    
    assessments: [
        {
            type: 'completion',
            title: 'Super Senses Explorer!',
            description: 'Congratulations! You\'ve discovered the amazing world of animal super senses!',
            achievements: ['super-senses-explorer'],
            certificate: true
        }
    ],
    
    nextChapter: 'plant-growth',
    previousChapter: null,
    
    // Interactive JavaScript functions will be loaded separately
    interactiveFunctions: [
        'initializeAntTrailDemo',
        'initializeVisionComparison', 
        'initializeTigerShowcase',
        'initializeHearingExperiment',
        'initializeSleepComparison',
        'initializeConservationActions'
    ]
};

export default chapterData;