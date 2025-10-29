/**
 * Quiz System for Experiments with Water Chapter
 * Tests knowledge about floating, sinking, dissolving, and evaporation
 */

const experimentsQuizQuestions = [
    {
        id: 1,
        question: "Why does a puffed puri float on oil while a flat dough sinks in water?",
        options: [
            "Because oil is different from water",
            "Because the puffed puri has air inside making it less dense",
            "Because puris are made to float",
            "Because of magic"
        ],
        correct: 1,
        explanation: "The puffed puri floats because it has air trapped inside it, making it less dense than the oil. The air spreads out the weight over a larger volume, allowing it to float!"
    },
    {
        id: 2,
        question: "Why does a huge iron ship float even though an iron nail sinks?",
        options: [
            "Ships are made of special floating iron",
            "Ships are hollow inside with air, spreading weight over large area",
            "Ships have engines that keep them floating",
            "Because ships are painted"
        ],
        correct: 1,
        explanation: "An iron ship floats because it's hollow and full of air inside. The ship's weight is spread over a very large area. Even though it's made of heavy iron, the shape and trapped air make it float!"
    },
    {
        id: 3,
        question: "What happens when you add salt to water?",
        options: [
            "Water becomes lighter",
            "Water becomes denser (heavier)",
            "Water disappears",
            "Nothing changes"
        ],
        correct: 1,
        explanation: "When you add salt to water, the water becomes denser (heavier for the same volume). This denser water makes it easier for things to float, like eggs or lemons!"
    },
    {
        id: 4,
        question: "How salty is the Dead Sea compared to regular ocean water?",
        options: [
            "Same saltiness",
            "2 times saltier",
            "5 times saltier",
            "10 times saltier"
        ],
        correct: 3,
        explanation: "The Dead Sea is about 10 times saltier than regular ocean water! It has about 300 grams of salt per liter. That's why you can float on it so easily - even if you don't know how to swim!"
    },
    {
        id: 5,
        question: "What happens to salt when it dissolves in water?",
        options: [
            "It disappears completely and is gone",
            "It breaks into tiny invisible particles that spread throughout the water",
            "It floats to the top",
            "It sinks to the bottom"
        ],
        correct: 1,
        explanation: "When salt dissolves, it breaks into particles so tiny you can't see them with your eyes. These particles spread evenly throughout all the water. The salt is still there - you can taste it!"
    },
    {
        id: 6,
        question: "Which of these does NOT dissolve in water?",
        options: [
            "Sugar",
            "Salt",
            "Oil",
            "Milk powder"
        ],
        correct: 2,
        explanation: "Oil does not dissolve in water! It stays as separate droplets and floats on top. Even if you stir vigorously, oil and water don't mix. The other substances all dissolve in water."
    },
    {
        id: 7,
        question: "What can you do to make sugar dissolve faster in water?",
        options: [
            "Keep it still and don't move",
            "Use cold water and wait",
            "Stir it and use warm water",
            "Add more sugar"
        ],
        correct: 2,
        explanation: "To make sugar dissolve faster: stir it continuously (this mixes it better), use warm water (heat speeds up dissolving), and break big lumps into smaller pieces. Warm water and stirring are the best combination!"
    },
    {
        id: 8,
        question: "What is evaporation?",
        options: [
            "Water turning into ice",
            "Water disappearing into nothing",
            "Water changing into water vapor (invisible gas) and going into the air",
            "Water becoming dirty"
        ],
        correct: 2,
        explanation: "Evaporation is when liquid water changes into water vapor - an invisible gas that mixes with the air. The water doesn't disappear; it just changes form and becomes a gas we can't see!"
    },
    {
        id: 9,
        question: "What makes clothes dry faster after washing?",
        options: [
            "Keeping them in a dark, closed room",
            "Putting them in cold water first",
            "Hanging them in sun and wind",
            "Folding them tightly"
        ],
        correct: 2,
        explanation: "Clothes dry faster when hung in sun (heat makes evaporation faster) and wind (moving air carries the water vapor away quickly). Spreading them out also helps as it increases the surface area!"
    },
    {
        id: 10,
        question: "Why did Mahatma Gandhi lead the Dandi March in 1930?",
        options: [
            "To visit the beach",
            "To protest against the British salt law that stopped Indians from making salt",
            "To teach people how to swim",
            "To collect shells from the sea"
        ],
        correct: 1,
        explanation: "Gandhi led the Dandi March to protest against the unfair British law that didn't allow Indians to make their own salt - even from sea water! He walked 385 km and made salt at Dandi beach, breaking the unjust law and inspiring millions to join the freedom movement!"
    }
];

