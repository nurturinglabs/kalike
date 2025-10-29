/**
 * Quiz for "Blow Hot, Blow Cold" Chapter
 * Test knowledge about breathing, temperature, and air
 */

const breathQuizQuestions = [
    {
        question: "Who wrote the story 'Blow Hot, Blow Cold'?",
        options: [
            "Rabindranath Tagore",
            "Dr. Zakir Hussain, President of India",
            "Jawaharlal Nehru",
            "Mahatma Gandhi"
        ],
        correctAnswer: 1,
        explanation: "Dr. Zakir Hussain, who was the President of India from 1967 to 1969, wrote this beautiful story for children. He loved education and wrote many stories!"
    },
    {
        question: "What is Mian Balishtiye in the story?",
        options: [
            "A real person",
            "A tiny imaginary character",
            "A type of bird",
            "The woodcutter's friend"
        ],
        correctAnswer: 1,
        explanation: "Mian Balishtiye is a tiny imaginary character created by Dr. Zakir Hussain. He represents curiosity and wonder, like a child asking questions!"
    },
    {
        question: "Why did the woodcutter blow on his hands?",
        options: [
            "To clean them",
            "To warm them because they were frozen from cold",
            "To cool them down",
            "To make fire"
        ],
        correctAnswer: 1,
        explanation: "It was a very cold winter day. The woodcutter's fingers were freezing and numb, so he blew his warm breath on his hands to warm them up!"
    },
    {
        question: "Why did the woodcutter blow on the hot potato?",
        options: [
            "To make it hotter",
            "To make it tastier",
            "To cool it down so he could eat it",
            "To clean it"
        ],
        correctAnswer: 2,
        explanation: "The potato was too hot to eat! By blowing on it, the woodcutter's breath (which was cooler than the very hot potato) helped cool it down so he wouldn't burn his mouth."
    },
    {
        question: "What is the normal temperature of your breath?",
        options: [
            "About 0°C",
            "About 20°C",
            "About 37°C (body temperature)",
            "About 50°C"
        ],
        correctAnswer: 2,
        explanation: "Your breath is always at about 37°C - the same as your body temperature! It doesn't change temperature. Whether it feels hot or cold depends on what you compare it to."
    },
    {
        question: "Why can the SAME breath warm cold hands AND cool hot food?",
        options: [
            "Because breath magically changes temperature",
            "Because your breath is always 37°C - warm compared to cold hands, cool compared to hot food",
            "Because the woodcutter was a ghost",
            "It's impossible - this can't happen"
        ],
        correctAnswer: 1,
        explanation: "This is the amazing science! Your breath is always 37°C. Cold hands (maybe 10°C) feel your breath as WARM. Hot food (80°C) feels your breath as COOL. Same breath, different comparison!"
    },
    {
        question: "What happens when you breathe on a cold mirror?",
        options: [
            "Nothing happens",
            "The mirror becomes hot",
            "The mirror becomes foggy/hazy",
            "The mirror cracks"
        ],
        correctAnswer: 2,
        explanation: "When you breathe on a cold mirror, it becomes foggy! Your warm breath contains water vapor. When it touches the cold mirror, the water vapor condenses into tiny water droplets, making it hazy!"
    },
    {
        question: "Why does a mirror become foggy when you breathe on it?",
        options: [
            "Because breath is dirty",
            "Because breath contains invisible water vapor that condenses on the cold surface",
            "Because mirrors are wet",
            "Because breath is cold"
        ],
        correctAnswer: 1,
        explanation: "Your breath contains invisible water vapor (water in gas form). When this warm, moist breath touches the cold mirror surface, the water vapor condenses (turns into liquid), creating tiny water droplets that make the mirror foggy!"
    },
    {
        question: "How many times do you breathe per minute when resting?",
        options: [
            "About 5-8 times",
            "About 12-20 times",
            "About 30-40 times",
            "About 50-60 times"
        ],
        correctAnswer: 1,
        explanation: "When you're resting quietly, you breathe about 12-20 times per minute. When you exercise or run, you breathe much faster - sometimes 30-40 times or more - because your body needs more oxygen!"
    },
    {
        question: "What happens to your breathing rate after you run or exercise?",
        options: [
            "It stays the same",
            "It slows down",
            "It speeds up significantly",
            "You stop breathing"
        ],
        correctAnswer: 2,
        explanation: "After running or exercising, your breathing speeds up a lot! You might breathe 30-40 times per minute or even more. This is because your body needs MORE oxygen to make energy for your active muscles!"
    },
    {
        question: "What happens to your chest when you take a deep breath in?",
        options: [
            "It stays the same size",
            "It gets smaller",
            "It expands (gets bigger)",
            "It makes a sound"
        ],
        correctAnswer: 2,
        explanation: "When you breathe in deeply, your chest expands (gets bigger) because your lungs fill up with air like balloons! When you breathe out, your chest gets smaller as the air leaves. Try it and feel the difference!"
    },
    {
        question: "What is the 'dhak dhak' sound doctors listen to with a stethoscope?",
        options: [
            "Your breathing",
            "Your stomach",
            "Your heartbeat",
            "Your blood flowing"
        ],
        correctAnswer: 2,
        explanation: "The 'dhak dhak' sound is your HEARTBEAT! Your heart pumps blood through your body about 60-100 times per minute. Doctors use a stethoscope to listen to your heart and make sure it's healthy!"
    },
    {
        question: "What happens to hot air?",
        options: [
            "Hot air sinks down",
            "Hot air stays still",
            "Hot air rises up because it's lighter",
            "Hot air disappears"
        ],
        correctAnswer: 2,
        explanation: "Hot air is LIGHTER (less dense) than cold air, so it RISES UP! This is why hot air balloons float, why ceiling fans help cool rooms, and why the paper snake spins when hung above a candle!"
    },
    {
        question: "What happens to cold air?",
        options: [
            "Cold air rises up",
            "Cold air sinks down because it's heavier",
            "Cold air stays floating",
            "Cold air turns hot"
        ],
        correctAnswer: 1,
        explanation: "Cold air is HEAVIER (more dense) than hot air, so it SINKS DOWN! This is why cold air from a fan comes down, and why the paper snake spins the opposite direction under a fan compared to over a candle!"
    },
    {
        question: "In the paper snake experiment, which way does the snake spin when hung over a hot candle?",
        options: [
            "It doesn't spin",
            "Anti-clockwise",
            "Clockwise (when viewed from top)",
            "Up and down"
        ],
        correctAnswer: 2,
        explanation: "When you hang the paper snake over something hot like a candle, HOT AIR RISES and makes the snake spin CLOCKWISE (when you look from the top)! The rising hot air pushes the spiral around!"
    },
    {
        question: "Which way does the paper snake spin when hung under a fan?",
        options: [
            "Clockwise",
            "Anti-clockwise (when viewed from top)",
            "It doesn't spin",
            "Sideways"
        ],
        correctAnswer: 1,
        explanation: "Under a fan, COLD AIR COMES DOWN (sinks), making the snake spin ANTI-CLOCKWISE (when you look from the top)! This is the opposite direction from hot air rising. It shows how air moves differently based on temperature!"
    },
    {
        question: "Which musical instruments use breath to make sound?",
        options: [
            "Drum and tabla",
            "Guitar and sitar",
            "Flute, trumpet, and harmonica",
            "Piano and violin"
        ],
        correctAnswer: 2,
        explanation: "Flute, trumpet, harmonica, shehnai, saxophone, and many more instruments use your BREATH to make sound! When you blow air into them, the air vibrates inside, creating beautiful musical notes!"
    },
    {
        question: "What do you need to blow a balloon?",
        options: [
            "Water",
            "Your breath (air from your lungs)",
            "Fire",
            "Electricity"
        ],
        correctAnswer: 1,
        explanation: "You blow balloons with air from your lungs - your breath! As you blow more and more air in, the balloon stretches and gets bigger. When you let the air out, it makes funny sounds as the air rushes through the opening!"
    },
    {
        question: "What three things does fire need to burn?",
        options: [
            "Water, ice, and snow",
            "Fuel, heat, and oxygen",
            "Only wood",
            "Darkness, cold, and water"
        ],
        correctAnswer: 1,
        explanation: "Fire needs three things: FUEL (like wood or wax), HEAT (to start it), and OXYGEN (from the air). When you blow gently on a fire, you give it more oxygen, helping it burn! But blow too hard and you might blow it out!"
    },
    {
        question: "What is water vapor?",
        options: [
            "Liquid water",
            "Ice",
            "Water in gas form (invisible)",
            "Steam you can see"
        ],
        correctAnswer: 2,
        explanation: "Water vapor is water in GAS form - it's completely INVISIBLE! Your breath contains water vapor. When this warm vapor touches something cold (like a mirror or glasses), it condenses into tiny visible water droplets!"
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
                    <h4>📝 Breath & Air Quiz</h4>
                    <p>Test your knowledge about breathing, temperature, and the amazing story!</p>
                    <div class="quiz-progress">
                        Question <span id="current-q">0</span> of ${breathQuizQuestions.length}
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
                    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
                    padding: 1.5rem;
                    border-radius: 8px;
                    margin-bottom: 1.5rem;
                    text-align: center;
                }

                .quiz-header h4 {
                    color: #0284c7;
                    margin-bottom: 0.5rem;
                }

                .quiz-progress {
                    margin-top: 1rem;
                    font-weight: 600;
                    color: #0284c7;
                }

                .quiz-content {
                    background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
                    padding: 2rem;
                    border-radius: 8px;
                    margin-bottom: 1.5rem;
                    min-height: 300px;
                }

                .start-quiz-btn {
                    padding: 1rem 3rem;
                    background: #0284c7;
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
                    background: #0369a1;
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
                    border: 3px solid #0ea5e9;
                    border-radius: 8px;
                    text-align: left;
                    cursor: pointer;
                    font-size: 1rem;
                    transition: all 0.3s ease;
                }

                .option-btn:hover {
                    background: #f0f9ff;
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
                    background: #0284c7;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    font-weight: 600;
                    cursor: pointer;
                    margin-top: 1rem;
                    transition: all 0.3s ease;
                }

                .next-btn:hover {
                    background: #0369a1;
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
                    background: #0284c7;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    font-weight: 600;
                    cursor: pointer;
                    margin-top: 1rem;
                    transition: all 0.3s ease;
                }

                .retry-btn:hover {
                    background: #0369a1;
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
        const q = breathQuizQuestions[currentQuestion];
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
        const q = breathQuizQuestions[currentQuestion];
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
                ${currentQuestion < breathQuizQuestions.length - 1 ? 'Next Question ➡️' : 'See Results 🎯'}
            </button>
        `;
    };

    window.nextQuestion = function() {
        currentQuestion++;
        if (currentQuestion < breathQuizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    };

    function showResults() {
        const percentage = Math.round((score / breathQuizQuestions.length) * 100);
        const resultDiv = document.getElementById('quiz-result');
        const contentDiv = document.getElementById('quiz-content');

        contentDiv.innerHTML = '';

        let grade, message, className;
        if (percentage >= 90) {
            grade = '🏆 Outstanding!';
            message = 'Excellent work! You understand breathing, temperature, and air movement perfectly!';
            className = '';
        } else if (percentage >= 75) {
            grade = '🌟 Great Job!';
            message = 'Very good! You know a lot about breath and air.';
            className = '';
        } else if (percentage >= 60) {
            grade = '✅ Good Effort!';
            message = 'Good work! Review the chapter to strengthen your understanding.';
            className = '';
        } else {
            grade = '📚 Keep Learning!';
            message = 'You need more practice. Read the chapter again and try the experiments!';
            className = 'poor';
        }

        resultDiv.className = 'quiz-result ' + className;
        resultDiv.innerHTML = `
            <h3>${grade}</h3>
            <div class="result-score ${className}">${score} / ${breathQuizQuestions.length}</div>
            <p><strong>${percentage}%</strong></p>
            <p>${message}</p>
            <p style="margin-top: 1rem;">Remember: Your breath is always 37°C! Hot air rises, cold air falls!<br>
            Blow gentle for soft sounds, blow hard for loud sounds!</p>
            <button class="retry-btn" onclick="startQuiz()">🔄 Try Again</button>
        `;
    }

    initQuiz();
})();
