/**
 * Quiz for "A Shelter so High!" Chapter
 * Test knowledge about houses, climate adaptation, and Ladakh
 */

const shelterQuizQuestions = [
    {
        question: "What is a 'cold desert'?",
        options: [
            "A desert that is always snowing",
            "A desert that gets very little rainfall but is cold instead of hot",
            "A place where ice forms in the desert",
            "A desert at night time"
        ],
        correctAnswer: 1,
        explanation: "A cold desert gets very little rainfall like hot deserts, but instead of being hot, it's extremely cold. Ladakh is a cold desert - it has very little rain but freezing cold temperatures!"
    },
    {
        question: "Why do houses in Leh have flat roofs?",
        options: [
            "Because flat roofs look better",
            "To save building materials",
            "To dry and store fruits, vegetables, and food for winter",
            "Because they don't get any rain"
        ],
        correctAnswer: 2,
        explanation: "Flat roofs in Leh are used for drying and storing food during summer. Families dry chillies, pumpkins, corn, fruits, and vegetables on roofs to store for winter when fresh food isn't available."
    },
    {
        question: "In Tashi's house in Leh, why is the ground floor used for animals?",
        options: [
            "Because animals like the basement",
            "To keep animals away from the family",
            "Animals' body heat helps warm the house in extreme cold",
            "There is no other space for animals"
        ],
        correctAnswer: 2,
        explanation: "The ground floor stores animals and supplies. In extreme winter, the family even moves to the ground floor because the animals' body heat helps warm that area!"
    },
    {
        question: "Why do houses in Kashmir villages have sloping roofs?",
        options: [
            "To make them look beautiful",
            "So snow slides off easily instead of accumulating",
            "To collect rainwater",
            "Because flat roofs are more expensive"
        ],
        correctAnswer: 1,
        explanation: "Kashmir gets heavy snowfall. If snow accumulated on flat roofs, it would become too heavy and could damage the house. Sloping roofs allow snow to slide off easily!"
    },
    {
        question: "Who are the Changpa?",
        options: [
            "A tribe of about 5000 people living nomadically in Ladakh mountains",
            "People who weave pashmina shawls",
            "Farmers in Kashmir",
            "Guides for tourists in Leh"
        ],
        correctAnswer: 0,
        explanation: "The Changpa are a nomadic tribe of only about 5000 people who live in the high mountains of Ladakh. They're always moving from place to place with their goats and sheep!"
    },
    {
        question: "What is special about pashmina wool?",
        options: [
            "It comes from sheep",
            "One pashmina shawl is as warm as six sweaters!",
            "It can be woven by machines",
            "It's the cheapest wool available"
        ],
        correctAnswer: 1,
        explanation: "Pashmina is incredibly special! One pashmina shawl is as warm as SIX sweaters, yet it's very thin. The wool is so fine that six pashmina hairs equal the thickness of one of your hairs!"
    },
    {
        question: "Why do the Changpa graze their goats at very high, cold altitudes?",
        options: [
            "Because there's more grass there",
            "So the goats grow softer, thicker fur for better pashmina wool",
            "Because it's easier to find water",
            "To avoid wild animals"
        ],
        correctAnswer: 1,
        explanation: "The Changpa graze goats at higher and colder places (5000m) so the goats grow more and softer hair (fur) to protect from the cold. This produces the finest pashmina wool!"
    },
    {
        question: "What is a 'Rebo'?",
        options: [
            "A type of goat",
            "A cone-shaped tent made from yak hair where Changpa people live",
            "A traditional food of Ladakh",
            "A greeting in the Changpa language"
        ],
        correctAnswer: 1,
        explanation: "Rebo is the cone-shaped tent that Changpa people live in. It's made from yak hair woven into strips. The design is more than 1000 years old and protects from winds blowing at 70 km per hour!"
    },
    {
        question: "How long does it take the Changpa to pack everything and move to a new location?",
        options: [
            "One full day",
            "One week",
            "Only 2.5 hours!",
            "One month"
        ],
        correctAnswer: 2,
        explanation: "Amazingly, it takes the Changpa only 2 and a half hours to pack everything, move to a new place, and set up their Rebo tent! They're experts at nomadic life."
    },
    {
        question: "Why is it difficult to breathe at high altitudes like Changthang (5000 meters)?",
        options: [
            "Because it's too cold",
            "Because there is less oxygen in the air at high altitudes",
            "Because of strong winds",
            "Because of the dust"
        ],
        correctAnswer: 1,
        explanation: "As you go higher up mountains, the level of oxygen in the air becomes less. This makes breathing difficult. Gaurav Jani had a headache and felt weak at 5000 meters until his body adjusted!"
    },
    {
        question: "What does 'jule, jule' mean in Leh?",
        options: [
            "Goodbye",
            "Welcome, welcome",
            "Thank you",
            "How are you"
        ],
        correctAnswer: 1,
        explanation: "When children in Leh saw Gaurav and his motorcycle, they called out 'jule, jule' which means 'welcome, welcome' in their language!"
    },
    {
        question: "How long does it take to make one plain pashmina shawl by hand?",
        options: [
            "10 hours",
            "50 hours",
            "Almost 250 hours!",
            "500 hours"
        ],
        correctAnswer: 2,
        explanation: "It takes almost 250 hours of hand weaving to make ONE plain pashmina shawl! The wool is too fine for machines, so skilled weavers in Kashmir make them by hand. Imagine how long for an embroidered shawl!"
    },
    {
        question: "What is 'khatamband'?",
        options: [
            "A type of boat in Kashmir",
            "Beautiful wood carving on ceilings that looks like a jigsaw puzzle",
            "A window style",
            "A type of roof"
        ],
        correctAnswer: 1,
        explanation: "Khatamband is beautiful wood carving seen on ceilings of houseboats and big houses in Kashmir. The pattern looks like a jigsaw puzzle and is very intricate!"
    },
    {
        question: "What is a 'donga'?",
        options: [
            "A type of house in Leh",
            "A boat on Dal Lake where families live, just like a house inside",
            "A storage room",
            "A type of window"
        ],
        correctAnswer: 1,
        explanation: "Donga is a boat on Dal Lake and Jhelum river in Srinagar where families actually live! From inside, it has different rooms just like a regular house."
    },
    {
        question: "Why are walls thick in houses in cold places like Leh?",
        options: [
            "To make the house stronger",
            "Thick walls act as insulation, keeping cold out and warmth in",
            "Because stones are easily available",
            "To make the house look bigger"
        ],
        correctAnswer: 1,
        explanation: "Thick stone walls coated with mud act as insulation - they prevent cold air from coming in and keep warm air inside. This is essential in places where temperature drops to -40°C!"
    },
    {
        question: "What temperature can Changthang experience in winter?",
        options: [
            "0°C",
            "-10°C",
            "-40°C or even lower!",
            "10°C"
        ],
        correctAnswer: 2,
        explanation: "Changthang experiences extreme cold with temperatures dropping to -40°C or even lower in winter! This is why the Changpa's Rebo tents need to be made from warm yak hair."
    },
    {
        question: "What is 'nomadic' lifestyle?",
        options: [
            "Living in big cities",
            "Moving from place to place instead of living in one permanent home",
            "Living in houses made of bricks",
            "Living near the sea"
        ],
        correctAnswer: 1,
        explanation: "Nomadic means always moving from place to place instead of living in one permanent home. The Changpa are nomadic - they move to find fresh grazing land for their goats!"
    },
    {
        question: "Why are roofs sloping in areas with heavy rainfall like Kerala?",
        options: [
            "To make houses look attractive",
            "Steep sloping roofs allow rainwater to run off quickly",
            "To save space",
            "Because flat roofs are more expensive"
        ],
        correctAnswer: 1,
        explanation: "In areas with heavy monsoon rainfall like Kerala, houses have steep sloping roofs (often tiled) so rainwater runs off quickly instead of collecting on the roof!"
    },
    {
        question: "From Gaurav Jani's journey, what is the main lesson about houses in different regions?",
        options: [
            "All houses should look the same",
            "City houses are better than village houses",
            "Houses are built to suit the climate, materials available, and people's needs",
            "Traditional houses are old-fashioned"
        ],
        correctAnswer: 2,
        explanation: "The main lesson is that houses are specially designed to suit their environment! Cold places need thick walls, snowy areas need sloping roofs, and nomadic people need mobile tents. Each house type suits its purpose perfectly!"
    },
    {
        question: "How far did Gaurav Jani travel from Mumbai to Delhi?",
        options: [
            "500 kilometers",
            "1000 kilometers",
            "1400 kilometers",
            "2000 kilometers"
        ],
        correctAnswer: 2,
        explanation: "Gaurav Jani traveled 1400 kilometers from Mumbai to Delhi in three days, passing through Maharashtra, Gujarat, and Rajasthan!"
    }
];

