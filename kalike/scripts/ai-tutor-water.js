/**
 * AI Tutor for Every Drop Counts Chapter
 * Provides narration and interactive Q&A about water conservation
 */

// Check if speech synthesis is available
const speechAvailable = 'speechSynthesis' in window;
const recognitionAvailable = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;

let currentUtterance = null;
let isPaused = false;
let currentSection = 0;
let recognition = null;

// Full chapter narration content
const chapterNarration = [
    {
        title: "Introduction: The Story of Ghadsisar",
        text: `Welcome to Every Drop Counts! Today, we're going on an incredible journey through time to discover how people in India have managed one of the most precious resources on Earth: water.

Let me tell you about a magnificent lake called Ghadsisar. Imagine a lake that has provided water to an entire city for over 650 years! Built in 1367 CE in the golden desert city of Jaisalmer, Rajasthan, Ghadsisar isn't just any lake.

What makes it truly special is that Ghadsisar is part of an amazing network of nine interconnected lakes. Think about that! Nine lakes, all connected to each other, each one feeding into the next. This incredible system shows us how our ancestors understood something very important: every single drop of water is precious and must be carefully managed.

Rajasthan is a desert region that receives very little rainfall. Yet, the ancient communities there created elaborate systems to capture and store every drop of rain that fell. This wasn't just clever engineering - it was survival, and it was done with such wisdom that these systems worked for hundreds of years!`
    },
    {
        title: "Historical Wisdom: Al-Biruni's Observations",
        text: `Nearly a thousand years ago, a brilliant scholar named Al-Biruni traveled from Central Asia to India. He was a scientist, mathematician, and historian who carefully observed everything he saw. When he encountered India's water management systems, he was absolutely amazed!

Al-Biruni wrote: "They have wells from which water is poured from one into another. The wells are so deep that the water is reached only by many hundreds of steps."

He was describing bavdis, which we also call stepwells. Can you imagine? Wells so deep that you had to walk down hundreds of steps to reach the water! But these weren't just holes in the ground. Bavdis were architectural marvels - beautiful structures with intricate carvings, multiple levels, and clever designs that kept the water cool even in the scorching desert heat.

These stepwells served multiple purposes. They provided water for drinking and daily use. They were cool places where people could rest during hot days. And they were community gathering spaces where people would meet, talk, and share news.

Along with bavdis, ancient Indians built johads - which are earth dams that capture rainwater - and created systems of interconnected lakes and ponds. Every village, every community had its own water management system designed specifically for their local conditions.`
    },
    {
        title: "Rainwater Harvesting: Every Home a Water Collector",
        text: `Now, let's talk about something truly ingenious: rooftop rainwater harvesting. In traditional Indian homes, especially in water-scarce regions, every roof became a water collector!

The system was beautifully simple yet incredibly effective. Here's how it worked:

First, when rain fell on the sloping roof, the entire roof acted as a giant collection surface. Every single raindrop that fell was captured.

Second, the water flowed through carefully designed channels and gutters. These weren't random - they were precisely planned to guide the water exactly where it needed to go.

Third, the water was collected in large underground storage tanks called tankas. These tankas were engineering marvels themselves. They were built underground, which kept the water naturally cool. They had special filtering systems using sand and gravel that cleaned the water as it entered. Some tankas were so large they could store enough water to last an entire family through the whole dry season - that's nearly a year of water from just a few months of rain!

The genius of this system is that it turned every single house into a water conservation facility. Imagine if every building in a city was collecting and storing rainwater - that's exactly what happened in many traditional Indian cities!`
    },
    {
        title: "Modern Water Crisis",
        text: `Now, let's talk about something serious. Today, many of these brilliant traditional water systems have fallen into disrepair. They've been neglected, forgotten, or abandoned. And the result is a water crisis that affects millions of people.

What does this crisis look like?

First, dried wells. Many wells that provided water for centuries have run completely dry. In some villages, people have to dig deeper and deeper, but the water table has dropped so much that even that doesn't help anymore.

Second, water tankers. Today, many cities and villages depend on trucks bringing water from far away. Can you imagine waiting in line, not knowing when the water tanker will arrive, hoping there will be enough water for your family?

Third, unequal access to water. Not everyone gets the water they need. Some areas have plenty, while others face severe shortages. This creates social problems and conflicts.

Why did this happen? There are several reasons. As cities grew, old water systems were covered over or destroyed for new construction. Modern water supply systems seemed easier, so people stopped maintaining traditional systems. Climate change has also affected rainfall patterns, making the situation worse.

But here's the important part - this is not the end of the story! There is hope, and that hope comes from people who are working hard to bring water back to their communities.`
    },
    {
        title: "Revival and Hope: Bringing Water Back",
        text: `Across Rajasthan and other parts of India, something wonderful is happening. Communities are coming together to rebuild and restore traditional water systems. And the results are nothing short of miraculous!

Let me tell you about organizations like Tarun Bharat Sangh and the inspiring work being done. They're working with local communities to:

Rebuild old johads and check dams that had been abandoned for decades.
Restore traditional stepwells, cleaning them out and repairing the ancient structures.
Teach people about rainwater harvesting techniques, bringing back knowledge that was being lost.
Create community-managed water systems where everyone has a say in how water is used and conserved.

And here's the amazing part - it works! In one village, after rebuilding just a few johads, something incredible happened. Rivers that had been dry for years started flowing again! Wells that hadn't had water in 20 years suddenly filled up. It was like the land was saying "thank you" for being treated with care again.

This shows us something very important: when we work with nature instead of against it, when we use the wisdom of our ancestors combined with modern knowledge, we can solve even very difficult problems.

The traditional systems were sustainable - they worked with nature's cycles instead of trying to dominate them. They were democratic - managed by communities for the benefit of all. And they were resilient - designed to work year after year, century after century.`
    },
    {
        title: "What You Can Do: Every Drop Counts",
        text: `Now, you might be thinking, "This is all very interesting, but what can I do? I'm just one person, and I don't live in Rajasthan."

But here's the truth: Every single drop counts, and YOU can make a difference! Let me share some actions you can take right now:

First, fix leaks. Did you know that a single dripping tap can waste 15 liters of water every day? That's over 5,000 liters a year from just one dripping tap! Check the taps in your home and make sure they're not leaking.

Second, take shorter showers. If you reduce your shower time by just 2 minutes, you can save about 20 liters of water each time. That adds up quickly!

Third, reuse water whenever possible. The water you use to wash vegetables can be used to water plants. Water from your RO purifier that's rejected can be used for cleaning. Be creative!

Fourth, turn off taps when you're not actively using the water. Don't let water run while you're brushing your teeth or soaping your hands. This simple action can save hundreds of liters every month.

Fifth, if possible, collect rainwater. Even a small container kept outside can collect rain that you can use for plants or cleaning.

Sixth, and very important: spread awareness! Talk to your family and friends about water conservation. Share what you've learned. The more people who care about water, the bigger the impact we can make.

Remember: In nature, every drop of rain matters. A tiny stream becomes a river. Small actions by millions of people create massive change.

Water is life. When we conserve water, we're not just saving a resource - we're protecting life itself, for ourselves, for our communities, and for future generations.

Thank you for learning about water conservation with me today. Now go forth and be a water warrior!`
    }
];

