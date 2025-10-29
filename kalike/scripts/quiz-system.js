/**
 * Interactive Quiz System for Seeds and Seeds Chapter
 */

class QuizSystem {
    constructor() {
        this.questions = [
            {
                id: 'q1',
                question: 'What do seeds need to start sprouting?',
                options: [
                    'Only sunlight',
                    'Only soil',
                    'Water and warmth',
                    'Fertilizer'
                ],
                correct: 2,
                explanation: 'Seeds need water and warmth to begin sprouting. The water softens the seed coat and activates the baby plant inside!'
            },
            {
                id: 'q2',
                question: 'Which seed dispersal method uses wings or parachutes?',
                options: [
                    'Water dispersal',
                    'Animal dispersal',
                    'Wind dispersal',
                    'Explosive dispersal'
                ],
                correct: 2,
                explanation: 'Wind dispersal! Seeds like dandelions and maple have special structures that help them fly on the wind.'
            },
            {
                id: 'q3',
                question: "What was the first sign that Gopal's soaked chana was sprouting?",
                options: [
                    'Green leaves appeared',
                    'A tiny white root grew',
                    'The seed turned red',
                    'Flowers bloomed'
                ],
                correct: 1,
                explanation: 'The first sign was a tiny white root sprouting from the chana! Roots always emerge first to anchor the plant and absorb water.'
            },
            {
                id: 'q4',
                question: 'Which continent did chilli peppers originally come from?',
                options: [
                    'Asia',
                    'Africa',
                    'The Americas',
                    'Europe'
                ],
                correct: 2,
                explanation: "Chilli peppers came from the Americas! Portuguese traders brought them to India in the 1500s, and now they're essential in Indian cooking."
            },
            {
                id: 'q5',
                question: 'What happens during the germination stage?',
                options: [
                    'The seed coat breaks and a root emerges',
                    'The plant produces flowers',
                    'The leaves turn yellow',
                    'The plant stops growing'
                ],
                correct: 0,
                explanation: 'Germination is when the seed coat breaks open and the first root emerges! This is the beginning of the plant\'s life.'
            },
            {
                id: 'q6',
                question: 'Which type of seed can float on water for long distances?',
                options: [
                    'Dandelion',
                    'Coconut',
                    'Burdock',
                    'Balsam'
                ],
                correct: 1,
                explanation: 'Coconuts use water dispersal! They can float on ocean water for long distances and still remain viable.'
            },
            {
                id: 'q7',
                question: 'What are legumes?',
                options: [
                    'Seeds that float on water',
                    'Seeds from grains like rice and wheat',
                    'Seeds like beans, lentils, and chickpeas',
                    'Seeds that explode'
                ],
                correct: 2,
                explanation: 'Legumes include seeds like rajma (kidney beans), moong (green gram), chana (chickpeas), and masoor (lentils). They are packed with protein!'
            },
            {
                id: 'q8',
                question: 'Which part of the plant always emerges first from a sprouting seed?',
                options: [
                    'The leaves',
                    'The flower',
                    'The root',
                    'The stem'
                ],
                correct: 2,
                explanation: 'The root is always the first part to emerge from a sprouting seed! It grows downward to anchor the plant and absorb water.'
            }
        ];

        this.userAnswers = {};
        this.currentQuestion = 0;
        this.score = 0;
        this.quizCompleted = false;
    }

    initialize() {
        this.renderQuiz();
        this.setupEventListeners();
    }