// Quiz state
let currentQuestion = 0;
let score = 0;
let answers = [];

// Initialize quiz
(function initQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;

    container.innerHTML = `
        <div class="quiz-interface">
            <div class="quiz-header">
                <div class="quiz-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" id="progress-fill"></div>
                    </div>
                    <div class="progress-text">
                        Question <span id="current-q">1</span> of ${shelterQuizQuestions.length}
                    </div>
                </div>
                <div class="quiz-score" id="score-display">Score: 0/${shelterQuizQuestions.length}</div>
            </div>

            <div id="quiz-content" class="quiz-content"></div>
        </div>

        <style>
            .quiz-interface {
                background: white;
                border-radius: 12px;
                padding: 2rem;
            }

            .quiz-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 2rem;
                padding-bottom: 1rem;
                border-bottom: 2px solid #e5e7eb;
            }

            .quiz-progress {
                flex: 1;
                margin-right: 2rem;
            }

            .progress-bar {
                background: #e5e7eb;
                height: 10px;
                border-radius: 5px;
                overflow: hidden;
                margin-bottom: 0.5rem;
            }

            .progress-fill {
                background: linear-gradient(90deg, #7c3aed 0%, #a78bfa 100%);
                height: 100%;
                width: 0%;
                transition: width 0.3s ease;
            }

            .progress-text {
                color: #6b7280;
                font-size: 0.9rem;
            }

            .quiz-score {
                font-size: 1.2rem;
                font-weight: 600;
                color: #7c3aed;
            }

            .question-card {
                background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%);
                padding: 2rem;
                border-radius: 12px;
                margin-bottom: 2rem;
            }

            .question-number {
                color: #7c3aed;
                font-weight: 600;
                margin-bottom: 0.5rem;
            }

            .question-text {
                font-size: 1.3rem;
                font-weight: 600;
                color: #374151;
                margin-bottom: 1.5rem;
                line-height: 1.5;
            }

            .options-container {
                display: grid;
                gap: 1rem;
            }

            .option-btn {
                background: white;
                border: 2px solid #7c3aed;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                text-align: left;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 1rem;
                color: #374151;
            }

            .option-btn:hover:not(.correct):not(.incorrect):not(:disabled) {
                background: #faf5ff;
                transform: translateX(5px);
            }

            .option-btn.selected {
                background: #f3e8ff;
                border-color: #7c3aed;
            }

            .option-btn.correct {
                background: #dcfce7;
                border-color: #16a34a;
                border-width: 3px;
            }

            .option-btn.incorrect {
                background: #fee2e2;
                border-color: #dc2626;
                border-width: 3px;
            }

            .option-btn:disabled {
                cursor: not-allowed;
            }

            .explanation-box {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                margin-top: 1.5rem;
                border-left: 4px solid #7c3aed;
            }

            .explanation-box h4 {
                color: #7c3aed;
                margin-bottom: 0.5rem;
            }

            .quiz-navigation {
                display: flex;
                justify-content: space-between;
                margin-top: 2rem;
            }

            .nav-btn {
                padding: 0.75rem 2rem;
                background: #7c3aed;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                font-size: 1rem;
                transition: all 0.3s ease;
            }

            .nav-btn:hover {
                background: #5b21b6;
                transform: translateY(-2px);
            }

            .nav-btn:disabled {
                background: #9ca3af;
                cursor: not-allowed;
                transform: none;
            }

            .results-card {
                background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%);
                padding: 3rem;
                border-radius: 12px;
                text-align: center;
            }

            .results-score {
                font-size: 4rem;
                font-weight: 700;
                color: #7c3aed;
                margin-bottom: 1rem;
            }

            .results-message {
                font-size: 1.5rem;
                color: #374151;
                margin-bottom: 2rem;
            }

            .results-feedback {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 2rem;
            }

            .restart-btn {
                padding: 1rem 3rem;
                background: #7c3aed;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 600;
                font-size: 1.1rem;
                transition: all 0.3s ease;
            }

            .restart-btn:hover {
                background: #5b21b6;
                transform: scale(1.05);
            }
        </style>
    `;

    showQuestion();
})();

