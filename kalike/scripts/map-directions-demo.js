/**
 * Map Direction Finder Interactive Demo
 * Practice reading maps and finding directions using cardinal directions
 */

function initMapDirections() {
    const container = document.getElementById('map-directions-container');
    if (!container) return;

    container.innerHTML = `
        <h3>🗺️ Fort Map Navigation</h3>
        <p>Practice finding directions using the fort map! Answer questions about locations and directions.</p>
        <canvas id="map-canvas" width="700" height="600"></canvas>
        <div id="question-area" style="margin-top: 1rem; padding: 1rem; background: #e0f2fe; border-radius: 0.5rem;">
            <div id="current-question" style="font-size: 1.1rem; font-weight: 600; color: #1e40af; margin-bottom: 1rem;">
                Click 'Start Practice' to begin!
            </div>
            <div id="answer-buttons" style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                <!-- Answer buttons will be inserted here -->
            </div>
        </div>
        <div style="margin-top: 1rem; display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
            <button id="start-practice" style="padding: 0.75rem 2rem; background: #1e40af; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; font-weight: 600;">Start Practice</button>
            <div style="padding: 0.75rem 1rem; background: #dcfce7; border-radius: 0.5rem;">
                <strong>Correct Answers:</strong> <span id="correct-count" style="color: #15803d; font-size: 1.2rem;">0</span>
            </div>
            <div style="padding: 0.75rem 1rem; background: #fef3c7; border-radius: 0.5rem;">
                <strong>Total Questions:</strong> <span id="total-count" style="color: #92400e; font-size: 1.2rem;">0</span>
            </div>
        </div>
        <div style="margin-top: 1rem; padding: 1rem; background: #fef3c7; border-radius: 0.5rem;">
            <strong>📍 Remember:</strong> North is at the top, South at the bottom, East on the right, and West on the left. The sun rises in the East and sets in the West!
        </div>
    `;

    const canvas = document.getElementById('map-canvas');
    const ctx = canvas.getContext('2d');

    // Fort locations on map
    const locations = {
        'main-gate': { x: 150, y: 450, name: 'Main Gate', color: '#92400e' },
        'palace': { x: 350, y: 150, name: "Sultan's Palace", color: '#fbbf24' },
        'gardens': { x: 500, y: 250, name: 'Gardens', color: '#84cc16' },
        'museum': { x: 200, y: 250, name: 'Museum', color: '#f97316' },
        'water-tank': { x: 550, y: 400, name: 'Water Tank', color: '#0ea5e9' },
        'workshop': { x: 300, y: 400, name: 'Workshop', color: '#f59e0b' }
    };

    // Questions
    const questions = [
        {
            question: "Which direction is the Main Gate from the Sultan's Palace?",
            answer: "South",
            options: ["North", "South", "East", "West"],
            highlight: ['main-gate', 'palace']
        },
        {
            question: "If you're at the Museum, which direction are the Gardens?",
            answer: "East",
            options: ["North", "South", "East", "West"],
            highlight: ['museum', 'gardens']
        },
        {
            question: "Which direction is the Sultan's Palace from the Workshop?",
            answer: "North",
            options: ["North", "South", "East", "West"],
            highlight: ['workshop', 'palace']
        },
        {
            question: "From the Water Tank, in which direction is the Main Gate?",
            answer: "West",
            options: ["North", "South", "East", "West"],
            highlight: ['water-tank', 'main-gate']
        },
        {
            question: "If you walk from the Museum toward the East, which location will you reach first?",
            answer: "Sultan's Palace",
            options: ["Sultan's Palace", "Gardens", "Workshop", "Main Gate"],
            highlight: ['museum', 'palace', 'gardens']
        },
        {
            question: "Which location is directly North of the Workshop?",
            answer: "Sultan's Palace",
            options: ["Sultan's Palace", "Gardens", "Museum", "Main Gate"],
            highlight: ['workshop', 'palace']
        },
        {
            question: "From the Gardens, which direction would you walk to reach the Museum?",
            answer: "West",
            options: ["North", "South", "East", "West"],
            highlight: ['gardens', 'museum']
        },
        {
            question: "Which location is in the Northeast part of the fort?",
            answer: "Gardens",
            options: ["Gardens", "Main Gate", "Workshop", "Museum"],
            highlight: ['gardens']
        },
        {
            question: "If the sun rises in the East, which locations are on the Eastern side of the fort?",
            answer: "Gardens and Water Tank",
            options: ["Gardens and Water Tank", "Museum and Main Gate", "Palace and Workshop", "Museum and Palace"],
            highlight: ['gardens', 'water-tank']
        },
        {
            question: "Starting from the Main Gate and walking North, what is the first location you'd reach?",
            answer: "Workshop",
            options: ["Workshop", "Palace", "Museum", "Gardens"],
            highlight: ['main-gate', 'workshop']
        }
    ];

    let currentQuestionIndex = 0;
    let correctAnswers = 0;
    let totalAnswered = 0;
    let practiceStarted = false;
    let highlightedLocations = [];

    function drawMap() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Background
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw fort outline
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 6;
        ctx.strokeRect(50, 50, 600, 500);

        // Draw compass rose
        drawCompassRose();

        // Draw locations
        Object.entries(locations).forEach(([key, loc]) => {
            const isHighlighted = highlightedLocations.includes(key);

            // Draw location marker
            ctx.fillStyle = isHighlighted ? loc.color : '#d1d5db';
            ctx.beginPath();
            ctx.arc(loc.x, loc.y, isHighlighted ? 25 : 20, 0, Math.PI * 2);
            ctx.fill();

            // Draw border
            ctx.strokeStyle = isHighlighted ? '#1f2937' : '#9ca3af';
            ctx.lineWidth = isHighlighted ? 3 : 2;
            ctx.stroke();

            // Draw label
            ctx.fillStyle = '#1f2937';
            ctx.font = isHighlighted ? 'bold 13px Arial' : '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(loc.name, loc.x, loc.y - 30);

            // Draw icon/emoji
            ctx.font = '20px Arial';
            ctx.fillText(getLocationIcon(key), loc.x, loc.y + 7);
        });

        // Draw title
        ctx.fillStyle = '#78350f';
        ctx.font = 'bold 18px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('🗺️ Golconda Fort Map', canvas.width / 2, 30);
    }

    function drawCompassRose() {
        const cx = canvas.width - 70;
        const cy = 70;
        const size = 40;

        // Compass circle
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(cx, cy, size, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw cardinal directions
        ctx.fillStyle = '#dc2626';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('N', cx, cy - size + 15);

        ctx.fillStyle = '#1f2937';
        ctx.fillText('S', cx, cy + size + 5);
        ctx.fillText('E', cx + size - 5, cy + 5);
        ctx.fillText('W', cx - size + 5, cy + 5);

        // Draw cross lines
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - size + 10);
        ctx.lineTo(cx, cy + size - 10);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx - size + 10, cy);
        ctx.lineTo(cx + size - 10, cy);
        ctx.stroke();

        // Center dot
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    function getLocationIcon(key) {
        const icons = {
            'main-gate': '🚪',
            'palace': '👑',
            'gardens': '🌳',
            'museum': '🏺',
            'water-tank': '💧',
            'workshop': '🔨'
        };
        return icons[key] || '📍';
    }

    function startPractice() {
        practiceStarted = true;
        currentQuestionIndex = 0;
        correctAnswers = 0;
        totalAnswered = 0;
        updateScore();
        document.getElementById('start-practice').textContent = 'Next Question';
        loadQuestion();
    }

    function loadQuestion() {
        if (currentQuestionIndex >= questions.length) {
            showResults();
            return;
        }

        const question = questions[currentQuestionIndex];

        // Update question display
        document.getElementById('current-question').textContent = question.question;

        // Highlight relevant locations on map
        highlightedLocations = question.highlight;
        drawMap();

        // Create answer buttons
        const answerArea = document.getElementById('answer-buttons');
        answerArea.innerHTML = '';

        question.options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option;
            button.style.cssText = 'padding: 0.75rem 1.5rem; background: white; border: 2px solid #cbd5e1; border-radius: 0.5rem; cursor: pointer; font-size: 1rem; transition: all 0.2s;';
            button.onmouseover = () => {
                button.style.background = '#f1f5f9';
                button.style.borderColor = '#1e40af';
            };
            button.onmouseout = () => {
                button.style.background = 'white';
                button.style.borderColor = '#cbd5e1';
            };
            button.onclick = () => checkAnswer(option, question.answer, button);
            answerArea.appendChild(button);
        });
    }

    function checkAnswer(selected, correct, button) {
        totalAnswered++;

        // Disable all buttons
        const allButtons = document.querySelectorAll('#answer-buttons button');
        allButtons.forEach(btn => btn.disabled = true);

        if (selected === correct) {
            correctAnswers++;
            button.style.background = '#dcfce7';
            button.style.borderColor = '#15803d';
            button.style.color = '#15803d';
            button.textContent = selected + ' ✓';
            showFeedback('Correct! 🎉', '#15803d');
        } else {
            button.style.background = '#fee2e2';
            button.style.borderColor = '#991b1b';
            button.style.color = '#991b1b';
            button.textContent = selected + ' ✗';

            // Highlight correct answer
            allButtons.forEach(btn => {
                if (btn.textContent === correct) {
                    btn.style.background = '#dcfce7';
                    btn.style.borderColor = '#15803d';
                    btn.style.color = '#15803d';
                    btn.textContent = correct + ' ✓';
                }
            });

            showFeedback(`Not quite. The correct answer is: ${correct}`, '#991b1b');
        }

        updateScore();

        // Move to next question after delay
        setTimeout(() => {
            currentQuestionIndex++;
            loadQuestion();
        }, 2500);
    }

    function showFeedback(message, color) {
        const feedbackDiv = document.createElement('div');
        feedbackDiv.style.cssText = `margin-top: 1rem; padding: 0.75rem; background: ${color === '#15803d' ? '#dcfce7' : '#fee2e2'}; border-radius: 0.5rem; color: ${color}; font-weight: 600; animation: fadeIn 0.3s;`;
        feedbackDiv.textContent = message;

        const questionArea = document.getElementById('question-area');
        const existing = questionArea.querySelector('div[style*="margin-top: 1rem"]');
        if (existing && existing !== feedbackDiv) {
            existing.remove();
        }

        questionArea.appendChild(feedbackDiv);
    }

    function showResults() {
        const percentage = (correctAnswers / questions.length * 100).toFixed(0);
        let message = '';

        if (percentage >= 90) {
            message = `🌟 Outstanding! You got ${correctAnswers} out of ${questions.length} correct (${percentage}%)! You're a master at reading maps and understanding directions!`;
        } else if (percentage >= 70) {
            message = `🎯 Great job! You got ${correctAnswers} out of ${questions.length} correct (${percentage}%)! You have a good understanding of cardinal directions!`;
        } else if (percentage >= 50) {
            message = `👍 Good effort! You got ${correctAnswers} out of ${questions.length} correct (${percentage}%). Keep practicing to improve your map reading skills!`;
        } else {
            message = `📚 You got ${correctAnswers} out of ${questions.length} correct (${percentage}%). Remember: North is up, South is down, East is right, West is left. Try again to improve!`;
        }

        document.getElementById('current-question').textContent = message;
        document.getElementById('answer-buttons').innerHTML = '';
        document.getElementById('start-practice').textContent = 'Start New Practice';

        highlightedLocations = [];
        drawMap();

        practiceStarted = false;
        currentQuestionIndex = 0;
    }

    function updateScore() {
        document.getElementById('correct-count').textContent = correctAnswers;
        document.getElementById('total-count').textContent = totalAnswered;
    }

    // Event listeners
    document.getElementById('start-practice').addEventListener('click', () => {
        if (!practiceStarted) {
            startPractice();
        }
    });

    // Initial draw
    drawMap();

    console.log('🗺️ Map Directions initialized');
}

// Make function globally available
window.initMapDirections = initMapDirections;

console.log('📜 Map Directions demo script loaded');
