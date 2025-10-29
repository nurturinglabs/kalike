/**
 * Quiz for "Walls Tell Stories" Chapter
 * Test knowledge about Golconda Fort history, architecture, and engineering
 */

const wallsQuizQuestions = [
    {
        question: "How many bastions (burj) does Golconda Fort have?",
        options: ["45", "67", "87", "107"],
        correctAnswer: 2,
        explanation: "Golconda Fort has 87 bastions strategically placed along its walls. These large protruding structures allowed soldiers to watch for enemies approaching from any direction and defend the fort effectively."
    },
    {
        question: "What was the primary purpose of iron spikes on the fort gates?",
        options: [
            "Decoration",
            "To prevent enemy elephants from breaking the gates",
            "To hang flags and banners",
            "To store weapons"
        ],
        correctAnswer: 1,
        explanation: "Iron spikes were reinforced on the gates to prevent enemy elephants from being used as battering rams. Elephants were powerful animals used in ancient warfare to break down gates, and the spikes kept them at a safe distance."
    },
    {
        question: "During which period did the Qutubshahi Sultans rule from Golconda Fort?",
        options: ["1200-1400", "1400-1600", "1518-1687", "1700-1800"],
        correctAnswer: 2,
        explanation: "The Qutubshahi Sultans ruled from Golconda Fort from 1518 to 1687 (nearly 170 years!). They transformed it from a simple mud fort into a magnificent granite fortress city with beautiful palaces, gardens, and advanced systems."
    },
    {
        question: "How long did Aurangzeb's siege of Golconda Fort last?",
        options: ["2 months", "4 months", "8 months", "12 months"],
        correctAnswer: 2,
        explanation: "Aurangzeb's siege lasted 8 months! Despite having a massive army, he couldn't break through the fort's defenses. The fort finally fell only when someone from inside betrayed the defenders and opened the gates."
    },
    {
        question: "What powered the ancient water-lifting system at Golconda Fort?",
        options: [
            "Human workers carrying buckets",
            "Bullocks walking in circles turning wheels",
            "Wind-powered pumps",
            "Steam engines"
        ],
        correctAnswer: 1,
        explanation: "Bullocks (strong bulls) walked in circles at the bottom of the hill, turning large Persian wheels. These wheels were connected to a system of smaller wheels and pulleys that lifted water through clay pipes to the palace at the top—all without electricity!"
    },
    {
        question: "Why did Golconda Fort finally fall to Aurangzeb after 8 months?",
        options: [
            "The walls were broken by cannons",
            "The defenders ran out of food",
            "Someone from inside opened the gates",
            "A secret tunnel was discovered"
        ],
        correctAnswer: 2,
        explanation: "Despite the powerful siege, the fort's defenses held strong. It only fell when someone from inside betrayed the defenders and opened the gates for Aurangzeb's army. This proves how impenetrable the fort's design truly was!"
    },
    {
        question: "What made Golconda famous in the world of trade?",
        options: ["Spice trading", "Diamond trading and cutting", "Silk production", "Gold mining"],
        correctAnswer: 1,
        explanation: "Golconda was world-famous for diamond trading and cutting! The region had rich diamond mines, and skilled artisans worked in the fort's workshops cutting and polishing precious diamonds. Some of the world's most famous diamonds, including the Koh-i-Noor, came from this region!"
    },
    {
        question: "Approximately how many people lived inside Golconda Fort at its peak?",
        options: ["5,000", "10,000", "25,000", "50,000"],
        correctAnswer: 3,
        explanation: "Over 50,000 people lived inside Golconda Fort at its peak! This included the royal family, nobles, soldiers, servants, craftsmen, merchants, farmers, and their families. The fort was essentially a complete self-sufficient city."
    },
    {
        question: "What special acoustic feature does Golconda Fort have?",
        options: [
            "Echoes that create music",
            "A clap at the entrance can be heard at the highest point",
            "Rooms that amplify whispers",
            "Wind creates natural sounds"
        ],
        correctAnswer: 1,
        explanation: "The architects cleverly designed the fort so that a clap at the main entrance can be heard at the highest point of the palace! This served as an early warning system—guards at the entrance could alert those at the top about visitors or threats without any electronic communication."
    },
    {
        question: "What were the clay pipes in Golconda Fort used for?",
        options: [
            "Sending messages",
            "Transporting water up the hill",
            "Storing grain",
            "Heating rooms in winter"
        ],
        correctAnswer: 1,
        explanation: "Clay pipes were embedded in the fort walls and used to transport water from the bottom of the hill to the palace at the top. Water was lifted in stages through these pipes using the bullock-powered wheel system. Clay was perfect because it was abundant, didn't rust, and kept water cool!"
    },
    {
        question: "Which direction does the sun rise from?",
        options: ["North", "South", "East", "West"],
        correctAnswer: 2,
        explanation: "The sun rises in the East and sets in the West! This is a fundamental concept in map reading and navigation. On most maps, North is at the top, South at the bottom, East on the right, and West on the left."
    },
    {
        question: "What do archaeologists do at historical sites like Golconda Fort?",
        options: [
            "Build new structures",
            "Carefully dig and study artifacts to learn about the past",
            "Clean the buildings for tourists",
            "Sell old items"
        ],
        correctAnswer: 1,
        explanation: "Archaeologists are like time detectives! They carefully excavate (dig) at historical sites, layer by layer, documenting and studying artifacts like pottery, jewelry, weapons, and tools. Each discovery helps us understand how people lived hundreds or thousands of years ago."
    },
    {
        question: "What does UNESCO designate and protect?",
        options: [
            "Modern shopping malls",
            "World Heritage Sites of outstanding cultural value",
            "New technology inventions",
            "Sports stadiums"
        ],
        correctAnswer: 1,
        explanation: "UNESCO (United Nations Educational, Scientific and Cultural Organization) identifies and protects World Heritage Sites—places of outstanding universal value to humanity. Golconda Fort's historical, architectural, and cultural significance makes it worthy of this designation and special protection."
    },
    {
        question: "Why did ancient kings and rulers fight wars to capture forts?",
        options: [
            "Just for fun and glory",
            "To expand territory, control resources, and increase wealth",
            "To practice military skills",
            "Because they had nothing else to do"
        ],
        correctAnswer: 1,
        explanation: "Rulers fought wars mainly to expand their territory (more land = more farmers and crops = more wealth), control valuable resources (like diamond mines), charge taxes on trade routes, gain strategic military advantages, and increase their power and prestige. However, wars also brought suffering, which is why modern nations try to resolve disputes peacefully."
    },
    {
        question: "What is a bastion (burj)?",
        options: [
            "A type of weapon",
            "A projecting structure on fort walls for defense",
            "A storage room",
            "A water tank"
        ],
        correctAnswer: 1,
        explanation: "A bastion (called 'burj' in Urdu) is a large protruding structure built at angles along fort walls. It allows defenders to fire weapons at enemies from multiple directions and provides excellent visibility. Golconda's 87 bastions created 360-degree surveillance of the surrounding area!"
    },
    {
        question: "In the fort's water system, what role did the connected wheels and pulleys play?",
        options: [
            "They ground grain into flour",
            "They lifted water in stages from bottom to top",
            "They opened and closed gates",
            "They generated electricity"
        ],
        correctAnswer: 1,
        explanation: "The connected wheels and pulleys worked together to lift water in stages—from one level to the next—until it reached the palace at the top of the hill. This step-by-step lifting system was crucial because lifting water all at once from bottom to top would have required too much power. Brilliant engineering!"
    },
    {
        question: "What should visitors do to help preserve historical sites?",
        options: [
            "Write their names on old walls",
            "Take pieces of artifacts home as souvenirs",
            "Follow all rules, don't litter, and don't damage structures",
            "Touch and climb on everything"
        ],
        correctAnswer: 2,
        explanation: "Every visitor is a guardian of our shared heritage! To preserve historical sites: follow all posted rules, don't litter, never write or carve on ancient structures, don't touch or remove artifacts, and treat the site with respect. These monuments are irreplaceable—once damaged or destroyed, they're lost forever."
    },
    {
        question: "When was Golconda Fort first built?",
        options: ["800 CE", "1000 CE", "1200 CE", "1500 CE"],
        correctAnswer: 2,
        explanation: "Golconda Fort was first built in 1200 CE (over 800 years ago!) using mud and simpler materials. Later, the Qutubshahi Sultans transformed it into the magnificent granite fortress we see today, with strong walls, beautiful palaces, and advanced systems."
    },
    {
        question: "What can artifacts like pottery, jewelry, and weapons teach us?",
        options: [
            "Nothing useful",
            "Only what they were made of",
            "How people lived, what they ate, how they fought, and their artistic styles",
            "Just how old they are"
        ],
        correctAnswer: 2,
        explanation: "Artifacts are like pieces of a historical puzzle! A clay pot tells us about food storage and cooking methods. Jewelry reveals fashion, artistic preferences, and metalworking skills. Weapons show us warfare techniques. Coins display rulers' faces. Each object helps archaeologists reconstruct how people lived in the past!"
    },
    {
        question: "Why is preserving historical heritage important?",
        options: [
            "Only for making money from tourism",
            "It teaches us about ancestors, inspires us, gives cultural identity, and is irreplaceable",
            "Just to keep archaeologists employed",
            "There's no real importance"
        ],
        correctAnswer: 1,
        explanation: "Preserving historical heritage is crucial because: it teaches us about our ancestors' achievements, inspires us with their ingenuity and creativity, gives us a sense of cultural identity and pride, creates jobs and supports communities, and represents irreplaceable monuments to human achievement. Once destroyed, they're lost forever!"
    }
];