    renderQuiz() {
        const container = document.getElementById('quiz-container');

        let questionsHTML = '';

        this.questions.forEach((q, index) => {
            questionsHTML += `
                <div class="quiz-question" id="question-${index}" style="background: white; padding: 2rem; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); margin-bottom: 2rem; position: relative;">
                    <div style="position: absolute; top: 1rem; right: 1rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 1.1rem;">
                        ${index + 1}
                    </div>
                    <h3 style="color: #667eea; margin-bottom: 1.5rem; padding-right: 3rem;">Question ${index + 1}</h3>
                    <p style="font-size: 1.1rem; margin-bottom: 1.5rem; color: #2d3748; line-height: 1.6;">${q.question}</p>
                    <div class="quiz-options" data-question="${index}">
                        ${q.options.map((option, optIndex) => `
                            <label class="quiz-option" data-question="${index}" data-option="${optIndex}" style="display: block; padding: 1rem 1.5rem; background: #f7fafc; border-radius: 12px; margin-bottom: 0.75rem; cursor: pointer; transition: all 0.3s; border: 2px solid transparent; position: relative;">
                                <input type="radio" name="${q.id}" value="${optIndex}" style="margin-right: 0.75rem; cursor: pointer;">
                                <span style="font-size: 1rem; color: #2d3748;">${option}</span>
                            </label>
                        `).join('')}
                    </div>
                    <div class="question-feedback" id="feedback-${index}" style="display: none; margin-top: 1.5rem; padding: 1.5rem; border-radius: 12px; font-weight: 500;">
                    </div>
                </div>
            `;
        });

        container.innerHTML = `
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 2rem; border-radius: 16px; margin-bottom: 2rem; color: white; text-align: center;">
                <h3 style="color: white; margin-bottom: 0.5rem;">Seeds and Seeds Quiz</h3>
                <p style="color: rgba(255,255,255,0.9); margin: 0;">Test your knowledge with ${this.questions.length} questions!</p>
            </div>

            ${questionsHTML}

            <div style="position: sticky; bottom: 2rem; background: white; padding: 1.5rem; border-radius: 16px; box-shadow: 0 -4px 20px rgba(0,0,0,0.1); display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap;">
                <div style="flex: 1;">
                    <div style="color: #64748b; font-size: 0.9rem; margin-bottom: 0.25rem;">Questions Answered</div>
                    <div id="progress-display" style="font-size: 1.3rem; font-weight: 600; color: #667eea;">0 / ${this.questions.length}</div>
                </div>
                <button id="submit-quiz-btn" disabled style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1.1rem; font-weight: 600; cursor: not-allowed; transition: all 0.3s; box-shadow: 0 4px 20px rgba(102,126,234,0.3); opacity: 0.5;">
                    Submit Quiz
                </button>
            </div>

            <div id="results-container" style="display: none; margin-top: 2rem;"></div>
        `;
    }

    setupEventListeners() {
        // Option selection
        document.querySelectorAll('.quiz-option').forEach(label => {
            label.addEventListener('click', (e) => {
                const questionIndex = parseInt(label.dataset.question);
                const optionIndex = parseInt(label.dataset.option);

                // Clear previous selection styling for this question
                document.querySelectorAll(`.quiz-option[data-question="${questionIndex}"]`).forEach(opt => {
                    opt.style.background = '#f7fafc';
                    opt.style.border = '2px solid transparent';
                });

                // Highlight selected option
                label.style.background = '#e0e7ff';
                label.style.border = '2px solid #667eea';

                // Store answer
                this.userAnswers[questionIndex] = optionIndex;

                // Update progress
                this.updateProgress();
            });
        });

        // Submit button
        document.getElementById('submit-quiz-btn').addEventListener('click', () => this.submitQuiz());
    }

    updateProgress() {
        const answeredCount = Object.keys(this.userAnswers).length;
        document.getElementById('progress-display').textContent = `${answeredCount} / ${this.questions.length}`;

        const submitBtn = document.getElementById('submit-quiz-btn');
        if (answeredCount === this.questions.length) {
            submitBtn.disabled = false;
            submitBtn.style.cursor = 'pointer';
            submitBtn.style.opacity = '1';
        }
    }

