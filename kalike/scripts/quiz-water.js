/**
 * Quiz System for Every Drop Counts Chapter
 * Tests knowledge about water conservation and traditional water systems
 */

const waterQuizQuestions = [
    {
        id: 1,
        question: "When was the Ghadsisar lake in Jaisalmer built?",
        options: [
            "1267 CE",
            "1367 CE",
            "1467 CE",
            "1567 CE"
        ],
        correct: 1,
        explanation: "Ghadsisar lake was built in 1367 CE and has been providing water to Jaisalmer for over 650 years! It's part of a network of nine interconnected lakes."
    },
    {
        id: 2,
        question: "How many lakes are interconnected in the Ghadsisar system?",
        options: [
            "Five lakes",
            "Seven lakes",
            "Nine lakes",
            "Eleven lakes"
        ],
        correct: 2,
        explanation: "The Ghadsisar system consists of nine interconnected lakes, each feeding into the next. This shows the sophisticated water management of ancient India."
    },
    {
        id: 3,
        question: "What are traditional stepwells also called?",
        options: [
            "Johads",
            "Bavdis",
            "Tankas",
            "Khuls"
        ],
        correct: 1,
        explanation: "Stepwells are also called bavdis. They are architectural marvels with hundreds of steps leading down to underground water sources."
    },
    {
        id: 4,
        question: "Who was the ancient scholar who documented India's water systems?",
        options: [
            "Ibn Battuta",
            "Marco Polo",
            "Al-Biruni",
            "Fa-Hien"
        ],
        correct: 2,
        explanation: "Al-Biruni was a scholar who visited India nearly a thousand years ago and documented the incredible water management systems, especially the deep stepwells."
    },
    {
        id: 5,
        question: "What is a tanka in traditional rainwater harvesting?",
        options: [
            "A type of gutter",
            "An underground storage tank",
            "A roof design",
            "A water filter"
        ],
        correct: 1,
        explanation: "A tanka is an underground water storage tank used in traditional rainwater harvesting. Being underground keeps the water cool and some tankas could store enough water for an entire year!"
    },
    {
        id: 6,
        question: "What are johads?",
        options: [
            "Deep wells",
            "Water pipes",
            "Earth dams to capture rainwater",
            "Water pumps"
        ],
        correct: 2,
        explanation: "Johads are traditional earthen check dams built to capture and store rainwater. They help recharge groundwater and were widely used in Rajasthan."
    },
    {
        id: 7,
        question: "Which organization is mentioned as working to revive traditional water systems?",
        options: [
            "Water Aid India",
            "Tarun Bharat Sangh",
            "Jal Board",
            "Water Conservation Trust"
        ],
        correct: 1,
        explanation: "Tarun Bharat Sangh is an organization working with communities to rebuild traditional water harvesting systems. Their efforts have helped restore dried rivers and refill wells!"
    },
    {
        id: 8,
        question: "How much water can a dripping tap waste per day?",
        options: [
            "5 liters",
            "10 liters",
            "15 liters",
            "20 liters"
        ],
        correct: 2,
        explanation: "A single dripping tap can waste 15 liters of water every day! That's over 5,000 liters per year from just one leak. Fixing leaks is an easy way to conserve water."
    },
    {
        id: 9,
        question: "What miracle happened after rebuilding johads in villages?",
        options: [
            "More rainfall occurred",
            "New lakes were formed",
            "Dried rivers started flowing again",
            "Underground caves were discovered"
        ],
        correct: 2,
        explanation: "After rebuilding just a few johads, dried-up rivers that had been dry for years started flowing again! Wells that hadn't had water in 20 years filled up. This shows the power of traditional water management."
    },
    {
        id: 10,
        question: "Why were stepwells built so deep?",
        options: [
            "To reach groundwater",
            "For religious purposes",
            "To store grain",
            "As defense structures"
        ],
        correct: 0,
        explanation: "Stepwells were built deep to reach groundwater, especially in areas with low rainfall. The steps allowed people to walk down and access water even when levels dropped during dry seasons."
    }
];