// Knowledge base for answering questions
const knowledgeBase = {
    "ghadsisar": "Ghadsisar is a magnificent lake in Jaisalmer, Rajasthan, built in 1367 CE. It's part of a network of nine interconnected lakes that has provided water to the city for over 650 years.",

    "al-biruni": "Al-Biruni was a scholar who visited India nearly a thousand years ago. He documented India's incredible water management systems, particularly the stepwells (bavdis) with hundreds of steps going deep underground.",

    "stepwell": "Stepwells, also called bavdis, are deep wells with hundreds of steps leading down to the water. They were architectural marvels that provided water, kept it cool, and served as community gathering spaces.",

    "johad": "Johads are traditional earthen check dams that capture and store rainwater. They help recharge groundwater and were used extensively in Rajasthan for water conservation.",

    "rainwater harvesting": "Rainwater harvesting is the collection and storage of rainwater. Traditional Indian homes used roofs as collection surfaces, channels to guide water, and underground tanks (tankas) to store it.",

    "tanka": "A tanka is an underground water storage tank used in traditional rainwater harvesting. Built underground to keep water cool, tankas could store enough water for an entire year.",

    "water crisis": "The modern water crisis is caused by neglect of traditional systems, rapid urbanization, over-extraction of groundwater, and climate change. It results in dried wells, dependence on water tankers, and unequal access to water.",

    "tarun bharat sangh": "Tarun Bharat Sangh is an organization working to revive traditional water harvesting systems in Rajasthan. Their work has helped restore dried rivers and refill wells in many villages.",

    "conservation": "Water conservation includes fixing leaks, taking shorter showers, reusing water, turning off taps when not needed, collecting rainwater, and spreading awareness about water saving.",

    "rajasthan": "Rajasthan is a desert state in India that receives very little rainfall. Despite this, ancient communities there created elaborate water management systems including stepwells, johads, and interconnected lakes."
};