let currentQuestion = 0;
let score = 0;
let quizActive = false;
let answers = [];

function loadQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;

    container.innerHTML = `
        <div id="quiz-start-screen" style="text-align: center; padding: 2rem;">
            <h3 style="color: #d97706; margin-bottom: 1rem;">🏰 Golconda Fort Knowledge Quiz</h3>
            <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">Test your understanding of Golconda Fort's history, architecture, and ancient engineering!</p>
            <p style="margin-bottom: 1.5rem; color: #4a5568;">
                <strong>📝 ${wallsQuizQuestions.length} Questions</strong> covering all topics from the chapter
            </p>
            <button id="start-quiz-btn" style="padding: 1rem 2.5rem; background: #d97706; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1.1rem; font-weight: 600; box-shadow: 0 4px 12px rgba(217, 119, 6, 0.3);">
                Start Quiz 🚀
            </button>
        </div>
        <div id="quiz-question-screen" style="display: none;"></div>
        <div id="quiz-results-screen" style="display: none;"></div>
    `;

    document.getElementById('start-quiz-btn').addEventListener('click', startQuiz);
    console.log('📝 Walls Tell Stories Quiz loaded');
}

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    quizActive = true;
    answers = [];

    document.getElementById('quiz-start-screen').style.display = 'none';
    document.getElementById('quiz-question-screen').style.display = 'block';

    showQuestion();
}