    submitQuiz() {
        if (this.quizCompleted) return;

        this.quizCompleted = true;
        this.score = 0;

        // Check answers and show feedback
        this.questions.forEach((q, index) => {
            const userAnswer = this.userAnswers[index];
            const isCorrect = userAnswer === q.correct;

            if (isCorrect) this.score++;

            // Show feedback
            const feedbackDiv = document.getElementById(`feedback-${index}`);
            feedbackDiv.style.display = 'block';

            if (isCorrect) {
                feedbackDiv.style.background = 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)';
                feedbackDiv.style.color = '#065f46';
                feedbackDiv.style.border = '2px solid #10b981';
                feedbackDiv.innerHTML = `
                    <div style="font-size: 1.2rem; margin-bottom: 0.5rem;">✅ Correct!</div>
                    <div style="opacity: 0.9;">${q.explanation}</div>
                `;
            } else {
                feedbackDiv.style.background = 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)';
                feedbackDiv.style.color = '#991b1b';
                feedbackDiv.style.border = '2px solid #ef4444';
                feedbackDiv.innerHTML = `
                    <div style="font-size: 1.2rem; margin-bottom: 0.5rem;">❌ Incorrect</div>
                    <div style="opacity: 0.9; margin-bottom: 0.5rem;"><strong>Correct answer:</strong> ${q.options[q.correct]}</div>
                    <div style="opacity: 0.9;">${q.explanation}</div>
                `;
            }

            // Highlight correct and wrong answers
            document.querySelectorAll(`.quiz-option[data-question="${index}"]`).forEach(opt => {
                const optIndex = parseInt(opt.dataset.option);
                opt.style.pointerEvents = 'none';

                if (optIndex === q.correct) {
                    opt.style.background = '#d1fae5';
                    opt.style.border = '2px solid #10b981';
                } else if (optIndex === userAnswer && !isCorrect) {
                    opt.style.background = '#fee2e2';
                    opt.style.border = '2px solid #ef4444';
                }
            });
        });

        // Show results
        this.showResults();

        // Hide submit button
        document.getElementById('submit-quiz-btn').style.display = 'none';
    }

    showResults() {
        const percentage = Math.round((this.score / this.questions.length) * 100);
        const resultsContainer = document.getElementById('results-container');

        let resultColor, resultGrade, resultMessage, resultBg;

        if (percentage >= 90) {
            resultColor = '#10b981';
            resultGrade = 'Excellent!';
            resultMessage = 'Outstanding! You have mastered the Seeds and Seeds chapter!';
            resultBg = 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)';
        } else if (percentage >= 75) {
            resultColor = '#3b82f6';
            resultGrade = 'Great Job!';
            resultMessage = 'Well done! You have a strong understanding of seed biology!';
            resultBg = 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)';
        } else if (percentage >= 60) {
            resultColor = '#f59e0b';
            resultGrade = 'Good Effort!';
            resultMessage = 'Nice work! Review the chapter to strengthen your knowledge.';
            resultBg = 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)';
        } else {
            resultColor = '#ef4444';
            resultGrade = 'Keep Learning!';
            resultMessage = 'Keep studying! Review the Learn tab and try the interactive activities.';
            resultBg = 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)';
        }

        resultsContainer.innerHTML = `
            <div style="background: ${resultBg}; padding: 3rem; border-radius: 20px; text-align: center; border: 3px solid ${resultColor}; box-shadow: 0 10px 40px rgba(0,0,0,0.1);">
                <div style="font-size: 4rem; margin-bottom: 1rem;">
                    ${percentage >= 90 ? '🏆' : percentage >= 75 ? '🌟' : percentage >= 60 ? '👍' : '📚'}
                </div>
                <h2 style="color: ${resultColor}; margin-bottom: 1rem; font-size: 2rem;">${resultGrade}</h2>
                <div style="font-size: 3rem; font-weight: bold; color: ${resultColor}; margin-bottom: 1rem;">
                    ${this.score} / ${this.questions.length}
                </div>
                <div style="font-size: 1.5rem; font-weight: 600; color: ${resultColor}; margin-bottom: 1rem;">
                    ${percentage}%
                </div>
                <p style="color: ${resultColor}; font-size: 1.1rem; line-height: 1.6; margin-bottom: 2rem; opacity: 0.9;">
                    ${resultMessage}
                </p>
                <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                    <button onclick="location.reload()" style="background: white; color: ${resultColor}; padding: 1rem 2rem; border: 2px solid ${resultColor}; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: all 0.3s;">
                        🔄 Retake Quiz
                    </button>
                    <button onclick="switchTab('learn')" style="background: ${resultColor}; color: white; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: all 0.3s;">
                        📚 Review Chapter
                    </button>
                    <button onclick="switchTab('practice')" style="background: ${resultColor}; color: white; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: all 0.3s;">
                        🎮 Practice Activities
                    </button>
                </div>
            </div>

            <!-- Score Breakdown -->
            <div style="margin-top: 2rem; background: white; padding: 2rem; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.08);">
                <h3 style="color: #667eea; margin-bottom: 1.5rem;">Score Breakdown</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem;">
                    <div style="text-align: center; padding: 1rem; background: #f0fdf4; border-radius: 12px;">
                        <div style="font-size: 2rem; color: #10b981;">✓</div>
                        <div style="font-size: 1.5rem; font-weight: 600; color: #10b981;">${this.score}</div>
                        <div style="color: #64748b; font-size: 0.9rem;">Correct</div>
                    </div>
                    <div style="text-align: center; padding: 1rem; background: #fef2f2; border-radius: 12px;">
                        <div style="font-size: 2rem; color: #ef4444;">✗</div>
                        <div style="font-size: 1.5rem; font-weight: 600; color: #ef4444;">${this.questions.length - this.score}</div>
                        <div style="color: #64748b; font-size: 0.9rem;">Incorrect</div>
                    </div>
                    <div style="text-align: center; padding: 1rem; background: #f0f9ff; border-radius: 12px;">
                        <div style="font-size: 2rem; color: #3b82f6;">%</div>
                        <div style="font-size: 1.5rem; font-weight: 600; color: #3b82f6;">${percentage}%</div>
                        <div style="color: #64748b; font-size: 0.9rem;">Score</div>
                    </div>
                </div>
            </div>
        `;

        resultsContainer.style.display = 'block';

        // Scroll to results
        setTimeout(() => {
            resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
    }
}

// Initialize quiz when loaded
if (typeof window !== 'undefined') {
    window.QuizSystem = QuizSystem;
}
