/**
 * Quiz for "Sunita in Space" Chapter
 * Test knowledge about space, gravity, Earth, moon, and astronauts
 */

const spaceQuizQuestions = [
    {
        question: "Why don't we fall off Earth even though it's round like a ball?",
        options: [
            "We are actually inside the Earth",
            "Earth's gravity pulls everything toward its center",
            "We are glued to the ground",
            "Earth is actually flat"
        ],
        correctAnswer: 1,
        explanation: "Earth's gravity pulls everything toward its center. This invisible force keeps us, water, air - everything - from floating away, no matter where we are on Earth's surface!"
    },
    {
        question: "How far did Sunita Williams go above Earth in her spaceship?",
        options: ["36 kilometers", "360 kilometers", "3,600 kilometers", "36,000 kilometers"],
        correctAnswer: 1,
        explanation: "Sunita Williams went 360 kilometers above Earth. This might sound very far, but Earth is so big that from this height, astronauts can still see large parts of our planet!"
    },
    {
        question: "Why did Sunita's hair stand up in space?",
        options: [
            "She used special hair gel",
            "There was no gravity to pull it down",
            "The spaceship had strong fans",
            "She was upside down"
        ],
        correctAnswer: 1,
        explanation: "In space, there's very little gravity, so there's no force pulling Sunita's hair down. Without gravity, her hair floated in all directions and stood up! On Earth, gravity pulls our hair toward the ground."
    },
    {
        question: "What happened to water in the spaceship?",
        options: [
            "It stayed in cups normally",
            "It turned into ice immediately",
            "It floated around as blobs",
            "It disappeared"
        ],
        correctAnswer: 2,
        explanation: "Water floated around as blobs in space! Without strong gravity, water molecules stick together due to surface tension, forming ball-shaped blobs. Astronauts had to catch these blobs to wash their hands."
    },
    {
        question: "How did astronauts eat food in space?",
        options: [
            "Exactly like on Earth",
            "They didn't eat anything",
            "They floated and caught floating food packets",
            "Food was sent down tubes"
        ],
        correctAnswer: 2,
        explanation: "Astronauts floated into the dining area and caught their floating food packets! Everything floats in space, including food, so eating is very different and quite fun - though you have to be careful not to let food float away!"
    },
    {
        question: "Why don't people in Argentina fall off Earth even though they're on the 'bottom'?",
        options: [
            "They wear special magnetic shoes",
            "Earth's gravity pulls them toward Earth's center, not 'down'",
            "They are lighter than people in India",
            "They actually do fall off sometimes"
        ],
        correctAnswer: 1,
        explanation: "Earth's gravity pulls everything toward Earth's center. People in Argentina are pulled toward the center, just like people in India. There's actually no 'up' or 'down' on Earth - it's all relative to where you stand!"
    },
    {
        question: "What did Sunita see when she looked at Earth from space?",
        options: [
            "Clear lines showing different countries",
            "Only land and sea, no country borders",
            "Tall walls between countries",
            "Cities and roads very clearly"
        ],
        correctAnswer: 1,
        explanation: "From space, Sunita could only see land, sea, and clouds. She couldn't see country borders! Those lines exist only on our maps and in our minds. Sunita asks: 'Where are the lines, really?'"
    },
    {
        question: "Why do children always slide DOWN a slide, never up?",
        options: [
            "Slides are always built facing down",
            "Earth's gravity pulls them downward",
            "They push themselves down",
            "The slide is slippery"
        ],
        correctAnswer: 1,
        explanation: "Earth's gravity pulls everything downward (toward Earth's center). That's why children slide down, not up! If this slide were in space, children wouldn't slide at all - they would just float!"
    },
    {
        question: "How long does it take for the moon to complete all its phases (from new moon to new moon)?",
        options: ["About 7 days", "About 15 days", "About 30 days", "About 60 days"],
        correctAnswer: 2,
        explanation: "The moon completes all its phases in about 30 days (actually 29.5 days). It changes from new moon to crescent, to half, to full, and back to new moon. Many cultures have festivals based on these moon phases!"
    },
    {
        question: "Does the moon rise at the same time every day?",
        options: [
            "Yes, exactly the same time",
            "No, it rises about 50 minutes later each day",
            "Yes, but only in summer",
            "The moon only rises at night"
        ],
        correctAnswer: 1,
        explanation: "No! The moon rises about 50 minutes later each day. This is because while Earth rotates, the moon is also moving in its orbit around Earth. Sometimes the moon even rises during the afternoon!"
    },
    {
        question: "Why can't we see stars during the daytime?",
        options: [
            "Stars disappear during the day",
            "Stars only exist at night",
            "The sun's bright light makes them invisible",
            "Stars move to the other side of Earth"
        ],
        correctAnswer: 2,
        explanation: "Stars are always in the sky, even during the day! We just can't see them because the sun's light is so bright that it drowns out the fainter light from distant stars. At night, when the sun is on the other side of Earth, we can see stars clearly."
    },
    {
        question: "What is a 'shooting star'?",
        options: [
            "A star that moves across the sky",
            "A meteorite burning up in Earth's atmosphere",
            "A flying plane with lights",
            "A satellite falling down"
        ],
        correctAnswer: 1,
        explanation: "A 'shooting star' isn't really a star! It's actually a meteorite - a small piece of rock or dust from space that enters Earth's atmosphere. Friction makes it heat up and glow brightly, creating a streak across the sky."
    },
    {
        question: "What did Sunita Williams want to become in the future?",
        options: [
            "President of a country",
            "A school teacher",
            "An airplane pilot",
            "A scientist"
        ],
        correctAnswer: 1,
        explanation: "Sunita said she wants to become a school teacher! She wants to help children understand how science and math are closely linked to our lives. Her message to children: 'Do your best, and things will work out!'"
    },
    {
        question: "Why did Sunita Williams come to India?",
        options: [
            "For a vacation",
            "To fulfill her friend Kalpana Chawla's dream of meeting children",
            "To visit her family",
            "To give a science lecture"
        ],
        correctAnswer: 1,
        explanation: "Sunita came to India to fulfill her friend Kalpana Chawla's dream. Kalpana, an Indian-American astronaut, wanted to meet children in India but tragically died in the Space Shuttle Columbia disaster. Sunita honored her friend's wish."
    },
    {
        question: "What does the moon's light actually come from?",
        options: [
            "The moon makes its own light",
            "Stars shine light on the moon",
            "The moon reflects the sun's light",
            "The moon glows in the dark"
        ],
        correctAnswer: 2,
        explanation: "The moon doesn't make its own light - it reflects sunlight! The sun shines on the moon, and we see the reflected light. That's why the moon appears to change shape - we see different amounts of its sunlit side as it orbits Earth."
    },
    {
        question: "What important lesson did Sunita share about country borders?",
        options: [
            "Borders are very important to keep",
            "Borders exist only on maps and in our minds, not in reality",
            "Every country should have tall walls",
            "Borders can be seen clearly from space"
        ],
        correctAnswer: 1,
        explanation: "Sunita taught us that borders exist only on maps and in our minds! From space, you can't see lines dividing countries. Divisions into countries are human-made. We all share one beautiful planet Earth without any real divisions."
    },
    {
        question: "What happens to water on Earth compared to space?",
        options: [
            "Water behaves the same in both places",
            "On Earth it stays in containers, in space it floats as blobs",
            "In space it freezes immediately",
            "On Earth it floats, in space it doesn't"
        ],
        correctAnswer: 1,
        explanation: "On Earth, gravity pulls water down, so it stays in cups, buckets, and glasses. In space, without strong gravity, water doesn't stay in containers - it floats around as blobs! This makes drinking and washing very tricky for astronauts."
    },
    {
        question: "Who was the first human to walk on the moon?",
        options: [
            "Sunita Williams",
            "Kalpana Chawla",
            "Neil Armstrong",
            "Rakesh Sharma"
        ],
        correctAnswer: 2,
        explanation: "Neil Armstrong was the first human to walk on the moon in 1969! When young Sunita saw pictures of this historic event, she was fascinated and inspired. His famous words were: 'That's one small step for man, one giant leap for mankind.'"
    },
    {
        question: "In the coin and paper experiment, what happens when you place paper ON the coin and drop them?",
        options: [
            "The coin falls faster",
            "The paper falls faster",
            "They fall at the same speed together",
            "They both float"
        ],
        correctAnswer: 2,
        explanation: "When the tiny paper is placed ON the coin, they fall together at the same speed! This seems magical because normally air slows down paper. But when paper sits on the coin, the coin 'protects' it from air resistance."
    },
    {
        question: "What is the main message of Sunita's life story?",
        options: [
            "Everyone must become an astronaut",
            "Only study science and math",
            "If you do your best, things will work out even if life doesn't go as planned",
            "Never change your goals"
        ],
        correctAnswer: 2,
        explanation: "Sunita's message is: 'If you want something but get something else, do not give up. Do your best, and things will work out!' She wanted to be a diver but became a helicopter pilot, then eventually achieved her dream of going to space by working hard!"
    }
];