/**
 * Initialize the AI Tutor interface
 */
function initAITutor() {
    const container = document.getElementById('ai-tutor-container');
    if (!container) return;

    container.innerHTML = `
        <div style="max-width: 900px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 2rem; border-radius: 16px; margin-bottom: 2rem; text-align: center;">
                <h2 style="margin: 0 0 0.5rem 0; font-size: 2rem;">🤖 AI Water Conservation Tutor</h2>
                <p style="margin: 0; opacity: 0.95;">Listen to the chapter narration or ask me questions!</p>
            </div>

            <!-- Narration Controls -->
            <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); margin-bottom: 2rem;">
                <h3 style="color: #667eea; margin-top: 0;">📖 Chapter Narration</h3>
                <p>Listen to the full chapter narration with natural voice synthesis:</p>

                <div id="narration-progress" style="margin: 1.5rem 0;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span style="font-weight: 600; color: #667eea;">Section: <span id="current-section">1</span> of ${chapterNarration.length}</span>
                        <span style="font-weight: 600; color: #764ba2;" id="section-title">${chapterNarration[0].title}</span>
                    </div>
                    <div style="background: #e0e7ff; height: 8px; border-radius: 4px; overflow: hidden;">
                        <div id="progress-bar" style="background: linear-gradient(90deg, #667eea, #764ba2); height: 100%; width: 0%; transition: width 0.3s ease;"></div>
                    </div>
                </div>

                <div style="display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 1.5rem;">
                    <button onclick="startNarration()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
                        ▶️ Start Narration
                    </button>
                    <button onclick="pauseNarration()" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
                        ⏸️ Pause
                    </button>
                    <button onclick="stopNarration()" style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
                        ⏹️ Stop
                    </button>
                    <button onclick="nextSection()" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
                        ⏭️ Next Section
                    </button>
                </div>

                <div id="narration-text" style="background: #f8fafc; padding: 1.5rem; border-radius: 8px; margin-top: 1.5rem; line-height: 1.8; max-height: 400px; overflow-y: auto; border-left: 4px solid #667eea;">
                    <p style="color: #64748b; margin: 0;">Click "Start Narration" to begin listening to the chapter...</p>
                </div>
            </div>

            <!-- Q&A Section -->
            <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
                <h3 style="color: #667eea; margin-top: 0;">💬 Ask Me Questions</h3>
                <p>Type or speak your questions about water conservation:</p>

                <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                    <input type="text" id="question-input" placeholder="Ask about Ghadsisar, stepwells, rainwater harvesting..."
                        style="flex: 1; padding: 1rem; border: 2px solid #e0e7ff; border-radius: 8px; font-size: 1rem;"
                        onkeypress="if(event.key === 'Enter') askQuestion()">
                    <button onclick="askQuestion()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; min-width: 120px;">
                        Ask
                    </button>
                    ${recognitionAvailable ? `
                    <button onclick="startVoiceQuestion()" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; padding: 1rem 1.5rem; border-radius: 8px; font-size: 1rem; cursor: pointer;">
                        🎤
                    </button>` : ''}
                </div>

                <div id="qa-output" style="background: #f8fafc; padding: 1.5rem; border-radius: 8px; min-height: 150px; line-height: 1.8;">
                    <p style="color: #64748b; margin: 0;">Ask me anything about water conservation, traditional water systems, or how you can help save water!</p>
                </div>

                <!-- Suggested Questions -->
                <div style="margin-top: 1.5rem;">
                    <p style="font-weight: 600; color: #64748b; margin-bottom: 0.5rem;">Suggested questions:</p>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                        <button onclick="askSuggestedQuestion('What is Ghadsisar?')" class="suggested-q">What is Ghadsisar?</button>
                        <button onclick="askSuggestedQuestion('How do stepwells work?')" class="suggested-q">How do stepwells work?</button>
                        <button onclick="askSuggestedQuestion('What is rainwater harvesting?')" class="suggested-q">What is rainwater harvesting?</button>
                        <button onclick="askSuggestedQuestion('How can I save water?')" class="suggested-q">How can I save water?</button>
                        <button onclick="askSuggestedQuestion('What is the water crisis?')" class="suggested-q">What is the water crisis?</button>
                    </div>
                </div>
            </div>
        </div>

        <style>
            .suggested-q {
                background: #e0e7ff;
                color: #667eea;
                border: none;
                padding: 0.5rem 1rem;
                border-radius: 20px;
                font-size: 0.9rem;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            .suggested-q:hover {
                background: #667eea;
                color: white;
                transform: translateY(-2px);
            }
        </style>
    `;

    if (!speechAvailable) {
        document.getElementById('narration-text').innerHTML = '<p style="color: #ef4444;">⚠️ Speech synthesis is not available in your browser.</p>';
    }
}