function showQuestion() {
    const container = document.getElementById('quiz-content');
    const question = shelterQuizQuestions[currentQuestion];

    // Update progress
    const progress = ((currentQuestion + 1) / shelterQuizQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('current-q').textContent = currentQuestion + 1;

    container.innerHTML = `
        <div class="question-card">
            <div class="question-number">Question ${currentQuestion + 1}</div>
            <div class="question-text">${question.question}</div>
            <div class="options-container">
                ${question.options.map((option, index) => `
                    <button class="option-btn" onclick="selectAnswer(${index})">
                        ${option}
                    </button>
                `).join('')}
            </div>
            <div id="explanation-container"></div>
        </div>
        <div class="quiz-navigation">
            <button class="nav-btn" onclick="previousQuestion()" ${currentQuestion === 0 ? 'disabled' : ''}>
                ← Previous
            </button>
            <button class="nav-btn" id="next-btn" onclick="nextQuestion()" disabled>
                Next →
            </button>
        </div>
    `;
}

window.selectAnswer = function(selectedIndex) {
    const question = shelterQuizQuestions[currentQuestion];
    const buttons = document.querySelectorAll('.option-btn');

    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);

    // Show correct and incorrect answers
    buttons.forEach((btn, index) => {
        if (index === question.correctAnswer) {
            btn.classList.add('correct');
        } else if (index === selectedIndex) {
            btn.classList.add('incorrect');
        }
    });

    // Update score
    if (selectedIndex === question.correctAnswer) {
        score++;
        answers[currentQuestion] = true;
    } else {
        answers[currentQuestion] = false;
    }

    // Update score display
    document.getElementById('score-display').textContent = `Score: ${score}/${shelterQuizQuestions.length}`;

    // Show explanation
    const explanationContainer = document.getElementById('explanation-container');
    explanationContainer.innerHTML = `
        <div class="explanation-box">
            <h4>${selectedIndex === question.correctAnswer ? '✅ Correct!' : '❌ Incorrect'}</h4>
            <p>${question.explanation}</p>
        </div>
    `;

    // Enable next button
    document.getElementById('next-btn').disabled = false;
};

