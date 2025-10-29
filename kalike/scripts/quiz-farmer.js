const farmerQuizQuestions = [
    {
        question: "Who tells the story in this chapter?",
        options: [
            "Damjibhai the farmer",
            "A bajra seed stored since 1940",
            "Hasmukh the modern farmer",
            "Paresh the truck driver"
        ],
        correctAnswer: 1,
        explanation: "The story is narrated by a small bajra seed that has been stored in a wooden box since 1940. Through the seed's eyes, we learn about changes in farming over 80 years."
    },
    {
        question: "Where was the seed born (which village)?",
        options: [
            "Dehri village",
            "Mumbai",
            "Vangaam in Gujarat",
            "Delhi"
        ],
        correctAnswer: 2,
        explanation: "The bajra seed was born in Vangaam village in Gujarat in 1940, during a year of good harvest."
    },
    {
        question: "What did Damjibhai use to protect seeds from insects in the wooden box?",
        options: [
            "Chemical pesticides",
            "Neem leaves",
            "Plastic covers",
            "Salt"
        ],
        correctAnswer: 1,
        explanation: "Damjibhai put neem leaves in the wooden box to naturally protect the seeds from insects. Neem has natural insect-repelling properties."
    },
    {
        question: "What is 'undhiya'?",
        options: [
            "A type of grain",
            "A farming tool",
            "A dish cooked in clay pot placed upside down",
            "A traditional dance"
        ],
        correctAnswer: 2,
        explanation: "Undhiya is a traditional Gujarati dish made by cooking vegetables in a clay pot that is sealed and placed upside down between hot coals. The word means 'upside down' in Gujarati."
    },
    {
        question: "Which crop diversity was seen in traditional farming?",
        options: [
            "Only wheat",
            "Only cotton",
            "Many varieties - bajra, jowar, wheat, vegetables, pulses",
            "Only rice"
        ],
        correctAnswer: 2,
        explanation: "Traditional farmers like Damjibhai grew many different types of crops - bajra, jowar, wheat, vegetables, and pulses in different seasons. This diversity was good for soil health and food security."
    },
    {
        question: "Why did farmers start growing only one or two crops?",
        options: [
            "They got lazy",
            "Only wheat and cotton got better prices in the market",
            "Other seeds were not available",
            "The government forced them"
        ],
        correctAnswer: 1,
        explanation: "Farmers found that only one or two crops like wheat and cotton got better prices in the market. So they started growing only these 'cash crops' to make more money, forgetting traditional crops."
    },
    {
        question: "What modern farming equipment did Hasmukh buy?",
        options: [
            "Computer and mobile phone",
            "Tractor, motorcycle, and electric motor",
            "Helicopter",
            "Solar panels"
        ],
        correctAnswer: 1,
        explanation: "Hasmukh bought modern equipment for farming including a tractor to plough fields, a motorcycle to travel to the city, and an electric motor to pump water."
    },
    {
        question: "What was the seed's doubt about Hasmukh's 'progress'?",
        options: [
            "It was too expensive",
            "Workers, bullocks, and traditional seeds were no longer needed",
            "It was too slow",
            "It made the food tastier"
        ],
        correctAnswer: 1,
        explanation: "The seed doubted whether this was real progress because traditional seeds like bajra, animals like bullocks, and farm workers were no longer needed. The seed wondered how these people would earn money."
    },
    {
        question: "Why did Hasmukh need to buy chemical fertilizers?",
        options: [
            "They were cheaper than cow dung",
            "Without cows and buffaloes, there was no cow dung for natural fertilizer",
            "The government forced him",
            "He liked the smell"
        ],
        correctAnswer: 1,
        explanation: "Without keeping cows and buffaloes (because tractors replaced bullocks), there was no cow dung available to use as natural fertilizer. So Hasmukh had to buy expensive chemical fertilizers."
    },
    {
        question: "What happened to the soil from growing the same crop repeatedly and using chemicals?",
        options: [
            "It became more fertile",
            "It stayed the same",
            "It became degraded and nothing could grow well",
            "It turned into gold"
        ],
        correctAnswer: 2,
        explanation: "Growing the same crop over and over, and using so many chemicals, affected the soil badly. It became degraded and infertile, so nothing could grow well there anymore."
    },
    {
        question: "What did Paresh (Hasmukh's son) want to use the wooden seed box for?",
        options: [
            "To store more seeds",
            "To keep screws and tools for his truck",
            "To sell it",
            "To grow flowers"
        ],
        correctAnswer: 1,
        explanation: "Paresh wanted to use his grandfather's precious wooden seed box to keep screws and tools for his truck. This shows how traditional farming heritage was being forgotten and lost its value."
    },
    {
        question: "Why did Paresh become a truck driver instead of a farmer?",
        options: [
            "He liked driving",
            "Farming had become difficult, stressful, and full of debt",
            "His father forced him",
            "Farmers earn too much money"
        ],
        correctAnswer: 1,
        explanation: "Paresh saw how stressed and worried his father was with farming - dealing with expenses, loans, and crop failures. Farming was no longer attractive or sustainable, so he chose to become a truck driver."
    },
    {
        question: "What does Bhaskarbhai use croton plants for?",
        options: [
            "To sell in the market",
            "As a signal to know when soil needs water",
            "To make medicine",
            "To feed animals"
        ],
        correctAnswer: 1,
        explanation: "Bhaskarbhai uses croton plants as a signal system. Croton roots don't go deep, so when topsoil becomes dry, the croton leaves bend and become limp, telling him that area needs water."
    },
    {
        question: "How do earthworms help the soil?",
        options: [
            "They eat the crops",
            "They dig tunnels for air/water and their droppings fertilize soil",
            "They make the soil hard",
            "They kill other insects"
        ],
        correctAnswer: 1,
        explanation: "Earthworms are the soil's best friends! They dig tunnels that let air and water into soil. They eat dead leaves and their droppings are excellent natural fertilizer."
    },
    {
        question: "What is compost?",
        options: [
            "A chemical fertilizer",
            "A type of seed",
            "Natural fertilizer made from rotting leaves and kitchen waste",
            "A farming machine"
        ],
        correctAnswer: 2,
        explanation: "Compost is natural fertilizer made from rotting leaves, vegetable peels, fruit waste, and other organic matter. Earthworms help turn this waste into rich compost that's excellent for soil."
    },
    {
        question: "How much money did farmer Nallappa Reddy owe as a bank loan?",
        options: [
            "₹500",
            "₹24,000",
            "₹10 lakh",
            "₹1 crore"
        ],
        correctAnswer: 1,
        explanation: "Nallappa Reddy took a bank loan of ₹24,000. Even after repaying ₹34,000 to various lenders, he still owed money and was sent to jail for not being able to repay."
    },
    {
        question: "According to government figures, how many farmers died by suicide between 1997 and 2005?",
        options: [
            "150",
            "1,500",
            "15,000",
            "1,50,000 (one lakh fifty thousand)"
        ],
        correctAnswer: 3,
        explanation: "According to government figures, about 1,50,000 (one lakh fifty thousand) farmers died by suicide between 1997 and 2005 due to debt and farming losses. This shows the serious crisis farmers face."
    },
    {
        question: "What does 'technology' mean according to the chapter?",
        options: [
            "Only big machines and computers",
            "Only modern equipment",
            "Any process, method, or tool used to do work - including hand methods",
            "Only things that use electricity"
        ],
        correctAnswer: 2,
        explanation: "Technology means any process, method, or tool used to do work. Making dough by hand is also a technology! Both traditional hand methods and modern machines are technologies - just different types."
    },
    {
        question: "In the journey from seed to plate, what tool is used for threshing (separating seeds from cobs)?",
        options: [
            "Sickle",
            "Mortar and pestle (okhli-moosli)",
            "Rolling pin",
            "Sieve"
        ],
        correctAnswer: 1,
        explanation: "Mortar and pestle (okhli-moosli) is used for threshing. The bajra cobs are placed in the mortar and crushed with the pestle to separate seeds from the cob."
    },
    {
        question: "What is real progress according to the chapter's message?",
        options: [
            "Just earning more money",
            "Only buying modern machines",
            "Farmers living with dignity, healthy soil, sustainable practices, no debt",
            "Growing only cash crops"
        ],
        correctAnswer: 2,
        explanation: "Real progress should mean: farmers can live with dignity without debt, soil stays healthy for future generations, traditional knowledge is preserved, diverse crops are grown, and farming is sustainable. It's not just about earning money."
    }
];