let currentQuestionIndex = 0;
let userAnswers = [];
let quizCompleted = false;

function initExperimentsQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;

    currentQuestionIndex = 0;
    userAnswers = [];
    quizCompleted = false;

    container.innerHTML = `
        <div style="max-width: 900px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 2rem; border-radius: 16px; margin-bottom: 2rem; text-align: center;">
                <h2 style="margin: 0 0 0.5rem 0; font-size: 2rem;">✅ Water Experiments Quiz</h2>
                <p style="margin: 0; opacity: 0.95;">Test your knowledge about water experiments!</p>
            </div>

            <!-- Quiz Progress -->
            <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); margin-bottom: 2rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span style="font-weight: 600; color: #667eea;">Question <span id="current-q">1</span> of ${experimentsQuizQuestions.length}</span>
                    <span style="font-weight: 600; color: #764ba2;">Score: <span id="quiz-score">0</span>/${experimentsQuizQuestions.length}</span>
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
    const question = experimentsQuizQuestions[currentQuestionIndex];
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
    const progress = ((currentQuestionIndex + 1) / experimentsQuizQuestions.length) * 100;
    document.getElementById('quiz-progress-bar').style.width = progress + '%';

    // Update navigation buttons
    document.getElementById('prev-btn').style.display = currentQuestionIndex > 0 ? 'block' : 'none';

    if (userAnswers[currentQuestionIndex] !== undefined) {
        if (currentQuestionIndex < experimentsQuizQuestions.length - 1) {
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
    if (userAnswers[currentQuestionIndex] !== undefined) return;

    const question = experimentsQuizQuestions[currentQuestionIndex];
    userAnswers[currentQuestionIndex] = answerIndex;

    // Update score
    const correctAnswers = userAnswers.filter((ans, idx) => ans === experimentsQuizQuestions[idx].correct).length;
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
    if (currentQuestionIndex < experimentsQuizQuestions.length - 1) {
        document.getElementById('next-btn').style.display = 'block';
    } else {
        document.getElementById('submit-btn').style.display = 'block';
    }
}

function nextQuestion() {
    if (currentQuestionIndex < experimentsQuizQuestions.length - 1) {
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
    if (userAnswers.length < experimentsQuizQuestions.length) {
        alert('Please answer all questions before submitting!');
        return;
    }

    quizCompleted = true;

    const correctAnswers = userAnswers.filter((ans, idx) => ans === experimentsQuizQuestions[idx].correct).length;
    const percentage = (correctAnswers / experimentsQuizQuestions.length) * 100;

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

    document.getElementById('question-container').style.display = 'none';
    document.getElementById('quiz-navigation').style.display = 'none';

    const resultsContainer = document.getElementById('results-container');
    resultsContainer.style.display = 'block';

    resultsContainer.innerHTML = `
        <div style="background: white; padding: 3rem; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); text-align: center;">
            <div style="font-size: 5rem; margin-bottom: 1rem;">${performanceIcon}</div>
            <h2 style="color: ${performanceColor}; margin-bottom: 1rem; font-size: 2.5rem;">${performanceLevel}</h2>

            <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f7fa 100%); padding: 2rem; border-radius: 12px; margin: 2rem 0;">
                <div style="font-size: 4rem; font-weight: bold; color: #0284c7; margin-bottom: 0.5rem;">${correctAnswers}/${experimentsQuizQuestions.length}</div>
                <div style="font-size: 1.5rem; color: #0369a1; font-weight: 600;">${percentage.toFixed(0)}% Correct</div>
            </div>

            <div style="text-align: left; margin: 2rem 0;">
                <h3 style="color: #667eea; margin-bottom: 1rem;">📊 Detailed Results</h3>
                ${experimentsQuizQuestions.map((q, idx) => {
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
                <button onclick="initExperimentsQuiz()" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer;">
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

    document.getElementById('next-btn').style.display = 'block';
    document.getElementById('submit-btn').style.display = 'none';

    displayQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

console.log('✅ Water Experiments Quiz loaded!');