let currentQuestionIndex = 0;
let userAnswers = [];
let quizCompleted = false;

function initWaterQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;

    currentQuestionIndex = 0;
    userAnswers = [];
    quizCompleted = false;

    container.innerHTML = `
        <div style="max-width: 900px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 2rem; border-radius: 16px; margin-bottom: 2rem; text-align: center;">
                <h2 style="margin: 0 0 0.5rem 0; font-size: 2rem;">✅ Water Conservation Quiz</h2>
                <p style="margin: 0; opacity: 0.95;">Test your knowledge about water conservation and traditional systems!</p>
            </div>

            <!-- Quiz Progress -->
            <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); margin-bottom: 2rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span style="font-weight: 600; color: #667eea;">Question <span id="current-q">1</span> of ${waterQuizQuestions.length}</span>
                    <span style="font-weight: 600; color: #764ba2;">Score: <span id="quiz-score">0</span>/${waterQuizQuestions.length}</span>
                </div>
                <div style="background: #e0e7ff; height: 8px; border-radius: 4px; overflow: hidden;">
                    <div id="quiz-progress-bar" style="background: linear-gradient(90deg, #667eea, #764ba2); height: 100%; width: 0%; transition: width 0.3s ease;"></div>
                </div>
            </div>

            <!-- Question Container -->
            <div id="question-container"></div>

            <!-- Navigation Buttons -->
            <div id="quiz-navigation" style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem;">
                <button onclick="previousQuestion()" id="prev-btn" style="background: linear-gradient(135deg, #94a3b8 0%, #64748b 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; display: none;">
                    ← Previous
                </button>
                <button onclick="nextQuestion()" id="next-btn" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; display: none;">
                    Next →
                </button>
                <button onclick="submitQuiz()" id="submit-btn" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; display: none;">
                    Submit Quiz
                </button>
            </div>

            <!-- Results Container (hidden initially) -->
            <div id="results-container" style="display: none;"></div>
        </div>
    `;

    displayQuestion();
}

