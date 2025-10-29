/**
 * AI Tutor for Experiments with Water Chapter
 * Provides narration and interactive Q&A about water experiments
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
        title: "Introduction: What Floats, What Sinks?",
        text: `Welcome to Experiments with Water! Today we're going to explore the fascinating properties of water through fun experiments and stories.

Have you ever noticed that some things float on water while others sink? This is one of the most interesting mysteries of science! Let me tell you about Ayesha's discovery.

Ayesha was watching her mother make puris - those delicious fried breads. She noticed something curious. When the puri was first put into hot oil, it sank straight to the bottom of the pan. But then, as it puffed up with air, it came right back up and started floating on the oil!

There was one puri that didn't puff up. And you know what? It stayed at the bottom, just like the first one did before it puffed up.

This made Ayesha think. She took some dough, rolled it into a ball, flattened it, and put it in a bowl of water. What do you think happened? It sank to the bottom and stayed there!

So here's the puzzle: Why did the puffed puri float on oil, but the flat dough sink in water? This is what we're going to explore today!`
    },
    {
        title: "The Science of Floating and Sinking",
        text: `Now, let's understand why some things float and others sink. It's not just about weight - there's more to it!

Think about this: A huge iron ship weighs thousands of tons, yet it floats on water. But a tiny iron needle, which weighs almost nothing, sinks immediately. Why is this?

The answer has to do with how spread out the weight is. We call this concept "density" in science, but let's think of it simply as "how tightly packed" something is.

An iron ship is hollow inside - it's full of air! The ship's weight is spread out over a very large area. The bowl, or katori, floats for the same reason - it has air trapped inside it.

But when you put pebbles in that bowl one by one, eventually it gets heavier and heavier. The bowl that was floating starts to sink when there are too many pebbles!

Wood floats because it has tiny air pockets inside it. That's why a matchstick floats. Even ice floats on water - isn't that amazing? Ice is just frozen water, but it's less tightly packed than liquid water, so it floats!

The key lesson: Whether something floats or sinks depends not just on what it's made of, but also on its shape and how much air is inside or around it.`
    },
    {
        title: "The Magic of Salty Water",
        text: `Let me tell you about one of the most amazing water experiments - the magic of salt!

One morning, Ayesha was helping her father. Her mother had a fever, and Ayesha was asked to boil some eggs. Her father told her to add salt to the water. But Ayesha accidentally added too much salt!

Then something magical happened. The eggs, which were sitting at the bottom of the pot, started to rise up. They began floating in the water! Ayesha couldn't believe her eyes.

You can try this yourself with a lemon. Put a lemon in a glass of plain water - it will sink or barely float. Now, start adding salt, half a spoon at a time, and keep stirring. Watch carefully. The lemon will slowly start to rise higher and higher in the water until it's floating right on top!

Why does this happen? When you dissolve salt in water, the water becomes "heavier" - or more dense. The denser the water, the easier it is for things to float in it.

Now, let me tell you about the most incredible example of this in nature - the Dead Sea! The Dead Sea is located between Jordan and Israel. It's called "dead" because the water is so salty that almost no fish or plants can live in it.

How salty is it? Imagine this: One liter of Dead Sea water contains about 300 grams of salt! That's almost one-third salt! Regular ocean water is only about 3% salt, but the Dead Sea is about 30% salt!

Here's the amazing part: Even if you don't know how to swim, you cannot sink in the Dead Sea! The water is so dense that it pushes you right up. You can float on it as if you're lying on a bed! People go there just to experience this incredible feeling of floating without any effort.`
    },
    {
        title: "Dissolving: What Mixes, What Doesn't",
        text: `Now let's talk about dissolving - what happens when we mix things with water.

Ayesha's cousin Hamid came to visit. He loved shakkarpara, a sweet dish. Ammi asked him to help by dissolving sugar in water. Hamid wanted to do it quickly so he could go watch TV!

Can you suggest ways to make sugar dissolve faster? Here are some tricks:

First, stir it continuously. The more you stir, the faster it dissolves.
Second, use warm water instead of cold water. Heat makes dissolving happen much faster.
Third, if you have big sugar lumps, break them into smaller pieces first.
And fourth, powdered sugar dissolves much faster than big crystals.

Now, here's an interesting question: When salt or sugar dissolves in water, can you still see it? No! It becomes completely invisible. But it's still there. You can taste it - the water is salty or sweet.

Where did the salt go? It broke into pieces so tiny, so incredibly small, that we can't see them even if we look very carefully. These tiny pieces mixed evenly throughout all the water. We say the salt "dissolved" in the water.

But not everything dissolves in water! Oil doesn't dissolve. When you put oil in water and stir it, you'll see tiny yellow droplets of oil floating around. If you wait for a while, the oil will separate and float on top of the water.

Chalk powder doesn't dissolve either. If you put chalk powder in water and stir, the water looks white and cloudy. But if you wait for some time, the chalk will settle down at the bottom. The water will become clear again.

Soil is similar - it makes the water muddy, but then it settles at the bottom.

You can separate chalk powder from water by straining it with a cloth. The chalk stays in the cloth, and clear water passes through. But you can't separate salt this way because salt has truly dissolved - it's become part of the water!`
    },
    {
        title: "Evaporation: The Disappearing Water",
        text: `Now let's explore one of water's most magical properties - its ability to disappear into thin air! This is called evaporation.

One day, Ammi put water on the stove to make tea. She got busy with something and completely forgot about it. When she finally remembered and rushed back to check, she found that most of the water had disappeared! Only a little bit was left at the bottom of the pan.

Where did all that water go? Did it magically vanish? No! It changed into something we cannot see - water vapor.

When water is heated, it slowly changes from liquid water into water vapor, which is a gas. This gas is invisible - we can't see it - and it mixes with the air around us. This process is called evaporation.

Evaporation doesn't only happen when we heat water. It happens naturally all the time! Have you noticed these things:

When you wash clothes and hang them in the sun, they dry. Where does the water go? It evaporates into the air!

After it rains, you see puddles on the ground. A few hours later, especially on a sunny day, those puddles are gone. The sun's heat caused the water to evaporate.

When you take a bath and come out with wet hair, after some time your hair is dry. The water evaporated!

When we want to dry something quickly, we can:
Put it in the sun - heat makes evaporation faster.
Hang it in a windy place - moving air carries the water vapor away quickly.
Spread it out - more surface area means faster evaporation.
Squeeze out extra water first - less water means it dries faster!

Understanding evaporation helps us in many ways. It's how we dry clothes, how we preserve food, and even how nature makes rain through the water cycle!`
    },
    {
        title: "History: The Dandi March and Salt",
        text: `Let me tell you an important story from India's fight for freedom. This story is about salt - yes, the same salt we've been experimenting with!

This happened in 1930, before India became independent. At that time, India was ruled by the British. They had made a very unfair law about salt.

The law said that Indians were not allowed to make salt themselves - not even for their own use at home! If they wanted salt, they had to buy it from the British government, and they had to pay a very heavy tax on it. This was especially cruel because salt is something everyone needs. No one can live without salt!

Mahatma Gandhi, the great leader of India's freedom movement, said: "How can anybody live without salt? How can a law not allow us to use freely what nature has given us?"

So Gandhi decided to break this unjust law. He announced that he would walk from Ahmedabad to the seashore at Dandi in Gujarat - a distance of about 240 miles or 385 kilometers! Many people joined him on this walk, which took 24 days.

When they reached Dandi, Gandhi bent down, picked up some salt from the beach, and held it up for everyone to see. By this simple action, he broke the British salt law!

This was called the Dandi March or the Salt Satyagraha. It inspired millions of Indians to join the freedom movement. People all over India started making their own salt from sea water to protest against the unjust law.

Do you know how salt is made from sea water? It's actually a beautiful example of evaporation:

First, sea water is collected in shallow beds or ponds dug in the sand near the shore.
Then, the water is left to dry in the hot sun for many days or weeks.
As the water evaporates, it leaves behind the salt that was dissolved in it.
When all the water has evaporated, pure white salt crystals remain on the ground.
These crystals are collected, cleaned, and that's the salt we use!

The Dandi March was one of the most important events in India's struggle for independence. It showed how a simple, peaceful action could challenge a powerful empire. And it all started with salt - the same substance we use every day in our food!`
    }
];

// Knowledge base for answering questions
const knowledgeBase = {
    "float": "Things float when they are less dense than water or when they have air trapped inside them. A boat floats because it's hollow and full of air, spreading its weight over a large area.",

    "sink": "Things sink when they are denser than water and have no air to help them float. A nail sinks because all its weight is packed into a small, dense piece of iron.",

    "puri": "A puri floats when it puffs up because it becomes filled with air. Before it puffs up, it's flat and dense, so it sinks. The air inside makes it less dense than the oil.",

    "salt": "Salt dissolves completely in water, breaking into tiny invisible particles. Adding salt makes water denser (heavier), which makes it easier for things to float.",

    "dead sea": "The Dead Sea is the saltiest body of water on Earth, with about 300 grams of salt per liter! The water is so dense that people float on it easily, even if they can't swim.",

    "dissolve": "When something dissolves, it breaks into particles so tiny you can't see them, and these particles spread evenly throughout the water. Salt and sugar dissolve in water.",

    "oil": "Oil does not dissolve in water. It stays as separate droplets and floats on top because oil is less dense than water and doesn't mix with it.",

    "evaporation": "Evaporation is when liquid water changes into water vapor (an invisible gas) and goes into the air. This happens when water is heated or left in the sun.",

    "drying": "Things dry because water evaporates from them. You can speed up drying by using heat (sun), wind, spreading things out, or squeezing out excess water first.",

    "dandi march": "The Dandi March was led by Mahatma Gandhi in 1930 to protest against the British salt law. He walked 385 km to Dandi and made salt from sea water, breaking the unjust law.",

    "ship": "A huge iron ship floats even though it's made of heavy iron because it's hollow inside, filled with air. The weight is spread over a large area, making it less dense than water.",

    "ice": "Ice floats on water because it's less dense than liquid water. When water freezes, it expands and becomes lighter, which is why ice cubes float in your drink!",

    "chalk": "Chalk powder does not dissolve in water. It makes the water cloudy at first, but then settles at the bottom. You can separate it from water by straining with a cloth.",

    "sugar": "Sugar dissolves in water completely. To make it dissolve faster, you can stir continuously, use warm water, break lumps into smaller pieces, or use powdered sugar."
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
                <h2 style="margin: 0 0 0.5rem 0; font-size: 2rem;">🤖 AI Science Tutor</h2>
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
                <p>Type or speak your questions about water experiments:</p>

                <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                    <input type="text" id="question-input" placeholder="Ask about floating, sinking, dissolving, evaporation..."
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
                    <p style="color: #64748b; margin: 0;">Ask me anything about water experiments, floating, sinking, dissolving, or the Dandi March!</p>
                </div>

                <!-- Suggested Questions -->
                <div style="margin-top: 1.5rem;">
                    <p style="font-weight: 600; color: #64748b; margin-bottom: 0.5rem;">Suggested questions:</p>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                        <button onclick="askSuggestedQuestion('Why do things float?')" class="suggested-q">Why do things float?</button>
                        <button onclick="askSuggestedQuestion('What is the Dead Sea?')" class="suggested-q">What is the Dead Sea?</button>
                        <button onclick="askSuggestedQuestion('How does salt dissolve?')" class="suggested-q">How does salt dissolve?</button>
                        <button onclick="askSuggestedQuestion('What is evaporation?')" class="suggested-q">What is evaporation?</button>
                        <button onclick="askSuggestedQuestion('Tell me about Dandi March')" class="suggested-q">Tell me about Dandi March</button>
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
        return;
    }

    speakSection(currentSection);
}

/**
 * Speak a specific section
 */