function showQuestion() {
    if (currentQuestion >= wallsQuizQuestions.length) {
        showResults();
        return;
    }

    const question = wallsQuizQuestions[currentQuestion];
    const questionScreen = document.getElementById('quiz-question-screen');

    questionScreen.innerHTML = `
        <div style="margin-bottom: 1.5rem; padding: 1rem; background: #fef3c7; border-radius: 0.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <span style="color: #92400e; font-weight: 600;">Question ${currentQuestion + 1} of ${wallsQuizQuestions.length}</span>
                <span style="color: #d97706; font-weight: 600;">Score: ${score}/${currentQuestion}</span>
            </div>
            <div style="background: #e7e5e4; height: 8px; border-radius: 4px; overflow: hidden;">
                <div style="background: #d97706; height: 100%; width: ${((currentQuestion + 1) / wallsQuizQuestions.length) * 100}%; transition: width 0.3s;"></div>
            </div>
        </div>

        <div style="background: white; padding: 2rem; border-radius: 1rem; margin-bottom: 1.5rem; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);">
            <h4 style="color: #1f2937; font-size: 1.2rem; margin-bottom: 1.5rem; line-height: 1.6;">${question.question}</h4>
            <div id="quiz-options" style="display: grid; gap: 0.75rem;">
                ${question.options.map((option, index) => `
                    <button
                        class="quiz-option"
                        data-index="${index}"
                        style="padding: 1rem; text-align: left; background: #f9fafb; border: 2px solid #e5e7eb; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; transition: all 0.2s;"
                    >
                        <span style="display: inline-block; width: 28px; height: 28px; background: #d97706; color: white; border-radius: 50%; text-align: center; line-height: 28px; margin-right: 0.75rem; font-weight: 600;">
                            ${String.fromCharCode(65 + index)}
                        </span>
                        ${option}
                    </button>
                `).join('')}
            </div>
        </div>

        <div id="quiz-feedback" style="display: none; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;"></div>

        <button id="next-question-btn" style="display: none; padding: 0.75rem 2rem; background: #d97706; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600;">
            Next Question →
        </button>
    `;

    // Add hover effects and click handlers
    document.querySelectorAll('.quiz-option').forEach(button => {
        button.addEventListener('mouseover', () => {
            if (!button.disabled) {
                button.style.background = '#f3f4f6';
                button.style.borderColor = '#d97706';
            }
        });
        button.addEventListener('mouseout', () => {
            if (!button.disabled) {
                button.style.background = '#f9fafb';
                button.style.borderColor = '#e5e7eb';
            }
        });
        button.addEventListener('click', () => handleAnswer(parseInt(button.dataset.index)));
    });

    document.getElementById('next-question-btn').addEventListener('click', () => {
        currentQuestion++;
        showQuestion();
    });
}

