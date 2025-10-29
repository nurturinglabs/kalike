/**
 * Disaster Response Demo
 * Learn about helping others during disasters
 */

(function() {
    const container = document.getElementById('disaster-response');
    if (!container) return;

    container.innerHTML = `
        <div class="response-interface">
            <div class="response-header">
                <h4>🚑 Disaster Response Simulation</h4>
                <p>Make decisions to help people after an earthquake</p>
            </div>

            <div class="scenario-display">
                <div id="scenario-image" class="scenario-image"></div>
                <div id="scenario-text" class="scenario-text"></div>
            </div>

            <div class="choices-panel" id="choices-panel"></div>

            <div class="progress-tracker">
                <h5>📊 Response Progress</h5>
                <div class="stat-bars">
                    <div class="stat-item">
                        <label>People Helped:</label>
                        <div class="bar-container">
                            <div id="helped-bar" class="stat-bar" style="width: 0%"></div>
                        </div>
                        <span id="helped-count">0</span>
                    </div>
                    <div class="stat-item">
                        <label>Resources Used:</label>
                        <div class="bar-container">
                            <div id="resources-bar" class="stat-bar resources" style="width: 100%"></div>
                        </div>
                        <span id="resources-count">100%</span>
                    </div>
                    <div class="stat-item">
                        <label>Time Remaining:</label>
                        <div class="bar-container">
                            <div id="time-bar" class="stat-bar time" style="width: 100%"></div>
                        </div>
                        <span id="time-count">100%</span>
                    </div>
                </div>
            </div>

            <div class="control-panel">
                <button onclick="startResponse()" id="response-start-btn" class="response-btn primary">🚀 Start Response</button>
                <button onclick="resetResponse()" class="response-btn">🔄 Reset</button>
            </div>

            <div id="result-panel" class="result-panel"></div>
        </div>

        <style>
            .response-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .response-header {
                background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                text-align: center;
            }

            .response-header h4 {
                color: #dc2626;
                margin-bottom: 0.5rem;
            }

            .scenario-display {
                background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
                min-height: 200px;
            }

            .scenario-image {
                font-size: 4rem;
                text-align: center;
                margin-bottom: 1rem;
            }

            .scenario-text {
                font-size: 1.1rem;
                line-height: 1.6;
                color: #1f2937;
                text-align: center;
            }

            .choices-panel {
                display: grid;
                gap: 1rem;
                margin-bottom: 1.5rem;
            }

            .choice-btn {
                padding: 1.25rem;
                background: white;
                border: 3px solid #3b82f6;
                border-radius: 8px;
                cursor: pointer;
                font-size: 1rem;
                text-align: left;
                transition: all 0.3s ease;
            }

            .choice-btn:hover {
                background: #dbeafe;
                transform: translateX(5px);
            }

            .choice-btn:disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }

            .choice-btn.correct {
                border-color: #16a34a;
                background: #dcfce7;
            }

            .choice-btn.incorrect {
                border-color: #dc2626;
                background: #fee2e2;
            }

            .progress-tracker {
                background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }

            .progress-tracker h5 {
                color: #d97706;
                margin-bottom: 1rem;
            }

            .stat-item {
                margin-bottom: 1rem;
            }

            .stat-item label {
                display: block;
                font-weight: 600;
                color: #78350f;
                margin-bottom: 0.25rem;
            }

            .bar-container {
                background: white;
                height: 25px;
                border-radius: 12px;
                overflow: hidden;
                margin-bottom: 0.25rem;
            }

            .stat-bar {
                height: 100%;
                background: #3b82f6;
                transition: width 0.5s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: 600;
            }

            .stat-bar.resources {
                background: #f59e0b;
            }

            .stat-bar.time {
                background: #8b5cf6;
            }

            .stat-item span {
                font-weight: 600;
                color: #78350f;
            }

            .control-panel {
                text-align: center;
                margin-bottom: 1.5rem;
            }

            .response-btn {
                padding: 0.75rem 2rem;
                border: 2px solid #dc2626;
                border-radius: 8px;
                font-weight: 600;
                font-size: 1rem;
                cursor: pointer;
                margin: 0.5rem;
                transition: all 0.3s ease;
                background: white;
                color: #dc2626;
            }

            .response-btn.primary {
                background: #dc2626;
                color: white;
            }

            .response-btn:hover {
                transform: scale(1.05);
            }

            .response-btn:disabled {
                background: #9ca3af;
                color: white;
                border-color: #9ca3af;
                cursor: not-allowed;
            }

            .result-panel {
                background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
                padding: 1.5rem;
                border-radius: 8px;
                text-align: center;
                min-height: 60px;
            }

            .result-panel h5 {
                color: #16a34a;
                margin-bottom: 0.5rem;
            }

            .result-panel.poor {
                background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
            }

            .result-panel.poor h5 {
                color: #dc2626;
            }
        </style>
    `;

    const scenarios = [
        {
            situation: '🏚️',
            text: 'The earthquake just stopped. You see a collapsed building with people trapped inside. What should you do first?',
            choices: [
                { text: 'Rush in and try to lift heavy debris alone', correct: false, feedback: '❌ Dangerous! You could get hurt or cause more collapse. Always get help first.', impact: { helped: 0, resources: -20, time: -15 } },
                { text: 'Call for emergency rescue teams immediately', correct: true, feedback: '✅ Correct! Professional rescue teams have equipment and training to safely extract trapped people.', impact: { helped: 25, resources: -10, time: -10 } },
                { text: 'Wait and see if someone else will help', correct: false, feedback: '❌ Every minute counts in rescue operations. Quick action saves lives!', impact: { helped: 0, resources: 0, time: -25 } },
                { text: 'Shout for other volunteers to help organize a rescue', correct: true, feedback: '✅ Good! Organized group effort is safer and more effective than working alone.', impact: { helped: 20, resources: -5, time: -10 } }
            ]
        },
        {
            situation: '🏥',
            text: 'Many people have injuries - some minor cuts, others with broken bones, and one person is unconscious. Who should you help first?',
            choices: [
                { text: 'Help those with minor cuts first since they can be treated quickly', correct: false, feedback: '❌ In emergencies, the most seriously injured need attention first.', impact: { helped: 10, resources: -15, time: -20 } },
                { text: 'Focus on the unconscious person first', correct: true, feedback: '✅ Correct! Life-threatening cases need immediate attention. Check breathing and pulse first.', impact: { helped: 30, resources: -20, time: -15 } },
                { text: 'Treat whoever is closest to you', correct: false, feedback: '❌ Prioritize based on severity of injury, not proximity.', impact: { helped: 5, resources: -10, time: -15 } },
                { text: 'Call doctors and help organize triage', correct: true, feedback: '✅ Excellent! Triage (sorting by urgency) ensures the most critical patients get help first.', impact: { helped: 25, resources: -15, time: -10 } }
            ]
        },
        {
            situation: '🏕️',
            text: 'Families have no shelter and it will be cold tonight. You have limited tents. What do you do?',
            choices: [
                { text: 'Give tents to families with young children and elderly first', correct: true, feedback: '✅ Wise! Vulnerable groups (children, elderly, pregnant women) need priority protection.', impact: { helped: 30, resources: -25, time: -10 } },
                { text: 'Distribute tents on first-come-first-served basis', correct: false, feedback: '❌ This may leave vulnerable people without shelter. Prioritize based on need.', impact: { helped: 15, resources: -25, time: -15 } },
                { text: 'Ask families to share tents to help more people', correct: true, feedback: '✅ Smart! Efficient resource use helps more people survive.', impact: { helped: 35, resources: -20, time: -10 } },
                { text: 'Save tents for later, people can manage one night', correct: false, feedback: '❌ Exposure can be deadly, especially for children and elderly. Act now!', impact: { helped: 0, resources: 0, time: -5 } }
            ]
        },
        {
            situation: '💧',
            text: 'Clean drinking water is running out. People are desperate. What is the best approach?',
            choices: [
                { text: 'Distribute all water immediately to prevent panic', correct: false, feedback: '❌ Water will run out quickly. Rationing ensures it lasts until more arrives.', impact: { helped: 10, resources: -40, time: -10 } },
                { text: 'Organize rationing - small amounts per person regularly', correct: true, feedback: '✅ Perfect! Rationing ensures everyone gets some water and it lasts longer.', impact: { helped: 30, resources: -20, time: -10 } },
                { text: 'Give water only to children and sick people', correct: false, feedback: '⚠️ While they need priority, everyone needs water to survive.', impact: { helped: 15, resources: -15, time: -10 } },
                { text: 'Send urgent request for water supplies while rationing', correct: true, feedback: '✅ Excellent! Manage current resources wisely while seeking more help.', impact: { helped: 35, resources: -20, time: -15 } }
            ]
        },
        {
            situation: '👨‍👩‍👧‍👦',
            text: 'A child is crying, separated from their parents in the chaos. Many tasks need attention. What do you do?',
            choices: [
                { text: 'Comfort the child and help them find their family', correct: true, feedback: '✅ Compassionate! Reuniting families provides emotional security during trauma.', impact: { helped: 20, resources: -5, time: -15 } },
                { text: 'Tell the child to wait, other tasks are more urgent', correct: false, feedback: '❌ A lost child is frightened and vulnerable. This is urgent too!', impact: { helped: 0, resources: 0, time: -5 } },
                { text: 'Create a "lost and found" area for separated families', correct: true, feedback: '✅ Brilliant! A systematic approach helps many families reunite efficiently.', impact: { helped: 30, resources: -10, time: -10 } },
                { text: 'Ask another volunteer to help while you continue other work', correct: true, feedback: '✅ Good delegation! Every task gets attention when work is shared.', impact: { helped: 25, resources: -5, time: -10 } }
            ]
        }
    ];

    let currentScenario = 0;
    let stats = {
        helped: 0,
        resources: 100,
        time: 100
    };
    let gameActive = false;

    function updateStats() {
        document.getElementById('helped-bar').style.width = Math.min(stats.helped, 100) + '%';
        document.getElementById('helped-count').textContent = stats.helped;

        document.getElementById('resources-bar').style.width = Math.max(stats.resources, 0) + '%';
        document.getElementById('resources-count').textContent = Math.max(stats.resources, 0) + '%';

        document.getElementById('time-bar').style.width = Math.max(stats.time, 0) + '%';
        document.getElementById('time-count').textContent = Math.max(stats.time, 0) + '%';
    }

    function showScenario(index) {
        const scenario = scenarios[index];

        document.getElementById('scenario-image').textContent = scenario.situation;
        document.getElementById('scenario-text').textContent = scenario.text;

        const choicesPanel = document.getElementById('choices-panel');
        choicesPanel.innerHTML = '';

        scenario.choices.forEach((choice, i) => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.textContent = choice.text;
            btn.onclick = () => selectChoice(index, i);
            choicesPanel.appendChild(btn);
        });
    }

    function selectChoice(scenarioIndex, choiceIndex) {
        const scenario = scenarios[scenarioIndex];
        const choice = scenario.choices[choiceIndex];

        // Update stats
        stats.helped += choice.impact.helped;
        stats.resources += choice.impact.resources;
        stats.time += choice.impact.time;
        updateStats();

        // Show feedback
        const buttons = document.querySelectorAll('.choice-btn');
        buttons.forEach((btn, i) => {
            btn.disabled = true;
            if (i === choiceIndex) {
                btn.className = choice.correct ? 'choice-btn correct' : 'choice-btn incorrect';
            }
        });

        document.getElementById('scenario-text').innerHTML = `
            <p><strong>${choice.feedback}</strong></p>
            <p style="margin-top: 1rem;">${scenario.text}</p>
        `;

        // Move to next scenario
        setTimeout(() => {
            currentScenario++;
            if (currentScenario < scenarios.length && stats.resources > 0 && stats.time > 0) {
                showScenario(currentScenario);
            } else {
                endGame();
            }
        }, 3000);
    }

    function endGame() {
        gameActive = false;
        document.getElementById('scenario-image').textContent = '📊';
        document.getElementById('scenario-text').textContent = 'Response Operation Complete!';
        document.getElementById('choices-panel').innerHTML = '';
        document.getElementById('response-start-btn').disabled = false;

        const resultPanel = document.getElementById('result-panel');
        let rating, message, className;

        if (stats.helped >= 120) {
            rating = '🏆 Outstanding Response!';
            message = 'You made excellent decisions and helped many people efficiently! You understand disaster response priorities.';
            className = '';
        } else if (stats.helped >= 80) {
            rating = '✅ Good Response!';
            message = 'You helped many people and made mostly good decisions. Keep learning about disaster management!';
            className = '';
        } else if (stats.helped >= 40) {
            rating = '⚠️ Adequate Response';
            message = 'You helped some people, but some decisions could have been better. Review disaster response priorities.';
            className = '';
        } else {
            rating = '❌ Poor Response';
            message = 'Many people did not get the help they needed. Learn more about emergency response and try again!';
            className = 'poor';
        }

        resultPanel.className = 'result-panel ' + className;
        resultPanel.innerHTML = `
            <h5>${rating}</h5>
            <p>${message}</p>
            <p><strong>People Helped: ${stats.helped}</strong></p>
            <p>Remember: In disasters, prioritize life-threatening situations, vulnerable groups (children, elderly), and organize systematically!</p>
        `;
    }

    window.startResponse = function() {
        if (gameActive) return;

        gameActive = true;
        currentScenario = 0;
        stats = { helped: 0, resources: 100, time: 100 };

        document.getElementById('response-start-btn').disabled = true;
        document.getElementById('result-panel').innerHTML = '';

        updateStats();
        showScenario(0);
    };

    window.resetResponse = function() {
        gameActive = false;
        currentScenario = 0;
        stats = { helped: 0, resources: 100, time: 100 };

        document.getElementById('scenario-image').textContent = '🚑';
        document.getElementById('scenario-text').textContent = 'Click "Start Response" to begin the disaster response simulation!';
        document.getElementById('choices-panel').innerHTML = '';
        document.getElementById('result-panel').innerHTML = '';
        document.getElementById('response-start-btn').disabled = false;

        updateStats();
    };

    // Initialize
    resetResponse();

})();