window.nextQuestion = function() {
    if (currentQuestion < shelterQuizQuestions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResults();
    }
};

window.previousQuestion = function() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();

        // If already answered, show the answer
        if (answers[currentQuestion] !== undefined) {
            const question = shelterQuizQuestions[currentQuestion];
            const buttons = document.querySelectorAll('.option-btn');

            buttons.forEach(btn => btn.disabled = true);
            buttons[question.correctAnswer].classList.add('correct');

            document.getElementById('next-btn').disabled = false;

            const explanationContainer = document.getElementById('explanation-container');
            explanationContainer.innerHTML = `
                <div class="explanation-box">
                    <h4>${answers[currentQuestion] ? '✅ Correct!' : '❌ Incorrect'}</h4>
                    <p>${question.explanation}</p>
                </div>
            `;
        }
    }
};

function showResults() {
    const container = document.getElementById('quiz-content');
    const percentage = Math.round((score / shelterQuizQuestions.length) * 100);

    let message = '';
    let feedback = '';

    if (percentage === 100) {
        message = '🌟 Perfect Score! Outstanding!';
        feedback = 'Excellent work! You have mastered understanding of houses, climate adaptation, and Ladakh. You truly understand how people adapt their shelters to their environment!';
    } else if (percentage >= 80) {
        message = '🎉 Great Job!';
        feedback = 'Very good! You have a strong understanding of how houses are adapted to different climates and the Changpa lifestyle. Keep up the excellent work!';
    } else if (percentage >= 60) {
        message = '👍 Good Effort!';
        feedback = 'Good work! You understand the basic concepts. Review the chapter to strengthen your knowledge about climate adaptation and traditional houses.';
    } else {
        message = '📚 Keep Learning!';
        feedback = 'You\'re making progress! Review the chapter content about Ladakh, the Changpa tribe, and how houses are designed for different climates. Try the quiz again!';
    }

    container.innerHTML = `
        <div class="results-card">
            <div class="results-score">${score}/${shelterQuizQuestions.length}</div>
            <div class="results-message">${message}</div>
            <div style="font-size: 2rem; margin-bottom: 1rem;">${percentage}%</div>
            <div class="results-feedback">
                <p style="color: #374151; line-height: 1.6;">${feedback}</p>
            </div>
            <button class="restart-btn" onclick="restartQuiz()">🔄 Try Again</button>
        </div>
    `;

    // Hide navigation
    document.querySelector('.quiz-navigation').style.display = 'none';
}

window.restartQuiz = function() {
    currentQuestion = 0;
    score = 0;
    answers = [];
    document.getElementById('score-display').textContent = `Score: 0/${shelterQuizQuestions.length}`;
    document.querySelector('.quiz-navigation').style.display = 'flex';
    showQuestion();
};
