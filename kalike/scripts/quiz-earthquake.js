/**
 * Quiz for "When the Earth Shook!" Chapter
 * Test knowledge about earthquakes, safety, and disaster preparedness
 */

const earthquakeQuizQuestions = [
    {
        question: "Where did Jasma live and what disaster happened to her village?",
        options: [
            "Mumbai - flood",
            "Jaspar village in Kutch, Gujarat - earthquake",
            "Delhi - cyclone",
            "Kerala - landslide"
        ],
        correctAnswer: 1,
        explanation: "Jasma lived in Jaspar village in Kutch district of Gujarat. On January 26, 2001, a devastating earthquake destroyed her village and many others in the region."
    },
    {
        question: "When did the Bhuj earthquake occur?",
        options: [
            "On Independence Day (August 15)",
            "On Gandhi Jayanti (October 2)",
            "On Republic Day (January 26), 2001",
            "On New Year's Day (January 1)"
        ],
        correctAnswer: 2,
        explanation: "The Bhuj earthquake struck on January 26, 2001 - Republic Day - at 8:46 in the morning. This turned a day of celebration into one of India's worst natural disasters."
    },
    {
        question: "What is an earthquake?",
        options: [
            "When it rains very heavily",
            "When the ground suddenly shakes because Earth's rocky plates slip",
            "When a volcano erupts",
            "When there is a thunderstorm"
        ],
        correctAnswer: 1,
        explanation: "An earthquake happens when the Earth's huge rocky plates that slowly move get stuck against each other, then suddenly slip. This releases energy as waves that travel through the ground, making everything shake!"
    },
    {
        question: "What does 'DROP, COVER, and HOLD ON' mean during an earthquake?",
        options: [
            "Drop your belongings, cover your ears, hold on to someone",
            "Drop to the ground, take cover under a desk/table, hold on until shaking stops",
            "Drop everything and run outside immediately",
            "Drop to your knees, cover your face, hold on to a wall"
        ],
        correctAnswer: 1,
        explanation: "DROP, COVER, and HOLD ON is the most important earthquake safety rule! Drop to the ground immediately, take cover under a strong desk or table to protect from falling objects, and hold on to your shelter until the shaking completely stops."
    },
    {
        question: "Who was Motabapu and what did he do after the earthquake?",
        options: [
            "A doctor who treated injured people",
            "The village sarpanch who shared his food and water with everyone",
            "A rescue worker from the city",
            "An engineer who rebuilt houses"
        ],
        correctAnswer: 1,
        explanation: "Motabapu was the sarpanch (village head) of Jasma's village. Even though his own family suffered in the earthquake, he selflessly shared his food and water with all the villagers, showing true leadership!"
    },
    {
        question: "What should you do if you are INDOORS when an earthquake starts?",
        options: [
            "Run outside immediately",
            "Drop, cover under a table, and hold on until shaking stops",
            "Stand in the doorway and hold the frame",
            "Open all windows and doors"
        ],
        correctAnswer: 1,
        explanation: "If you're indoors during an earthquake: DROP to the ground, take COVER under a strong table or desk, and HOLD ON until shaking stops. Do NOT run outside during shaking - falling debris is very dangerous!"
    },
    {
        question: "What should you do if you are OUTDOORS when an earthquake starts?",
        options: [
            "Run into the nearest building",
            "Climb a tree for safety",
            "Move to an open space away from buildings, trees, and power lines",
            "Lie flat on the ground"
        ],
        correctAnswer: 2,
        explanation: "If you're outdoors during an earthquake, move quickly to an open space away from buildings, trees, and power lines. Buildings can shed debris, trees can fall, and power lines can snap. Stay in the open until shaking stops!"
    },
    {
        question: "What special features make buildings earthquake-safe?",
        options: [
            "Tall and narrow design",
            "Deep foundations, steel reinforcement, lightweight roofs, flexible joints",
            "Glass walls and heavy concrete roofs",
            "Wooden floors only"
        ],
        correctAnswer: 1,
        explanation: "Earthquake-safe buildings have: deep strong foundations, walls reinforced with steel rods, lightweight roofs (less damage if they fall), flexible joints (can move without breaking), and proper spacing between buildings!"
    },
    {
        question: "Why shouldn't you use elevators during or right after an earthquake?",
        options: [
            "Because they are too slow",
            "Because power can fail and you could get trapped, or the shaft could be damaged",
            "Because too many people want to use them",
            "Because stairs are faster"
        ],
        correctAnswer: 1,
        explanation: "Never use elevators during or after an earthquake! Power can fail, trapping you inside. The elevator shaft could also be damaged by the earthquake. Always use stairs to exit safely!"
    },
    {
        question: "What should an emergency kit contain?",
        options: [
            "Only food and water",
            "Only medicines and bandages",
            "Water, food, first-aid, flashlight, radio, phone numbers, documents, cash, whistle",
            "Only important documents"
        ],
        correctAnswer: 2,
        explanation: "A good emergency kit should have: drinking water for 3 days, non-perishable food, first-aid supplies, flashlight with batteries, battery-powered radio, important phone numbers on paper, cash, copies of documents in waterproof bag, and a whistle to signal for help!"
    },
    {
        question: "Why is community important during disasters?",
        options: [
            "It's not really important during disasters",
            "People helping each other provides physical help, emotional support, and hope",
            "Only for organizing celebrations",
            "Just to share information"
        ],
        correctAnswer: 1,
        explanation: "Community is crucial during disasters! Neighbors help rescue each other, people share resources, volunteers provide assistance, and everyone supports each other emotionally. Jasma learned that humanity becomes stronger when people care for each other!"
    },
    {
        question: "What is the purpose of a building's foundation?",
        options: [
            "Just to make the building look good",
            "To support the entire structure and keep it stable when ground shakes",
            "To store water underground",
            "To make the building taller"
        ],
        correctAnswer: 1,
        explanation: "The foundation is the part that goes into the ground and supports the entire building. For earthquake-safe buildings, foundations must be very strong and go deep into solid ground to keep the building stable when the ground shakes!"
    },
    {
        question: "What is a flood?",
        options: [
            "When rivers overflow and water covers normally dry land",
            "When it rains for one hour",
            "When snow melts",
            "When there's a water shortage"
        ],
        correctAnswer: 0,
        explanation: "Floods happen when water overflows onto normally dry land. In India, floods often occur during monsoon when rivers overflow from heavy rain. Floodwater can submerge villages, destroy homes and crops, and wash away roads!"
    },
    {
        question: "What is a cyclone?",
        options: [
            "A type of rain",
            "A powerful rotating storm with very strong winds and heavy rain",
            "A small whirlwind",
            "An earthquake in the ocean"
        ],
        correctAnswer: 1,
        explanation: "Cyclones are powerful rotating storms with very strong winds and heavy rain. They form over warm ocean water and hit coastal areas. The strong winds can destroy buildings, uproot trees, and create huge waves that flood coastal areas!"
    },
    {
        question: "What is a drought?",
        options: [
            "Too much rain",
            "When an area receives much less rainfall than normal for a long time",
            "A type of storm",
            "Heavy snowfall"
        ],
        correctAnswer: 1,
        explanation: "Drought happens when an area receives much less rainfall than normal for a long time. Without rain, crops fail, water sources dry up, and people face water scarcity. Droughts can last months or even years!"
    },
    {
        question: "What causes landslides?",
        options: [
            "Too much sunshine",
            "Strong winds",
            "Heavy rain makes soil on slopes heavy and loose, causing it to slide down",
            "Earthquakes only"
        ],
        correctAnswer: 2,
        explanation: "Landslides happen when soil and rocks on slopes slide down, often during heavy rain. Water makes the soil heavy and loose, causing it to slip. Cutting trees on slopes increases landslide risk because tree roots help hold soil in place!"
    },
    {
        question: "Who helped rebuild villages after the Bhuj earthquake?",
        options: [
            "Only the villagers themselves",
            "Scientists, engineers, architects, volunteers, doctors, and the army",
            "Only the government",
            "Only foreign countries"
        ],
        correctAnswer: 1,
        explanation: "Many people helped after the Bhuj earthquake: scientists studied the earthquake, engineers and architects designed earthquake-safe buildings, doctors treated the injured, volunteers helped with rescue and distribution, and the army provided tents and security. Everyone worked together!"
    },
    {
        question: "What is trauma and how does it affect disaster survivors?",
        options: [
            "A physical injury only",
            "Deep emotional shock from terrible experiences; causes nightmares, fear, and difficulty forgetting",
            "A type of disease",
            "Being tired after hard work"
        ],
        correctAnswer: 1,
        explanation: "Trauma is deep emotional shock from terrible experiences. Disaster survivors, especially children, can experience trauma - having nightmares (like Jasma), feeling scared, or being unable to forget what happened. Recovery takes time, support, and sometimes professional help."
    },
    {
        question: "How can you help others during disasters?",
        options: [
            "Send old and broken items to affected areas",
            "Spread rumors to keep people informed",
            "Donate useful supplies, volunteer, share correct information, follow authority instructions",
            "Crowd disaster areas to see what's happening"
        ],
        correctAnswer: 2,
        explanation: "To help during disasters: donate essential supplies (food, water, medicines, clothes), volunteer if trained, share correct information and avoid rumors, follow instructions from authorities, don't crowd disaster areas. Even small actions matter - today you help someone, tomorrow someone might help you!"
    },
    {
        question: "Why shouldn't you run outside during an earthquake if you're indoors?",
        options: [
            "Because it's too slow",
            "Because falling debris from buildings outside is very dangerous",
            "Because the ground outside is not stable",
            "Because you might get lost"
        ],
        correctAnswer: 1,
        explanation: "During shaking, DO NOT run outside! Falling debris from buildings - bricks, glass, concrete - is extremely dangerous and can seriously injure or kill you. It's safer to drop, cover under a desk, and hold on indoors until shaking stops!"
    }
];