/**
 * Start narration from current section
 */
function startNarration() {
    if (!speechAvailable) {
        alert('Speech synthesis is not available in your browser.');
        return;
    }

    if (isPaused) {
        window.speechSynthesis.resume();
        isPaused = false;
        return;
    }

    if (currentUtterance && window.speechSynthesis.speaking) {
        return; // Already speaking
    }

    speakSection(currentSection);
}

/**
 * Speak a specific section
 */
function speakSection(sectionIndex) {
    if (sectionIndex >= chapterNarration.length) {
        // Reached the end
        document.getElementById('narration-text').innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <h3 style="color: #10b981;">🎉 Chapter Complete!</h3>
                <p>You've finished the entire narration. Great job learning about water conservation!</p>
                <button onclick="currentSection = 0; startNarration();" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-top: 1rem;">
                    🔄 Restart from Beginning
                </button>
            </div>
        `;
        return;
    }

    const section = chapterNarration[sectionIndex];

    // Update UI
    document.getElementById('current-section').textContent = sectionIndex + 1;
    document.getElementById('section-title').textContent = section.title;
    document.getElementById('narration-text').innerHTML = `
        <h4 style="color: #667eea; margin-top: 0;">${section.title}</h4>
        <p style="color: #1e293b; white-space: pre-line;">${section.text}</p>
    `;

    // Update progress bar
    const progress = ((sectionIndex + 1) / chapterNarration.length) * 100;
    document.getElementById('progress-bar').style.width = progress + '%';

    // Create and speak utterance
    currentUtterance = new SpeechSynthesisUtterance(section.text);
    currentUtterance.rate = 0.9;
    currentUtterance.pitch = 1;
    currentUtterance.volume = 1;

    currentUtterance.onend = function() {
        currentSection++;
        if (currentSection < chapterNarration.length) {
            // Auto-advance to next section
            setTimeout(() => speakSection(currentSection), 1000);
        } else {
            // Reached the end
            speakSection(currentSection);
        }
    };

    window.speechSynthesis.speak(currentUtterance);
}

/**
 * Pause narration
 */
function pauseNarration() {
    if (window.speechSynthesis.speaking && !isPaused) {
        window.speechSynthesis.pause();
        isPaused = true;
    }
}

/**
 * Stop narration
 */
function stopNarration() {
    window.speechSynthesis.cancel();
    currentUtterance = null;
    isPaused = false;
    currentSection = 0;

    document.getElementById('current-section').textContent = '1';
    document.getElementById('section-title').textContent = chapterNarration[0].title;
    document.getElementById('progress-bar').style.width = '0%';
    document.getElementById('narration-text').innerHTML = '<p style="color: #64748b; margin: 0;">Click "Start Narration" to begin listening to the chapter...</p>';
}

/**
 * Move to next section
 */
function nextSection() {
    window.speechSynthesis.cancel();
    currentUtterance = null;
    isPaused = false;

    if (currentSection < chapterNarration.length - 1) {
        currentSection++;
    } else {
        currentSection = 0;
    }

    startNarration();
}

/**
 * Ask a question (text input)
 */
function askQuestion() {
    const input = document.getElementById('question-input');
    const question = input.value.trim().toLowerCase();

    if (!question) return;

    const answer = findAnswer(question);
    displayQA(input.value, answer);

    // Speak the answer
    if (speechAvailable) {
        const utterance = new SpeechSynthesisUtterance(answer);
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    }

    input.value = '';
}

/**
 * Ask a suggested question
 */
function askSuggestedQuestion(question) {
    document.getElementById('question-input').value = question;
    askQuestion();
}

/**
 * Start voice question (speech recognition)
 */
function startVoiceQuestion() {
    if (!recognitionAvailable) {
        alert('Speech recognition is not available in your browser.');
        return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = function() {
        document.getElementById('question-input').placeholder = '🎤 Listening...';
    };

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        document.getElementById('question-input').value = transcript;
        askQuestion();
    };

    recognition.onerror = function(event) {
        console.error('Speech recognition error:', event.error);
        document.getElementById('question-input').placeholder = 'Error recognizing speech. Try again.';
    };

    recognition.onend = function() {
        document.getElementById('question-input').placeholder = 'Ask about Ghadsisar, stepwells, rainwater harvesting...';
    };

    recognition.start();
}

/**
 * Find answer from knowledge base
 */
function findAnswer(question) {
    // Check for key terms in the question
    for (const [key, value] of Object.entries(knowledgeBase)) {
        if (question.includes(key)) {
            return value;
        }
    }

    // Default response if no match found
    return "That's a great question! While I don't have a specific answer in my knowledge base, I encourage you to explore the Learn tab for comprehensive information about water conservation and traditional water systems. You can also try asking about specific topics like Ghadsisar, stepwells, johads, or rainwater harvesting.";
}

/**
 * Display Q&A in the output area
 */
function displayQA(question, answer) {
    const output = document.getElementById('qa-output');
    output.innerHTML = `
        <div style="margin-bottom: 1rem;">
            <div style="background: #e0e7ff; padding: 1rem; border-radius: 8px; margin-bottom: 0.5rem;">
                <strong style="color: #667eea;">You asked:</strong> ${question}
            </div>
            <div style="background: #f0fdf4; padding: 1rem; border-radius: 8px; border-left: 4px solid #10b981;">
                <strong style="color: #059669;">Answer:</strong> ${answer}
            </div>
        </div>
    `;
}

console.log('💧 AI Tutor for Water Conservation loaded successfully!');
