/**
 * Quiz for "What if it Finishes...?" Chapter
 * Test knowledge about fuel conservation and petroleum
 */

const fuelQuizQuestions = [
    {
        question: "How long does it take for petroleum to form naturally?",
        options: [
            "A few years",
            "A few decades",
            "Lakhs of years (hundreds of thousands of years)",
            "Just one year"
        ],
        correctAnswer: 2,
        explanation: "Petroleum takes lakhs of years (hundreds of thousands of years) to form from ancient plants and animals buried underground. This is why it's called a non-renewable resource - once we use it up, it won't be replaced in our lifetime!"
    },
    {
        question: "Where is petroleum found?",
        options: [
            "On the surface of Earth",
            "Deep underground, sometimes more than 3 km below the surface",
            "In rivers and oceans",
            "In the atmosphere"
        ],
        correctAnswer: 1,
        explanation: "Petroleum is found deep underground, sometimes more than 3 kilometers below the Earth's surface. It requires special drilling equipment to extract it."
    },
    {
        question: "What was petroleum formed from?",
        options: [
            "Rocks and minerals",
            "Tiny plants and animals that lived in ancient seas",
            "Sand and soil",
            "Volcanic eruptions"
        ],
        correctAnswer: 1,
        explanation: "Petroleum formed from tiny plants and animals that lived in ancient seas millions of years ago. When they died and were buried under layers of rock, heat and pressure transformed them into petroleum over millions of years."
    },
    {
        question: "Which of these is NOT made from petroleum?",
        options: [
            "Plastic bottles",
            "Paints",
            "Glass",
            "LPG (cooking gas)"
        ],
        correctAnswer: 2,
        explanation: "Glass is made from sand (silicon dioxide), not petroleum. However, plastics, paints, and LPG are all made from petroleum. We depend on petroleum for thousands of everyday products!"
    },
    {
        question: "What does CNG stand for?",
        options: [
            "Clean Natural Gas",
            "Compressed Natural Gas",
            "Carbon Natural Gas",
            "Combined Natural Gas"
        ],
        correctAnswer: 1,
        explanation: "CNG stands for Compressed Natural Gas. It's a cleaner alternative to petrol and diesel that produces less pollution when burned."
    },
    {
        question: "Compared to petrol and diesel, CNG produces:",
        options: [
            "More pollution",
            "The same amount of pollution",
            "Less pollution",
            "No difference in pollution"
        ],
        correctAnswer: 2,
        explanation: "CNG burns much cleaner than petrol or diesel. It produces significantly less particulate matter and nitrogen oxides, making it better for both health and the environment."
    },
    {
        question: "What is the main greenhouse gas released when vehicles burn fuel?",
        options: [
            "Oxygen",
            "Nitrogen",
            "Carbon dioxide (CO₂)",
            "Hydrogen"
        ],
        correctAnswer: 2,
        explanation: "Carbon dioxide (CO₂) is the main greenhouse gas released when vehicles burn fuel. CO₂ traps heat in Earth's atmosphere and contributes to climate change."
    },
    {
        question: "What health problems can vehicle pollution cause?",
        options: [
            "Only minor coughs",
            "Respiratory infections, asthma, lung damage, and cardiovascular issues",
            "No health problems at all",
            "Only skin problems"
        ],
        correctAnswer: 1,
        explanation: "Vehicle pollution can cause serious health problems including respiratory infections, asthma, lung damage, and cardiovascular issues. The tiny particles and gases in vehicle smoke can penetrate deep into our lungs and bloodstream."
    },
    {
        question: "In the data from 1976 to 1996, what happened to LPG usage for cooking in India?",
        options: [
            "It decreased from 25% to 5%",
            "It stayed the same",
            "It increased from 5% to 25%",
            "It disappeared completely"
        ],
        correctAnswer: 2,
        explanation: "LPG usage increased dramatically from 5% in 1976 to 25% in 1996 - a 5-fold increase! This shows more families were switching to cleaner cooking fuels."
    },
    {
        question: "What percentage of households used wood/upla for cooking in 1976?",
        options: [
            "25%",
            "50%",
            "60%",
            "85%"
        ],
        correctAnswer: 3,
        explanation: "In 1976, 85% of Indian households used wood and upla for cooking. By 1996, this had decreased to 60%, showing a gradual shift to cleaner fuels."
    },
    {
        question: "Why is burning wood and upla indoors harmful?",
        options: [
            "It creates a lot of smoke that can cause respiratory problems",
            "It makes the food taste bad",
            "It's too expensive",
            "It has no harmful effects"
        ],
        correctAnswer: 0,
        explanation: "Burning wood and upla indoors creates a lot of smoke that can cause serious respiratory problems, especially for women and children who spend more time near cooking areas. Indoor air pollution is a major health concern."
    },
    {
        question: "What happened to petrol prices between 2002 and 2017?",
        options: [
            "They decreased significantly",
            "They stayed exactly the same",
            "They more than doubled from ₹30-35 to ₹70-75 per liter",
            "They became free"
        ],
        correctAnswer: 2,
        explanation: "Petrol prices more than doubled between 2002 and 2017, going from around ₹30-35 per liter to ₹70-75 per liter. Prices keep rising because petroleum is becoming scarcer and more expensive to extract."
    },
    {
        question: "Which vehicle type produces ZERO tailpipe emissions?",
        options: [
            "Diesel car",
            "Petrol car",
            "Electric car",
            "CNG car"
        ],
        correctAnswer: 2,
        explanation: "Electric cars produce zero tailpipe emissions! While electricity generation may produce some emissions, electric vehicles don't pollute the local air where people breathe, making cities much cleaner."
    },
    {
        question: "What is a good way to save fuel for short trips under 1 km?",
        options: [
            "Take a car",
            "Walk or cycle",
            "Take a motorcycle",
            "Call a taxi"
        ],
        correctAnswer: 1,
        explanation: "Walking or cycling for short trips under 1 km is the best option! It uses no fuel, creates no pollution, is good exercise, and saves money."
    },
    {
        question: "Why should you turn off the engine when waiting instead of idling?",
        options: [
            "To save battery",
            "To save fuel and reduce pollution",
            "It makes no difference",
            "Only to reduce noise"
        ],
        correctAnswer: 1,
        explanation: "Turning off the engine when waiting saves fuel and reduces pollution. An idling engine wastes fuel and releases harmful gases without going anywhere!"
    },
    {
        question: "How do trees help fight climate change?",
        options: [
            "They produce carbon dioxide",
            "They absorb carbon dioxide from the air",
            "They have no effect on climate",
            "They release pollution"
        ],
        correctAnswer: 1,
        explanation: "Trees absorb carbon dioxide from the air and release oxygen. A single large tree can absorb as much as 22 kilograms of CO₂ per year! This is why planting trees is so important for fighting climate change."
    },
    {
        question: "What is a 'non-renewable resource'?",
        options: [
            "A resource that can be easily replaced",
            "A resource that cannot be replaced once used, or takes millions of years to form",
            "A resource that grows on trees",
            "A resource that is unlimited"
        ],
        correctAnswer: 1,
        explanation: "A non-renewable resource is one that cannot be replaced once used up, or takes millions of years to form again. Petroleum, coal, and natural gas are non-renewable resources."
    },
    {
        question: "Which is an example of renewable energy?",
        options: [
            "Petrol",
            "Coal",
            "Solar energy from the Sun",
            "Diesel"
        ],
        correctAnswer: 2,
        explanation: "Solar energy is renewable because the Sun will keep shining for billions of years! Other renewable sources include wind, water, and biomass. Unlike fossil fuels, renewable energy won't run out."
    },
    {
        question: "Why is using public transport better than everyone driving their own car?",
        options: [
            "It's slower",
            "One bus can carry 40-50 people, saving fuel and reducing traffic",
            "It's more expensive",
            "It produces more pollution"
        ],
        correctAnswer: 1,
        explanation: "One bus can carry 40-50 people. If all those people traveled in separate cars, we would need 30-40 cars! So public transport saves fuel, reduces traffic, and causes less pollution per person."
    },
    {
        question: "What is the main message about fuel conservation?",
        options: [
            "Fuel is unlimited, so use as much as you want",
            "Only governments need to worry about fuel",
            "Every small action counts - when many people make small changes, together we make a big difference",
            "Fuel conservation is impossible"
        ],
        correctAnswer: 2,
        explanation: "The main message is that every small action counts! When millions of people make small changes like walking more, using public transport, or turning off engines when idle, together we create a huge positive difference for our planet's future."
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
                        Question <span id="current-q">1</span> of ${fuelQuizQuestions.length}
                    </div>
                </div>
                <div class="quiz-score" id="score-display">Score: 0/${fuelQuizQuestions.length}</div>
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
                background: linear-gradient(90deg, #047857 0%, #10b981 100%);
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
                color: #047857;
            }

            .question-card {
                background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
                padding: 2rem;
                border-radius: 12px;
                margin-bottom: 2rem;
            }

            .question-number {
                color: #047857;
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
                border: 2px solid #047857;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                text-align: left;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 1rem;
                color: #374151;
            }

            .option-btn:hover:not(.correct):not(.incorrect):not(:disabled) {
                background: #f0fdf4;
                transform: translateX(5px);
            }

            .option-btn.selected {
                background: #dcfce7;
                border-color: #047857;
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
                border-left: 4px solid #047857;
            }

            .explanation-box h4 {
                color: #047857;
                margin-bottom: 0.5rem;
            }

            .quiz-navigation {
                display: flex;
                justify-content: space-between;
                margin-top: 2rem;
            }

            .nav-btn {
                padding: 0.75rem 2rem;
                background: #047857;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                font-size: 1rem;
                transition: all 0.3s ease;
            }

            .nav-btn:hover {
                background: #065f46;
                transform: translateY(-2px);
            }

            .nav-btn:disabled {
                background: #9ca3af;
                cursor: not-allowed;
                transform: none;
            }

            .results-card {
                background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
                padding: 3rem;
                border-radius: 12px;
                text-align: center;
            }

            .results-score {
                font-size: 4rem;
                font-weight: 700;
                color: #047857;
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
                background: #047857;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 600;
                font-size: 1.1rem;
                transition: all 0.3s ease;
            }

            .restart-btn:hover {
                background: #065f46;
                transform: scale(1.05);
            }
        </style>
    `;

    showQuestion();
})();

function showQuestion() {
    const container = document.getElementById('quiz-content');
    const question = fuelQuizQuestions[currentQuestion];

    // Update progress
    const progress = ((currentQuestion + 1) / fuelQuizQuestions.length) * 100;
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
    const question = fuelQuizQuestions[currentQuestion];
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
    document.getElementById('score-display').textContent = `Score: ${score}/${fuelQuizQuestions.length}`;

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
    if (currentQuestion < fuelQuizQuestions.length - 1) {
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
            const question = fuelQuizQuestions[currentQuestion];
            const buttons = document.querySelectorAll('.option-btn');

            buttons.forEach(btn => btn.disabled = true);
            buttons[question.correctAnswer].classList.add('correct');

            if (!answers[currentQuestion]) {
                // Find which was selected incorrectly
                // We'll just show the correct answer
            }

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
    const percentage = Math.round((score / fuelQuizQuestions.length) * 100);

    let message = '';
    let feedback = '';

    if (percentage === 100) {
        message = '🌟 Perfect Score! Outstanding!';
        feedback = 'Excellent work! You have mastered fuel conservation concepts. You truly understand the importance of saving fuel and protecting our planet!';
    } else if (percentage >= 80) {
        message = '🎉 Great Job!';
        feedback = 'Very good! You have a strong understanding of fuel conservation and renewable energy. Keep up the excellent work!';
    } else if (percentage >= 60) {
        message = '👍 Good Effort!';
        feedback = 'Good work! You understand the basic concepts. Review the chapter to strengthen your knowledge about petroleum and conservation.';
    } else {
        message = '📚 Keep Learning!';
        feedback = 'You\'re making progress! Review the chapter content and try the quiz again. Understanding fuel conservation is important for our planet\'s future!';
    }

    container.innerHTML = `
        <div class="results-card">
            <div class="results-score">${score}/${fuelQuizQuestions.length}</div>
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
    document.getElementById('score-display').textContent = `Score: 0/${fuelQuizQuestions.length}`;
    document.querySelector('.quiz-navigation').style.display = 'flex';
    showQuestion();
};