function displayQuestion() {
    const question = waterQuizQuestions[currentQuestionIndex];
    const container = document.getElementById('question-container');

    container.innerHTML = `
        <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
            <h3 style="color: #1e293b; margin-top: 0; font-size: 1.3rem; line-height: 1.6;">${question.question}</h3>

            <div id="options-container" style="margin-top: 1.5rem;">
                ${question.options.map((option, index) => `
                    <div class="quiz-option" onclick="selectAnswer(${index})" data-index="${index}"
                        style="background: #f8fafc; padding: 1.2rem; margin-bottom: 1rem; border-radius: 8px; border: 2px solid #e2e8f0; cursor: pointer; transition: all 0.3s ease;">
                        <label style="display: flex; align-items: center; cursor: pointer;">
                            <input type="radio" name="answer" value="${index}" style="width: 20px; height: 20px; margin-right: 1rem; cursor: pointer;">
                            <span style="flex: 1; font-size: 1.05rem;">${option}</span>
                        </label>
                    </div>
                `).join('')}
            </div>

            ${userAnswers[currentQuestionIndex] !== undefined ? `
                <div id="answer-feedback" style="margin-top: 1.5rem; padding: 1.5rem; border-radius: 12px; ${userAnswers[currentQuestionIndex] === question.correct ? 'background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%); border-left: 4px solid #10b981;' : 'background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%); border-left: 4px solid #ef4444;'}">
                    <h4 style="margin-top: 0; color: ${userAnswers[currentQuestionIndex] === question.correct ? '#065f46' : '#991b1b'};">
                        ${userAnswers[currentQuestionIndex] === question.correct ? '✅ Correct!' : '❌ Incorrect'}
                    </h4>
                    <p style="margin: 0; color: #1e293b; line-height: 1.6;"><strong>Explanation:</strong> ${question.explanation}</p>
                </div>
            ` : ''}
        </div>
    `;

    // Restore previous answer if exists
    if (userAnswers[currentQuestionIndex] !== undefined) {
        const selectedOption = document.querySelector(`.quiz-option[data-index="${userAnswers[currentQuestionIndex]}"]`);
        if (selectedOption) {
            selectedOption.style.background = userAnswers[currentQuestionIndex] === question.correct ? '#d1fae5' : '#fee2e2';
            selectedOption.style.borderColor = userAnswers[currentQuestionIndex] === question.correct ? '#10b981' : '#ef4444';
            const radio = selectedOption.querySelector('input[type="radio"]');
            if (radio) radio.checked = true;
        }
    }

    // Update progress
    document.getElementById('current-q').textContent = currentQuestionIndex + 1;
    const progress = ((currentQuestionIndex + 1) / waterQuizQuestions.length) * 100;
    document.getElementById('quiz-progress-bar').style.width = progress + '%';

    // Update navigation buttons
    document.getElementById('prev-btn').style.display = currentQuestionIndex > 0 ? 'block' : 'none';

    if (userAnswers[currentQuestionIndex] !== undefined) {
        if (currentQuestionIndex < waterQuizQuestions.length - 1) {
            document.getElementById('next-btn').style.display = 'block';
            document.getElementById('submit-btn').style.display = 'none';
        } else {
            document.getElementById('next-btn').style.display = 'none';
            document.getElementById('submit-btn').style.display = 'block';
        }
    } else {
        document.getElementById('next-btn').style.display = 'none';
        document.getElementById('submit-btn').style.display = 'none';
    }

    // Add hover effects
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('mouseenter', function() {
            if (userAnswers[currentQuestionIndex] === undefined) {
                this.style.background = '#e0e7ff';
                this.style.borderColor = '#667eea';
            }
        });
        option.addEventListener('mouseleave', function() {
            if (userAnswers[currentQuestionIndex] === undefined) {
                this.style.background = '#f8fafc';
                this.style.borderColor = '#e2e8f0';
            }
        });
    });
}