// Quiz functionality
(function() {
    const quizContainer = document.getElementById('quiz-container');
    if (!quizContainer) return;

    let currentQuestion = 0;
    let score = 0;
    let answers = [];

    function initQuiz() {
        quizContainer.innerHTML = `
            <div class="quiz-interface">
                <div class="quiz-header">
                    <h4>📝 Earthquake Safety Quiz</h4>
                    <p>Test your knowledge about earthquakes, disasters, and safety!</p>
                    <div class="quiz-progress">
                        Question <span id="current-q">0</span> of ${earthquakeQuizQuestions.length}
                    </div>
                </div>

                <div id="quiz-content" class="quiz-content">
                    <button onclick="startQuiz()" class="start-quiz-btn">🚀 Start Quiz</button>
                </div>

                <div id="quiz-result" class="quiz-result"></div>
            </div>

            <style>
                .quiz-interface {
                    background: white;
                    padding: 1.5rem;
                    border-radius: 12px;
                }

                .quiz-header {
                    background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
                    padding: 1.5rem;
                    border-radius: 8px;
                    margin-bottom: 1.5rem;
                    text-align: center;
                }

                .quiz-header h4 {
                    color: #dc2626;
                    margin-bottom: 0.5rem;
                }

                .quiz-progress {
                    margin-top: 1rem;
                    font-weight: 600;
                    color: #dc2626;
                }

                .quiz-content {
                    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
                    padding: 2rem;
                    border-radius: 8px;
                    margin-bottom: 1.5rem;
                    min-height: 300px;
                }

                .start-quiz-btn {
                    padding: 1rem 3rem;
                    background: #dc2626;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    font-size: 1.2rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: block;
                    margin: 2rem auto;
                }

                .start-quiz-btn:hover {
                    background: #991b1b;
                    transform: scale(1.05);
                }

                .question-text {
                    font-size: 1.2rem;
                    font-weight: 600;
                    color: #1f2937;
                    margin-bottom: 1.5rem;
                }

                .options-list {
                    list-style: none;
                    padding: 0;
                }

                .option-btn {
                    width: 100%;
                    padding: 1rem;
                    margin: 0.5rem 0;
                    background: white;
                    border: 3px solid #3b82f6;
                    border-radius: 8px;
                    text-align: left;
                    cursor: pointer;
                    font-size: 1rem;
                    transition: all 0.3s ease;
                }

                .option-btn:hover {
                    background: #dbeafe;
                    transform: translateX(5px);
                }

                .option-btn.correct {
                    border-color: #16a34a;
                    background: #dcfce7;
                }

                .option-btn.incorrect {
                    border-color: #dc2626;
                    background: #fee2e2;
                }

                .option-btn:disabled {
                    cursor: not-allowed;
                }

                .explanation-box {
                    background: #fef3c7;
                    border-left: 4px solid #f59e0b;
                    padding: 1rem;
                    margin-top: 1rem;
                    border-radius: 8px;
                }

                .explanation-box strong {
                    color: #d97706;
                }

                .next-btn {
                    padding: 0.75rem 2rem;
                    background: #dc2626;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    font-weight: 600;
                    cursor: pointer;
                    margin-top: 1rem;
                    transition: all 0.3s ease;
                }

                .next-btn:hover {
                    background: #991b1b;
                    transform: scale(1.05);
                }

                .quiz-result {
                    background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
                    padding: 2rem;
                    border-radius: 8px;
                    text-align: center;
                }

                .quiz-result.poor {
                    background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
                }

                .result-score {
                    font-size: 3rem;
                    font-weight: bold;
                    color: #16a34a;
                    margin: 1rem 0;
                }

                .result-score.poor {
                    color: #dc2626;
                }

                .retry-btn {
                    padding: 1rem 2rem;
                    background: #dc2626;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    font-weight: 600;
                    cursor: pointer;
                    margin-top: 1rem;
                    transition: all 0.3s ease;
                }

                .retry-btn:hover {
                    background: #991b1b;
                    transform: scale(1.05);
                }
            </style>
        `;
    }

    window.startQuiz = function() {
        currentQuestion = 0;
        score = 0;
        answers = [];
        showQuestion();
    };

    function showQuestion() {
        const q = earthquakeQuizQuestions[currentQuestion];
        const content = document.getElementById('quiz-content');

        document.getElementById('current-q').textContent = currentQuestion + 1;

        let optionsHtml = '';
        q.options.forEach((option, index) => {
            optionsHtml += `
                <button class="option-btn" onclick="selectAnswer(${index})">
                    ${String.fromCharCode(65 + index)}. ${option}
                </button>
            `;
        });

        content.innerHTML = `
            <div class="question-text">${q.question}</div>
            <div class="options-list">${optionsHtml}</div>
            <div id="explanation"></div>
        `;
    }

    window.selectAnswer = function(selectedIndex) {
        const q = earthquakeQuizQuestions[currentQuestion];
        const isCorrect = selectedIndex === q.correctAnswer;

        if (isCorrect) {
            score++;
        }
        answers.push({ question: currentQuestion, selected: selectedIndex, correct: isCorrect });

        // Show feedback
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach((btn, index) => {
            btn.disabled = true;
            if (index === q.correctAnswer) {
                btn.classList.add('correct');
            } else if (index === selectedIndex && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });

        // Show explanation
        const explanationDiv = document.getElementById('explanation');
        explanationDiv.innerHTML = `
            <div class="explanation-box">
                <strong>${isCorrect ? '✅ Correct!' : '❌ Incorrect!'}</strong><br>
                ${q.explanation}
            </div>
            <button class="next-btn" onclick="nextQuestion()">
                ${currentQuestion < earthquakeQuizQuestions.length - 1 ? 'Next Question ➡️' : 'See Results 🎯'}
            </button>
        `;
    };

    window.nextQuestion = function() {
        currentQuestion++;
        if (currentQuestion < earthquakeQuizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    };

    function showResults() {
        const percentage = Math.round((score / earthquakeQuizQuestions.length) * 100);
        const resultDiv = document.getElementById('quiz-result');
        const contentDiv = document.getElementById('quiz-content');

        contentDiv.innerHTML = '';

        let grade, message, className;
        if (percentage >= 90) {
            grade = '🏆 Outstanding!';
            message = 'Excellent work! You have mastered earthquake safety and disaster preparedness!';
            className = '';
        } else if (percentage >= 75) {
            grade = '🌟 Great Job!';
            message = 'Very good! You understand most concepts about earthquakes and safety.';
            className = '';
        } else if (percentage >= 60) {
            grade = '✅ Good Effort!';
            message = 'Good work! Review the chapter to strengthen your understanding.';
            className = '';
        } else {
            grade = '📚 Keep Learning!';
            message = 'You need more practice. Please review the chapter and try again!';
            className = 'poor';
        }

        resultDiv.className = 'quiz-result ' + className;
        resultDiv.innerHTML = `
            <h3>${grade}</h3>
            <div class="result-score ${className}">${score} / ${earthquakeQuizQuestions.length}</div>
            <p><strong>${percentage}%</strong></p>
            <p>${message}</p>
            <p style="margin-top: 1rem;">Remember: <strong>DROP, COVER, and HOLD ON</strong> during earthquakes!<br>
            Always be prepared with an emergency kit!</p>
            <button class="retry-btn" onclick="startQuiz()">🔄 Try Again</button>
        `;
    }

    initQuiz();
})();