let currentQuestion = 0;
let score = 0;
let quizActive = false;
let answers = [];

function loadSpaceQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;

    container.innerHTML = `
        <div id="quiz-start-screen" style="text-align: center; padding: 2rem;">
            <h3 style="color: #1e3a8a; margin-bottom: 1rem;">🚀 Space and Gravity Knowledge Quiz</h3>
            <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">Test your understanding of space, gravity, Earth, moon, and astronauts!</p>
            <p style="margin-bottom: 1.5rem; color: #4a5568;">
                <strong>📝 ${spaceQuizQuestions.length} Questions</strong> covering all topics from the chapter
            </p>
            <button id="start-quiz-btn" style="padding: 1rem 2.5rem; background: #1e3a8a; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1.1rem; font-weight: 600; box-shadow: 0 4px 12px rgba(30, 58, 138, 0.3);">
                Start Quiz 🌟
            </button>
        </div>
        <div id="quiz-question-screen" style="display: none;"></div>
        <div id="quiz-results-screen" style="display: none;"></div>
    `;

    document.getElementById('start-quiz-btn').addEventListener('click', startQuiz);
    console.log('📝 Space Quiz loaded');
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
    if (currentQuestion >= spaceQuizQuestions.length) {
        showResults();
        return;
    }

    const question = spaceQuizQuestions[currentQuestion];
    const questionScreen = document.getElementById('quiz-question-screen');

    questionScreen.innerHTML = `
        <div style="margin-bottom: 1.5rem; padding: 1rem; background: #dbeafe; border-radius: 0.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <span style="color: #1e3a8a; font-weight: 600;">Question ${currentQuestion + 1} of ${spaceQuizQuestions.length}</span>
                <span style="color: #1e40af; font-weight: 600;">Score: ${score}/${currentQuestion}</span>
            </div>
            <div style="background: #cbd5e1; height: 8px; border-radius: 4px; overflow: hidden;">
                <div style="background: #1e3a8a; height: 100%; width: ${((currentQuestion + 1) / spaceQuizQuestions.length) * 100}%; transition: width 0.3s;"></div>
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
                        <span style="display: inline-block; width: 28px; height: 28px; background: #1e3a8a; color: white; border-radius: 50%; text-align: center; line-height: 28px; margin-right: 0.75rem; font-weight: 600;">
                            ${String.fromCharCode(65 + index)}
                        </span>
                        ${option}
                    </button>
                `).join('')}
            </div>
        </div>

        <div id="quiz-feedback" style="display: none; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;"></div>

        <button id="next-question-btn" style="display: none; padding: 0.75rem 2rem; background: #1e3a8a; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600;">
            Next Question →
        </button>
    `;

    // Add hover effects and click handlers
    document.querySelectorAll('.quiz-option').forEach(button => {
        button.addEventListener('mouseover', () => {
            if (!button.disabled) {
                button.style.background = '#f3f4f6';
                button.style.borderColor = '#1e3a8a';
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
    const question = spaceQuizQuestions[currentQuestion];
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

    const percentage = (score / spaceQuizQuestions.length * 100).toFixed(0);
    let resultMessage = '';
    let resultColor = '';

    if (percentage >= 90) {
        resultMessage = '🌟 Outstanding! You have excellent knowledge about space and gravity!';
        resultColor = '#15803d';
    } else if (percentage >= 70) {
        resultMessage = '🚀 Great job! You have a strong understanding of the chapter!';
        resultColor = '#16a34a';
    } else if (percentage >= 50) {
        resultMessage = '👍 Good effort! Review the chapter to strengthen your knowledge.';
        resultColor = '#1e3a8a';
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
            <div style="font-size: 3rem; font-weight: 700; color: #1e3a8a; margin-bottom: 0.5rem;">
                ${score} / ${spaceQuizQuestions.length}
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
            <button id="retake-quiz-btn" style="padding: 0.75rem 2rem; background: #1e3a8a; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600;">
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
window.loadSpaceQuiz = loadSpaceQuiz;

console.log('📝 Space Quiz script loaded');