window.initializeFarmerQuiz = function() {
    const container = document.getElementById('quiz-content');

    let currentQuestion = 0;
    let score = 0;
    let answers = [];

    function renderQuiz() {
        container.innerHTML = `
            <div style="max-width: 900px; margin: 0 auto;">
                <h2 style="color: #1a202c; text-align: center; margin-bottom: 10px; font-weight: 600;">📝 Farmer's Story Quiz</h2>
                <p style="text-align: center; color: #4a5568; margin-bottom: 30px;">
                    Test your understanding of the changes in Indian farming
                </p>

                <div style="background: #f7fafc; padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem; border-left: 4px solid #3b9b9b;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                        <div style="font-weight: 600; color: #3b9b9b;">
                            Question ${currentQuestion + 1} of ${farmerQuizQuestions.length}
                        </div>
                        <div style="font-weight: 600; color: #16a34a;">
                            Score: ${score}/${farmerQuizQuestions.length}
                        </div>
                    </div>
                    <div style="background: #e5e7eb; height: 8px; border-radius: 4px; overflow: hidden;">
                        <div style="background: #3b9b9b; height: 100%; width: ${(currentQuestion / farmerQuizQuestions.length) * 100}%; transition: width 0.3s;"></div>
                    </div>
                </div>

                <div id="question-container"></div>

                <div id="result-container" style="display: none;"></div>
            </div>
        `;

        if (currentQuestion < farmerQuizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }

    function showQuestion() {
        const question = farmerQuizQuestions[currentQuestion];
        const questionContainer = document.getElementById('question-container');

        questionContainer.innerHTML = `
            <div style="background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
                <h3 style="color: #1a202c; margin-top: 0; line-height: 1.5; font-weight: 600;">
                    ${question.question}
                </h3>

                <div id="options-container" style="margin-top: 1.5rem;">
                    ${question.options.map((option, index) => `
                        <div class="quiz-option" data-index="${index}"
                            style="background: #f7fafc; padding: 1rem; border-radius: 8px; margin-bottom: 0.75rem; cursor: pointer; border-left: 3px solid transparent; transition: all 0.2s;"
                            onmouseover="this.style.borderLeftColor='#3b9b9b'; this.style.borderLeftWidth='4px'"
                            onmouseout="this.style.borderLeftColor='transparent'; this.style.borderLeftWidth='3px'"
                            onclick="selectAnswer(${index})">
                            <div style="display: flex; align-items: center;">
                                <div style="width: 28px; height: 28px; border-radius: 50%; border: 2px solid #3b9b9b; display: flex; align-items: center; justify-content: center; margin-right: 1rem; font-weight: 600; color: #3b9b9b; font-size: 14px;">
                                    ${String.fromCharCode(65 + index)}
                                </div>
                                <div style="flex: 1; color: #2d3748; font-size: 1rem;">
                                    ${option}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div id="feedback-container" style="margin-top: 1.5rem; display: none;"></div>
            </div>
        `;
    }

    window.selectAnswer = function(selectedIndex) {
        const question = farmerQuizQuestions[currentQuestion];
        const isCorrect = selectedIndex === question.correctAnswer;

        if (isCorrect) {
            score++;
        }

        answers.push({
            question: question.question,
            selected: question.options[selectedIndex],
            correct: question.options[question.correctAnswer],
            isCorrect: isCorrect
        });

        // Show feedback
        const options = document.querySelectorAll('.quiz-option');
        options.forEach((option, index) => {
            option.style.pointerEvents = 'none';
            if (index === question.correctAnswer) {
                option.style.background = 'linear-gradient(135deg, #d1fae5, #a7f3d0)';
                option.style.borderColor = '#16a34a';
            } else if (index === selectedIndex && !isCorrect) {
                option.style.background = 'linear-gradient(135deg, #fee2e2, #fecaca)';
                option.style.borderColor = '#ef4444';
            }
        });

        const feedbackContainer = document.getElementById('feedback-container');
        feedbackContainer.style.display = 'block';
        feedbackContainer.innerHTML = `
            <div style="background: ${isCorrect ? '#d1fae5' : '#fee2e2'}; padding: 1.25rem; border-radius: 8px; border-left: 4px solid ${isCorrect ? '#16a34a' : '#ef4444'};">
                <h4 style="color: ${isCorrect ? '#16a34a' : '#ef4444'}; margin-top: 0; font-weight: 600;">
                    ${isCorrect ? '✅ Correct!' : '❌ Incorrect'}
                </h4>
                <p style="line-height: 1.6; color: #2d3748; margin-bottom: 1rem;">
                    ${question.explanation}
                </p>
                <button onclick="nextQuestion()"
                    style="padding: 0.75rem 1.5rem; background: #3b9b9b; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 500; font-size: 1rem; transition: background 0.2s;"
                    onmouseover="this.style.background='#2c7a7a'"
                    onmouseout="this.style.background='#3b9b9b'">
                    ${currentQuestion < farmerQuizQuestions.length - 1 ? 'Next Question →' : 'See Results'}
                </button>
            </div>
        `;
    };

    window.nextQuestion = function() {
        currentQuestion++;
        renderQuiz();
    };

    function showResults() {
        const percentage = Math.round((score / farmerQuizQuestions.length) * 100);
        const passed = percentage >= 70;

        let performanceMessage = '';
        let performanceColor = '';

        if (percentage >= 90) {
            performanceMessage = 'Outstanding! You have excellent understanding of farming changes!';
            performanceColor = '#16a34a';
        } else if (percentage >= 70) {
            performanceMessage = 'Great job! You understand the story well!';
            performanceColor = '#16a34a';
        } else if (percentage >= 50) {
            performanceMessage = 'Good effort! Review the chapter to improve your understanding.';
            performanceColor = '#f59e0b';
        } else {
            performanceMessage = 'Keep learning! Read the chapter again carefully.';
            performanceColor = '#ef4444';
        }

        document.getElementById('question-container').style.display = 'none';
        const resultContainer = document.getElementById('result-container');
        resultContainer.style.display = 'block';

        resultContainer.innerHTML = `
            <div style="background: white; padding: 2.5rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); text-align: center;">
                <div style="font-size: 80px; margin-bottom: 1.25rem;">
                    ${passed ? '🎉' : '📚'}
                </div>
                <h2 style="color: ${performanceColor}; margin-bottom: 1rem; font-weight: 600;">
                    ${passed ? 'Quiz Completed!' : 'Keep Learning!'}
                </h2>
                <div style="font-size: 3rem; font-weight: bold; color: #3b9b9b; margin-bottom: 0.5rem;">
                    ${score}/${farmerQuizQuestions.length}
                </div>
                <div style="font-size: 1.5rem; color: #4a5568; margin-bottom: 2rem;">
                    ${percentage}%
                </div>
                <p style="font-size: 18px; color: ${performanceColor}; margin-bottom: 40px;">
                    ${performanceMessage}
                </p>

                <div style="background: #f7fafc; padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem; border-left: 4px solid #3b9b9b; text-align: left;">
                    <h3 style="color: #1a202c; margin-top: 0; font-weight: 600;">📊 Review Your Answers</h3>
                    ${answers.map((answer, index) => `
                        <div style="background: white; padding: 1rem; border-radius: 8px; margin-bottom: 0.75rem;">
                            <div style="font-weight: 600; color: #1a202c; margin-bottom: 0.5rem;">
                                Question ${index + 1}: ${answer.question}
                            </div>
                            <div style="margin-bottom: 0.25rem; color: #2d3748;">
                                <span style="color: ${answer.isCorrect ? '#16a34a' : '#ef4444'};">
                                    ${answer.isCorrect ? '✅' : '❌'}
                                </span>
                                Your answer: ${answer.selected}
                            </div>
                            ${!answer.isCorrect ? `
                                <div style="color: #16a34a;">
                                    ✓ Correct answer: ${answer.correct}
                                </div>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>

                <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                    <button onclick="retakeQuiz()"
                        style="padding: 0.75rem 1.5rem; background: #3b9b9b; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 500; font-size: 1rem; transition: background 0.2s;"
                        onmouseover="this.style.background='#2c7a7a'"
                        onmouseout="this.style.background='#3b9b9b'">
                        🔄 Retake Quiz
                    </button>
                    <button onclick="window.location.href='index.html'"
                        style="padding: 0.75rem 1.5rem; background: #6b7280; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 500; font-size: 1rem; transition: background 0.2s;"
                        onmouseover="this.style.background='#4b5563'"
                        onmouseout="this.style.background='#6b7280'">
                        ← Back to Chapters
                    </button>
                </div>
            </div>
        `;
    }

    window.retakeQuiz = function() {
        currentQuestion = 0;
        score = 0;
        answers = [];
        renderQuiz();
    };

    renderQuiz();
};