function handleAnswer(selectedIndex) {
    const question = wallsQuizQuestions[currentQuestion];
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

    // Disable all option buttons
    document.querySelectorAll('.quiz-option').forEach(button => {
        button.disabled = true;
        button.style.cursor = 'not-allowed';

        const index = parseInt(button.dataset.index);
        if (index === question.correctAnswer) {
            // Correct answer
            button.style.background = '#dcfce7';
            button.style.borderColor = '#15803d';
            button.style.color = '#15803d';
            button.querySelector('span').style.background = '#15803d';
        } else if (index === selectedIndex) {
            // Wrong answer selected
            button.style.background = '#fee2e2';
            button.style.borderColor = '#991b1b';
            button.style.color = '#991b1b';
            button.querySelector('span').style.background = '#991b1b';
        } else {
            button.style.opacity = '0.5';
        }
    });

    // Show feedback
    const feedbackDiv = document.getElementById('quiz-feedback');
    feedbackDiv.style.display = 'block';
    feedbackDiv.style.background = isCorrect ? '#dcfce7' : '#fee2e2';
    feedbackDiv.style.borderLeft = `4px solid ${isCorrect ? '#15803d' : '#991b1b'}`;
    feedbackDiv.innerHTML = `
        <div style="color: ${isCorrect ? '#15803d' : '#991b1b'}; font-weight: 600; margin-bottom: 0.5rem;">
            ${isCorrect ? '✅ Correct!' : '❌ Not quite right'}
        </div>
        <div style="color: #1f2937; line-height: 1.6;">
            ${question.explanation}
        </div>
    `;

    // Show next button
    document.getElementById('next-question-btn').style.display = 'inline-block';
}