function speakSection(sectionIndex) {
    if (sectionIndex >= chapterNarration.length) {
        document.getElementById('narration-text').innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <h3 style="color: #10b981;">🎉 Chapter Complete!</h3>
                <p>You've finished the entire narration. Great job learning about water experiments!</p>
                <button onclick="currentSection = 0; startNarration();" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-top: 1rem;">
                    🔄 Restart from Beginning
                </button>
            </div>
        `;
        return;
    }

    const section = chapterNarration[sectionIndex];

    document.getElementById('current-section').textContent = sectionIndex + 1;
    document.getElementById('section-title').textContent = section.title;
    document.getElementById('narration-text').innerHTML = `
        <h4 style="color: #667eea; margin-top: 0;">${section.title}</h4>
        <p style="color: #1e293b; white-space: pre-line;">${section.text}</p>
    `;

    const progress = ((sectionIndex + 1) / chapterNarration.length) * 100;
    document.getElementById('progress-bar').style.width = progress + '%';

    currentUtterance = new SpeechSynthesisUtterance(section.text);
    currentUtterance.rate = 0.9;
    currentUtterance.pitch = 1;
    currentUtterance.volume = 1;

    currentUtterance.onend = function() {
        currentSection++;
        if (currentSection < chapterNarration.length) {
            setTimeout(() => speakSection(currentSection), 1000);
        } else {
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
        document.getElementById('question-input').placeholder = 'Ask about floating, sinking, dissolving, evaporation...';
    };

    recognition.start();
}

/**
 * Find answer from knowledge base
 */
function findAnswer(question) {
    for (const [key, value] of Object.entries(knowledgeBase)) {
        if (question.includes(key)) {
            return value;
        }
    }

    return "That's a great question! While I don't have a specific answer in my knowledge base, I encourage you to explore the Learn tab for comprehensive information about water experiments. You can also try asking about floating, sinking, dissolving, evaporation, or the Dandi March.";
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

console.log('🔬 AI Tutor for Water Experiments loaded successfully!');