function selectAnswer(answerIndex) {
    // Don't allow changing answer once selected
    if (userAnswers[currentQuestionIndex] !== undefined) return;

    const question = waterQuizQuestions[currentQuestionIndex];
    userAnswers[currentQuestionIndex] = answerIndex;

    // Update score
    const correctAnswers = userAnswers.filter((ans, idx) => ans === waterQuizQuestions[idx].correct).length;
    document.getElementById('quiz-score').textContent = correctAnswers;

    // Check answer and provide feedback
    const isCorrect = answerIndex === question.correct;
    const selectedOption = document.querySelector(`.quiz-option[data-index="${answerIndex}"]`);

    if (selectedOption) {
        selectedOption.style.background = isCorrect ? '#d1fae5' : '#fee2e2';
        selectedOption.style.borderColor = isCorrect ? '#10b981' : '#ef4444';
    }

    // Show feedback
    const feedbackHTML = `
        <div id="answer-feedback" style="margin-top: 1.5rem; padding: 1.5rem; border-radius: 12px; ${isCorrect ? 'background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%); border-left: 4px solid #10b981;' : 'background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%); border-left: 4px solid #ef4444;'}">
            <h4 style="margin-top: 0; color: ${isCorrect ? '#065f46' : '#991b1b'};">
                ${isCorrect ? '✅ Correct!' : '❌ Incorrect'}
            </h4>
            <p style="margin: 0; color: #1e293b; line-height: 1.6;"><strong>Explanation:</strong> ${question.explanation}</p>
        </div>
    `;

    const existingFeedback = document.getElementById('answer-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }

    document.getElementById('options-container').insertAdjacentHTML('afterend', feedbackHTML);

    // Show appropriate navigation button
    if (currentQuestionIndex < waterQuizQuestions.length - 1) {
        document.getElementById('next-btn').style.display = 'block';
    } else {
        document.getElementById('submit-btn').style.display = 'block';
    }
}

function nextQuestion() {
    if (currentQuestionIndex < waterQuizQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function submitQuiz() {
    // Check if all questions are answered
    if (userAnswers.length < waterQuizQuestions.length) {
        alert('Please answer all questions before submitting!');
        return;
    }

    quizCompleted = true;

    // Calculate score
    const correctAnswers = userAnswers.filter((ans, idx) => ans === waterQuizQuestions[idx].correct).length;
    const percentage = (correctAnswers / waterQuizQuestions.length) * 100;

    // Determine performance level
    let performanceLevel = '';
    let performanceColor = '';
    let performanceIcon = '';

    if (percentage >= 90) {
        performanceLevel = 'Outstanding!';
        performanceColor = '#10b981';
        performanceIcon = '🏆';
    } else if (percentage >= 75) {
        performanceLevel = 'Great Job!';
        performanceColor = '#3b82f6';
        performanceIcon = '🌟';
    } else if (percentage >= 60) {
        performanceLevel = 'Good Work!';
        performanceColor = '#eab308';
        performanceIcon = '👍';
    } else {
        performanceLevel = 'Keep Learning!';
        performanceColor = '#f59e0b';
        performanceIcon = '📚';
    }

    // Hide question and navigation
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('quiz-navigation').style.display = 'none';

    // Show results
    const resultsContainer = document.getElementById('results-container');
    resultsContainer.style.display = 'block';

    resultsContainer.innerHTML = `
        <div style="background: white; padding: 3rem; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); text-align: center;">
            <div style="font-size: 5rem; margin-bottom: 1rem;">${performanceIcon}</div>
            <h2 style="color: ${performanceColor}; margin-bottom: 1rem; font-size: 2.5rem;">${performanceLevel}</h2>

            <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f7fa 100%); padding: 2rem; border-radius: 12px; margin: 2rem 0;">
                <div style="font-size: 4rem; font-weight: bold; color: #0284c7; margin-bottom: 0.5rem;">${correctAnswers}/${waterQuizQuestions.length}</div>
                <div style="font-size: 1.5rem; color: #0369a1; font-weight: 600;">${percentage.toFixed(0)}% Correct</div>
            </div>

            <div style="text-align: left; margin: 2rem 0;">
                <h3 style="color: #667eea; margin-bottom: 1rem;">📊 Detailed Results</h3>
                ${waterQuizQuestions.map((q, idx) => {
                    const isCorrect = userAnswers[idx] === q.correct;
                    return `
                        <div style="background: ${isCorrect ? '#f0fdf4' : '#fef2f2'}; padding: 1rem; margin-bottom: 1rem; border-radius: 8px; border-left: 4px solid ${isCorrect ? '#10b981' : '#ef4444'};">
                            <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                                <span style="font-size: 1.5rem;">${isCorrect ? '✅' : '❌'}</span>
                                <strong>Question ${idx + 1}:</strong> ${q.question}
                            </div>
                            <div style="margin-left: 2rem; color: #64748b;">
                                <p style="margin: 0.3rem 0;"><strong>Your answer:</strong> ${q.options[userAnswers[idx]]}</p>
                                ${!isCorrect ? `<p style="margin: 0.3rem 0;"><strong>Correct answer:</strong> ${q.options[q.correct]}</p>` : ''}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>

            <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem;">
                <button onclick="reviewQuiz()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer;">
                    📖 Review Answers
                </button>
                <button onclick="initWaterQuiz()" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer;">
                    🔄 Retake Quiz
                </button>
            </div>
        </div>
    `;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function reviewQuiz() {
    currentQuestionIndex = 0;
    quizCompleted = true;

    document.getElementById('question-container').style.display = 'block';
    document.getElementById('quiz-navigation').style.display = 'flex';
    document.getElementById('results-container').style.display = 'none';

    // Update navigation for review mode
    document.getElementById('next-btn').style.display = 'block';
    document.getElementById('submit-btn').style.display = 'none';

    displayQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

console.log('✅ Water Conservation Quiz loaded!');