function showResults() {
    document.getElementById('quiz-question-screen').style.display = 'none';
    const resultsScreen = document.getElementById('quiz-results-screen');
    resultsScreen.style.display = 'block';

    const percentage = (score / wallsQuizQuestions.length * 100).toFixed(0);
    let resultMessage = '';
    let resultColor = '';

    if (percentage >= 90) {
        resultMessage = '🌟 Outstanding! You have excellent knowledge of Golconda Fort!';
        resultColor = '#15803d';
    } else if (percentage >= 70) {
        resultMessage = '🎯 Great job! You have a strong understanding of the chapter!';
        resultColor = '#16a34a';
    } else if (percentage >= 50) {
        resultMessage = '👍 Good effort! Review the chapter to strengthen your knowledge.';
        resultColor = '#d97706';
    } else {
        resultMessage = '📚 Keep learning! Review the chapter and try again.';
        resultColor = '#dc2626';
    }

    resultsScreen.innerHTML = `
        <div style="text-align: center; padding: 2rem; background: white; border-radius: 1rem; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); margin-bottom: 1.5rem;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">
                ${percentage >= 90 ? '🏆' : percentage >= 70 ? '🎉' : percentage >= 50 ? '👏' : '📖'}
            </div>
            <h3 style="color: ${resultColor}; font-size: 1.8rem; margin-bottom: 0.5rem;">Quiz Complete!</h3>
            <p style="font-size: 1.3rem; color: #1f2937; margin-bottom: 1rem;">${resultMessage}</p>
            <div style="font-size: 3rem; font-weight: 700; color: #d97706; margin-bottom: 0.5rem;">
                ${score} / ${wallsQuizQuestions.length}
            </div>
            <div style="font-size: 1.2rem; color: #4a5568;">
                ${percentage}% Correct
            </div>
        </div>

        <div style="background: white; padding: 1.5rem; border-radius: 1rem; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); margin-bottom: 1.5rem;">
            <h4 style="color: #1f2937; margin-bottom: 1rem;">📊 Review Your Answers</h4>
            <div id="answers-review" style="max-height: 400px; overflow-y: auto;">
                ${answers.map((answer, index) => `
                    <div style="padding: 1rem; margin-bottom: 0.75rem; background: ${answer.isCorrect ? '#f0fdf4' : '#fef2f2'}; border-left: 4px solid ${answer.isCorrect ? '#15803d' : '#991b1b'}; border-radius: 0.5rem;">
                        <div style="font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">
                            ${index + 1}. ${answer.question}
                        </div>
                        <div style="color: ${answer.isCorrect ? '#15803d' : '#991b1b'}; margin-bottom: 0.25rem;">
                            ${answer.isCorrect ? '✅' : '❌'} Your answer: ${answer.selected}
                        </div>
                        ${!answer.isCorrect ? `<div style="color: #15803d;">✓ Correct answer: ${answer.correct}</div>` : ''}
                    </div>
                `).join('')}
            </div>
        </div>

        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <button id="retake-quiz-btn" style="padding: 0.75rem 2rem; background: #d97706; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600;">
                🔄 Retake Quiz
            </button>
            <button id="back-to-learn-btn" style="padding: 0.75rem 2rem; background: #64748b; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600;">
                📚 Back to Learn
            </button>
        </div>
    `;

    document.getElementById('retake-quiz-btn').addEventListener('click', () => {
        resultsScreen.style.display = 'none';
        document.getElementById('quiz-start-screen').style.display = 'block';
    });

    document.getElementById('back-to-learn-btn').addEventListener('click', () => {
        switchTab('learn');
    });
}

// Make function globally available
window.loadQuiz = loadQuiz;

console.log('📝 Walls Tell Stories Quiz script loaded');
