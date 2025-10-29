/**
 * Whose Forests Quiz
 * Interactive quiz covering forests, adivasi rights, and forest conservation
 */

window.initializeForestsQuiz = function() {
    const quizContainer = document.getElementById('forests-quiz-container');

    const questions = [
        {
            question: "What does 'Suryamani' mean?",
            options: [
                "Moon girl",
                "Girl star",
                "Sun child",
                "Forest daughter"
            ],
            correct: 1,
            explanation: "Suryamani means 'Girl star'. Her grandmother gave her this beautiful name."
        },
        {
            question: "What did Budhiyamai call the forest?",
            options: [
                "Green paradise",
                "Collective bank",
                "Natural market",
                "Sacred land"
            ],
            correct: 1,
            explanation: "Budhiyamai called the forest their 'collective bank' because it provided everything the community needed."
        },
        {
            question: "What does 'adivasi' mean?",
            options: [
                "Forest people",
                "Mountain dwellers",
                "Original inhabitants",
                "Tribal communities"
            ],
            correct: 2,
            explanation: "Adivasi means 'original inhabitants' - the first people who lived in a region."
        },
        {
            question: "What did the contractor want from the forest?",
            options: [
                "Bamboo and timber",
                "Herbs and fruits",
                "Honey and flowers",
                "Water and minerals"
            ],
            correct: 0,
            explanation: "The contractor wanted to cut down bamboo and trees (timber) to sell for profit."
        },
        {
            question: "What did Budhiyamai do when the contractor came?",
            options: [
                "Ran away",
                "Called the police",
                "Stood firm and stopped him",
                "Sold him the bamboo"
            ],
            correct: 2,
            explanation: "Budhiyamai stood firm and refused to let the contractor take forest resources that belonged to the community."
        },
        {
            question: "Why did Suryamani have to stop going to school?",
            options: [
                "She didn't like studying",
                "Family needed her to work",
                "School was too far",
                "There was no teacher"
            ],
            correct: 1,
            explanation: "Hard times came and the family needed Suryamani to work instead of going to school."
        },
        {
            question: "What is 'jhoom farming'?",
            options: [
                "Modern farming with machines",
                "Growing only one crop",
                "Shifting cultivation method",
                "Underwater farming"
            ],
            correct: 2,
            explanation: "Jhoom is traditional shifting cultivation where communities rotate between different forest patches."
        },
        {
            question: "How long does jhoom farming use one patch of land?",
            options: [
                "1 year",
                "2-3 years",
                "5-10 years",
                "20-30 years"
            ],
            correct: 1,
            explanation: "Jhoom farmers use one patch for 2-3 years, then let it rest for 15-20 years to regenerate."
        },
        {
            question: "What is the name of Suryamani's cultural centre?",
            options: [
                "Torang",
                "Mizoram",
                "Adivasi",
                "Jhoom"
            ],
            correct: 0,
            explanation: "Torang is the cultural centre that Suryamani helped establish to preserve and celebrate adivasi culture."
        },
        {
            question: "What does Torang mean?",
            options: [
                "Forest home",
                "Dancing ground",
                "Sacred place",
                "Learning center"
            ],
            correct: 1,
            explanation: "Torang means 'dancing ground' in the local language."
        },
        {
            question: "In which state do Mizo people practice jhoom farming?",
            options: [
                "Assam",
                "Meghalaya",
                "Mizoram",
                "Nagaland"
            ],
            correct: 2,
            explanation: "Mizo people live in Mizoram and practice traditional jhoom farming there."
        },
        {
            question: "What crops are grown in jhoom farming?",
            options: [
                "Only rice",
                "Only vegetables",
                "Rice, vegetables, and other crops together",
                "Only wheat"
            ],
            correct: 2,
            explanation: "Jhoom farming grows multiple crops together - rice, vegetables, and other plants - creating biodiversity."
        },
        {
            question: "What is the Right to Forest Act?",
            options: [
                "Law about cutting trees",
                "Law protecting forest animals",
                "Law giving adivasis rights over forests",
                "Law about planting trees"
            ],
            correct: 2,
            explanation: "The Right to Forest Act (2007) recognizes and gives legal rights to adivasi communities over the forests they have lived in for generations."
        },
        {
            question: "What happened when contractors came to Madhya Pradesh forests?",
            options: [
                "People welcomed them",
                "Forest was destroyed for profit",
                "Nothing changed",
                "More trees grew"
            ],
            correct: 1,
            explanation: "Contractors cut down forests to sell timber for profit, destroying the forest ecosystem."
        },
        {
            question: "Why are bamboo forests important for adivasis?",
            options: [
                "Only for making baskets",
                "Only for building houses",
                "For food, shelter, crafts, and livelihood",
                "Only for selling"
            ],
            correct: 2,
            explanation: "Bamboo provides food, materials for houses, materials for crafts, and income - it's essential for adivasi livelihoods."
        },
        {
            question: "What is special about the relationship between adivasis and forests?",
            options: [
                "They just live near forests",
                "They only use forests for timber",
                "They live in harmony, protecting and using sustainably",
                "They avoid forests"
            ],
            correct: 2,
            explanation: "Adivasis live in harmony with forests, taking only what they need and protecting the ecosystem for future generations."
        },
        {
            question: "What problem did Sikhya write about in his letter?",
            options: [
                "Too many trees",
                "Forests being destroyed",
                "Too much rain",
                "Wild animals"
            ],
            correct: 1,
            explanation: "Sikhya wrote about how forests were being destroyed, threatening the way of life of forest communities."
        },
        {
            question: "Why do jhoom farmers leave land to rest for 15-20 years?",
            options: [
                "They forget about it",
                "To let the forest and soil regenerate naturally",
                "Because they are lazy",
                "To confuse others"
            ],
            correct: 1,
            explanation: "Leaving land to rest allows the forest to regrow and the soil to regain its nutrients naturally - this is sustainable farming."
        },
        {
            question: "What can we learn from Suryamani's story?",
            options: [
                "Forests are only for timber",
                "One person cannot make a difference",
                "Standing up for rights and culture is important",
                "Education is not necessary"
            ],
            correct: 2,
            explanation: "Suryamani's story teaches us the importance of standing up for rights, protecting culture, and fighting for justice."
        },
        {
            question: "What makes jhoom farming sustainable?",
            options: [
                "Using chemical fertilizers",
                "Growing only one crop",
                "Rotating patches and letting land regenerate",
                "Cutting down all trees"
            ],
            correct: 2,
            explanation: "Jhoom farming is sustainable because it rotates between patches, allowing each area to rest and regenerate for many years."
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function renderQuestion() {
        const q = questions[currentQuestion];

        quizContainer.innerHTML = `
            <div class="quiz-header">
                <div class="quiz-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${(currentQuestion / questions.length) * 100}%"></div>
                    </div>
                    <p class="progress-text">Question ${currentQuestion + 1} of ${questions.length}</p>
                </div>
                <div class="quiz-score">
                    <span class="score-label">Score:</span>
                    <span class="score-value">${score}/${currentQuestion}</span>
                </div>
            </div>

            <div class="question-container">
                <h3 class="question-text">${q.question}</h3>

                <div class="options-container">
                    ${q.options.map((option, index) => `
                        <button class="option-btn" data-index="${index}">
                            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                            <span class="option-text">${option}</span>
                        </button>
                    `).join('')}
                </div>

                <div id="explanation" class="explanation hidden"></div>

                <div class="quiz-navigation">
                    ${currentQuestion > 0 ? '<button id="prev-btn" class="nav-btn secondary">← Previous</button>' : '<div></div>'}
                    <button id="next-btn" class="nav-btn primary hidden">Next →</button>
                </div>
            </div>
        `;

        // Add event listeners
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', () => selectAnswer(parseInt(btn.dataset.index)));
        });

        const prevBtn = document.getElementById('prev-btn');
        if (prevBtn) {
            prevBtn.addEventListener('click', previousQuestion);
        }

        const nextBtn = document.getElementById('next-btn');
        if (nextBtn) {
            nextBtn.addEventListener('click', nextQuestion);
        }

        answered = false;
    }

    function selectAnswer(selectedIndex) {
        if (answered) return;

        answered = true;
        const q = questions[currentQuestion];
        const optionBtns = document.querySelectorAll('.option-btn');

        // Show results
        optionBtns.forEach((btn, index) => {
            btn.disabled = true;
            if (index === q.correct) {
                btn.classList.add('correct');
            } else if (index === selectedIndex) {
                btn.classList.add('incorrect');
            }
        });

        // Update score
        if (selectedIndex === q.correct) {
            score++;
            // Update score display
            document.querySelector('.score-value').textContent = `${score}/${currentQuestion + 1}`;
        }

        // Show explanation
        const explanationDiv = document.getElementById('explanation');
        explanationDiv.className = selectedIndex === q.correct ? 'explanation correct' : 'explanation incorrect';
        explanationDiv.innerHTML = `
            <p class="explanation-label">${selectedIndex === q.correct ? '✅ Correct!' : '❌ Incorrect'}</p>
            <p class="explanation-text">${q.explanation}</p>
        `;

        // Show next button
        const nextBtn = document.getElementById('next-btn');
        if (currentQuestion < questions.length - 1) {
            nextBtn.classList.remove('hidden');
        } else {
            // Show finish button
            nextBtn.textContent = 'See Results 🎉';
            nextBtn.classList.remove('hidden');
            nextBtn.onclick = showResults;
        }
    }

    function nextQuestion() {
        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            renderQuestion();
        }
    }

    function previousQuestion() {
        if (currentQuestion > 0) {
            currentQuestion--;
            renderQuestion();
        }
    }

    function showResults() {
        const percentage = Math.round((score / questions.length) * 100);
        let message, emoji, color;

        if (percentage >= 90) {
            message = "Outstanding! You're a forest conservation expert!";
            emoji = "🏆";
            color = "#059669";
        } else if (percentage >= 75) {
            message = "Excellent work! You understand forest ecosystems well!";
            emoji = "⭐";
            color = "#10b981";
        } else if (percentage >= 60) {
            message = "Good job! You're learning about adivasi rights and forests!";
            emoji = "👍";
            color = "#34d399";
        } else {
            message = "Keep learning! Review the chapter to understand more about forests and communities.";
            emoji = "📚";
            color = "#6ee7b7";
        }

        quizContainer.innerHTML = `
            <div class="quiz-results">
                <div class="results-icon" style="color: ${color}">${emoji}</div>
                <h2 class="results-title">Quiz Complete!</h2>
                <div class="results-score">
                    <div class="score-circle" style="border-color: ${color}">
                        <span class="score-number">${score}</span>
                        <span class="score-total">/ ${questions.length}</span>
                    </div>
                    <p class="score-percentage" style="color: ${color}">${percentage}%</p>
                </div>
                <p class="results-message">${message}</p>

                <div class="results-actions">
                    <button class="action-btn primary" onclick="window.initializeForestsQuiz()">
                        🔄 Retake Quiz
                    </button>
                    <button class="action-btn secondary" onclick="window.reviewAnswers()">
                        📋 Review Answers
                    </button>
                </div>

                <div class="results-tips">
                    <h4>💡 Key Takeaways:</h4>
                    <ul>
                        <li>Adivasis are original inhabitants with deep forest knowledge</li>
                        <li>Jhoom farming is a sustainable traditional practice</li>
                        <li>Forests are "collective banks" providing for communities</li>
                        <li>The Right to Forest Act (2007) protects adivasi rights</li>
                        <li>Standing up for rights and culture is important</li>
                    </ul>
                </div>
            </div>
        `;
    }

    window.reviewAnswers = function() {
        quizContainer.innerHTML = `
            <div class="review-container">
                <div class="review-header">
                    <h2>📋 Answer Review</h2>
                    <p>Your score: ${score}/${questions.length} (${Math.round((score / questions.length) * 100)}%)</p>
                </div>

                <div class="review-questions">
                    ${questions.map((q, index) => `
                        <div class="review-question">
                            <h4>Question ${index + 1}: ${q.question}</h4>
                            <p class="review-correct">✅ Correct answer: ${q.options[q.correct]}</p>
                            <p class="review-explanation">${q.explanation}</p>
                        </div>
                    `).join('')}
                </div>

                <div class="review-actions">
                    <button class="action-btn primary" onclick="window.initializeForestsQuiz()">
                        🔄 Retake Quiz
                    </button>
                </div>
            </div>
        `;
    };

    // Start quiz
    renderQuestion();
};
