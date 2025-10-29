/**
 * AI Tutor for "Blow Hot, Blow Cold" Chapter
 * Interactive guide for breathing, temperature, and air
 */

const chapterNarration = [
    {
        section: 1,
        title: "The Magical Story by Dr. Zakir Hussain",
        text: "Welcome to a wonderful story written by Dr. Zakir Hussain, who was the President of India! This story is about a woodcutter and a tiny imaginary person named Mian Balishtiye. One cold winter day, the woodcutter was in the forest cutting wood. His fingers were freezing, so he kept blowing on his hands to warm them up. Little Mian Balishtiye was watching and was very confused! Why was the woodcutter blowing on his hands? Mian wanted to ask but was too shy at first. Finally, his curiosity won! The woodcutter explained that his breath was warming his cold, frozen hands."
    },
    {
        section: 2,
        title: "The Puzzling Discovery",
        text: "But then something even more confusing happened! At lunchtime, the woodcutter made a fire and cooked some potatoes. When he took out a hot potato, he started blowing on it - foo, foo, foo! Mian Balishtiye was shocked. In the morning, the woodcutter blew to make his hands warmer. Now he's blowing to make the hot potato... hotter? That didn't make sense! So brave Mian asked again. The woodcutter smiled and said no, he was blowing to COOL the potato down! Poor Mian got scared. Blow hot, blow cold with the same breath? He thought the woodcutter must be a ghost or a djinn! But there's actually a scientific explanation for this mystery."
    },
    {
        section: 3,
        title: "The Science Behind Hot and Cold Breath",
        text: "Here's the amazing secret: the air from our mouth is always about the same temperature - around 37 degrees Celsius, which is our body temperature! Your breath doesn't change temperature. What changes is what you're comparing it to! Think about it this way: In winter, when your hands are very cold - maybe 10 degrees or less - your breath at 37 degrees feels HOT compared to your cold hands. So it warms them! But when you have a potato that's 80 or 90 degrees - super hot from cooking - your breath at 37 degrees feels COOL compared to the potato. So it cools the potato! The same breath, the same temperature, but different effects!"
    },
    {
        section: 4,
        title: "More About Breath and Temperature",
        text: "There's another clever thing happening when you blow on hot food. When you blow, you're not just adding cooler air - you're also creating air movement! Moving air carries heat away faster. That's why blowing on hot soup cools it down quickly. The moving air takes the heat away from the surface. This is also why fans make us feel cooler even though they don't actually lower the temperature - they just move air across our skin, which helps our sweat evaporate and cool us down."
    },
    {
        section: 5,
        title: "Amazing Breathing Facts",
        text: "Did you know we breathe about 12 to 20 times every minute when we're resting? That's thousands of breaths every day! When you exercise or run, you breathe much faster - sometimes 30 or 40 times a minute - because your body needs more oxygen. Your chest expands when you breathe in because your lungs fill up with air like balloons. When you breathe out, your chest gets smaller as the air leaves. Try it! Put your hand on your chest and take a deep breath. Can you feel your chest move?"
    },
    {
        section: 6,
        title: "The Water in Your Breath",
        text: "Your breath contains something invisible - water vapor! When you breathe onto a cold mirror or glass, it becomes hazy or foggy. Why? The warm, moist air from your mouth hits the cold surface. The water vapor in your breath turns into tiny droplets of water on the cold glass. This is called condensation. That's why people sometimes blow on their glasses before cleaning them - the moisture helps wipe away dust and fingerprints!"
    },
    {
        section: 7,
        title: "Your Heartbeat - The Clock Inside You",
        text: "Inside your chest, there's something that ticks like a clock - your heart! Your heart beats about 60 to 100 times every minute. That's the dhak-dhak sound doctors listen to with a stethoscope. Your heart is pumping blood all through your body, carrying oxygen from your lungs to every part of you. After you run or play, your heart beats faster because your body needs more oxygen and energy. You can feel your heartbeat by putting your hand on the left side of your chest, or by feeling your pulse on your wrist or neck."
    },
    {
        section: 8,
        title: "Hot Air Rises, Cold Air Falls",
        text: "Here's something fascinating about air: hot air is lighter than cold air, so it rises up! Cold air is heavier, so it sinks down. This is why the ceiling of a room is warmer than the floor. This is also how hot air balloons work - they heat the air inside the balloon, making it lighter, so it floats up! You can see this with the paper snake experiment. When you hang a spiral paper snake above something hot like a candle or hot water, the rising hot air makes it spin clockwise. Under a fan, where cold air is pushed down, the snake spins the opposite way!"
    },
    {
        section: 9,
        title: "Blowing for Music and Fun",
        text: "We use our breath for so many fun things! Musical instruments like the flute, trumpet, harmonica, and shehnai all work by blowing air into them. The air vibrates inside the instrument to create beautiful sounds. You can make whistles with paper, leaves, or even toffee wrappers! Blowing balloons for parties, blowing out birthday candles, making pinwheels spin - all these fun activities use the power of your breath. Your breath is not just for staying alive - it's for creating joy and music too!"
    },
    {
        section: 10,
        title: "Everyday Uses of Our Breath",
        text: "Every day, we use our breath in practical ways. We blow on hot tea or coffee to cool it before drinking. We cup our cold hands and blow warm breath into them in winter. We blow gently on small cuts or bruises to feel better. We blow on fires to help them burn by giving them more oxygen. Some people blow on their spectacles to clean them. Understanding how breath and temperature work helps us use this natural ability wisely and safely in our daily lives!"
    }
];

const knowledgeBase = {
    "breath": "Breath is the air that comes out of your mouth and nose when you breathe. The air from your breath is at body temperature - about 37°C. It contains oxygen that you've breathed in and carbon dioxide that your body doesn't need. It also has water vapor which makes mirrors foggy!",

    "temperature": "Temperature is how hot or cold something is. Your body temperature is normally about 37°C. Hot tea might be 70-80°C. Ice is 0°C or colder. Your breath feels hot or cold depending on what you compare it to - it's hot compared to cold hands, but cold compared to hot food!",

    "mian balishtiye": "Mian Balishtiye is a tiny imaginary character in the story written by Dr. Zakir Hussain. He represents curiosity and wonder - like a child asking questions about the world. He was confused when he saw the woodcutter blowing to both warm and cool things!",

    "dr zakir hussain": "Dr. Zakir Hussain was the President of India from 1967 to 1969. He loved children and education very much. He wrote many beautiful stories for children, including 'Blow Hot, Blow Cold'. He believed stories could teach important lessons about science and life in fun ways.",

    "woodcutter": "The woodcutter is the main character in the story. He goes to the forest to cut wood every day and sells it in the city. On a cold winter day, he was blowing on his hands to warm them and on hot potatoes to cool them, which confused Mian Balishtiye!",

    "hot": "Something is hot when its temperature is higher than normal or higher than your body temperature. Hot food like fresh potatoes might be 80-90°C. When you blow on hot things with your breath (37°C), the breath is cooler than the hot thing, so it helps cool it down!",

    "cold": "Something is cold when its temperature is lower than normal or lower than your body temperature. In winter, your hands might become very cold - maybe 10°C or less. When you blow on cold things with your breath (37°C), the breath is warmer than the cold thing, so it helps warm it up!",

    "blow": "When you blow, you push air out of your mouth in a stream. This does two things: it brings air at body temperature to whatever you're blowing on, AND it creates air movement which helps carry heat away. That's why blowing cools hot things effectively!",

    "warm": "To warm something means to make it hotter by adding heat. Your breath can warm cold hands because your breath (37°C) is warmer than frozen hands. The warm air transfers heat to your cold hands, making them feel better!",

    "cool": "To cool something means to make it less hot by removing heat. Your breath can cool hot food because your breath (37°C) is cooler than very hot food (80-90°C). The moving air also carries heat away from the food's surface.",

    "breathing": "Breathing is taking air into your lungs (inhaling) and pushing it out (exhaling). You breathe about 12-20 times per minute when resting, and faster when exercising. Breathing brings oxygen into your body, which every cell needs to make energy!",

    "lungs": "Lungs are the organs in your chest that help you breathe. When you breathe in, your lungs fill with air like balloons. They take oxygen from the air into your blood. When you breathe out, they push out carbon dioxide (waste gas). You have two lungs, and they're protected by your rib cage!",

    "oxygen": "Oxygen is a gas in the air that we need to stay alive. When you breathe in, your lungs take oxygen from the air. Your blood carries this oxygen to every part of your body. Every cell in your body needs oxygen to make energy from food!",

    "carbon dioxide": "Carbon dioxide is a waste gas that your body makes. Your cells create it as they use oxygen and food for energy. When you breathe out, your lungs get rid of carbon dioxide. Plants actually need carbon dioxide - they use it to make food through photosynthesis!",

    "water vapor": "Water vapor is water in gas form - it's invisible! The air you breathe out contains water vapor from inside your body. When this warm, moist breath hits a cold surface like a mirror or glass, the water vapor turns into tiny water droplets. That's why mirrors get foggy when you breathe on them!",

    "condensation": "Condensation is when a gas (like water vapor) turns into a liquid (like water droplets). This happens when water vapor in warm air touches something cold. When you breathe on a cold mirror, the water vapor in your warm breath condenses into tiny water drops, making the mirror foggy!",

    "heart": "Your heart is a special muscle in your chest that pumps blood all through your body. It beats about 60-100 times per minute - that's the 'dhak dhak' sound! Your heart works harder and beats faster when you exercise because your body needs more oxygen and energy.",

    "heartbeat": "Your heartbeat is the sound and feeling of your heart pumping blood. Each beat pushes blood through your body, carrying oxygen and nutrients to every cell. Doctors use a stethoscope to listen to your heartbeat. You can feel your own heartbeat by putting your hand on your chest or by checking your pulse on your wrist.",

    "stethoscope": "A stethoscope is a medical tool doctors use to listen to sounds inside your body - especially your heartbeat and breathing sounds. It has a round part that touches your chest and tubes that carry the sound to the doctor's ears. You can make a simple stethoscope with a funnel and rubber tube!",

    "chest": "Your chest is the upper front part of your body. Inside your chest are your lungs and heart, protected by your rib cage. When you breathe in deeply, your chest expands (gets bigger). When you breathe out, it gets smaller. You can measure this difference!",

    "hot air": "Hot air is lighter (less dense) than cold air because the molecules move faster and spread apart. This is why hot air rises up! Hot air balloons work because heating the air inside makes it lighter than the surrounding air, so the balloon floats up. You can see this with the paper snake experiment.",

    "cold air": "Cold air is heavier (more dense) than hot air because the molecules move slower and stay closer together. This is why cold air sinks down! On cold nights, frost forms near the ground because cold air settles there. Fans push cold air down, which is why the paper snake spins differently under a fan.",

    "paper snake": "The paper snake is a fun experiment! You cut round paper in a spiral shape and hang it on a string. When you hang it over something hot (like a candle or hot water), the rising hot air makes it spin clockwise. Under a fan, cold air pushes down and makes it spin anti-clockwise. This shows how air moves!",

    "whistle": "A whistle is a sound you make by blowing air in a special way. You can make whistles with paper (folded in a special way), leaves, toffee wrappers, or special whistle instruments. The air vibrates as it passes through, creating the whistling sound!",

    "music": "Many musical instruments work by blowing air! The flute, trumpet, harmonica, shehnai, been, and many others use breath to create beautiful sounds. When you blow air into these instruments, the air vibrates inside them, creating musical notes. Different shapes and sizes make different sounds!",

    "flute": "The flute is a musical instrument you play by blowing air across a hole. It's usually a long tube with holes along its length. By covering different combinations of holes with your fingers and blowing, you can create different musical notes. The flute is used in music all around the world!",

    "exercise": "When you exercise, run, or play actively, your body needs more energy and oxygen. So your breathing speeds up - you might breathe 30-40 times per minute instead of 12-20! Your heart also beats faster to pump more blood and oxygen to your muscles. This is completely normal and healthy!",

    "mirror": "When you breathe on a mirror or glass, it becomes hazy or foggy. This happens because the warm air from your breath contains water vapor. When this warm, moist air hits the cold mirror surface, the water vapor condenses into tiny water droplets on the glass, making it look foggy!",

    "glass": "Glass (like a drinking glass or window) is smooth and often cool to touch. When you blow warm breath on glass, water vapor in your breath condenses on the cold surface, making it foggy. This is the same reason bathroom mirrors fog up during hot showers - warm, moist air meets cold glass!",

    "candle": "A candle burns using oxygen from the air. The flame needs oxygen to keep burning. When you blow gently on a starting fire or candle, you provide more oxygen, helping it burn. But if you blow too hard on a candle flame, you blow it out completely! The right amount of air helps fire, too much extinguishes it.",

    "fire": "Fire needs three things to burn: fuel (like wood or wax), heat, and oxygen. When you blow gently on a fire that's starting, you're giving it more oxygen, which helps it burn better. But blowing too hard can blow the fire out! The woodcutter in the story blew on damp wood to help it burn.",

    "potato": "In the story, the woodcutter cooked potatoes in a pot over a fire. When potatoes are freshly cooked, they're very hot - maybe 80-90°C! That's too hot to eat safely. By blowing on the hot potato, the woodcutter's breath (37°C) and the moving air help cool it down so he can eat it without burning his mouth.",

    "winter": "Winter is the coldest season of the year. In winter, the temperature can drop very low - sometimes below 0°C! Your hands, feet, nose, and ears can get very cold and numb. In the story, it was winter and the woodcutter's hands were freezing, so he blowed his warm breath on them.",

    "hands": "Your hands can feel very cold in winter because they're far from your body's core where it's warmest. When your hands are cold, blowing on them helps because your breath is at body temperature (37°C), which is much warmer than frozen hands. The warm breath transfers heat to your cold hands!",

    "food": "We need to be careful with hot food! If food is too hot, it can burn your tongue or mouth. That's why people blow on hot food - to cool it down to a safe temperature before eating. Hot food might be 80°C when it first comes out of the pot, but we can comfortably eat food around 40-50°C.",

    "spectacles": "Spectacles (glasses) are what some people wear to see better. Many people blow on their spectacles before cleaning them. The warm, moist breath creates a thin layer of condensation that helps pick up dust and oils when wiped. It makes the glasses easier to clean!",

    "balloon": "Balloons are fun toys you inflate by blowing air into them! As you blow more and more air in, the balloon stretches and gets bigger. Some balloons can be very big if you blow a lot of air in. Balloons are used for parties, decorations, and even carrying things up into the sky (hot air balloons)!",

    "sound": "Sound is made when something vibrates (moves back and forth quickly). When you blow into a whistle or musical instrument, the air inside vibrates, creating sound. Different instruments make different sounds depending on their shape, size, and how you play them!",

    "djinn": "In the story, Mian Balishtiye thought the woodcutter might be a djinn (a magical being from stories) because he could blow hot and cold with the same breath! Of course, the woodcutter wasn't magical - it's just science! But to someone who doesn't understand temperature, it might seem like magic.",

    "experiment": "An experiment is when you try something to see what happens and learn from it. In this chapter, there are many experiments you can do - blow on your hands, breathe on a mirror, make a paper whistle, measure your breathing, create a paper snake. Experiments help us understand how things work!",

    "celsius": "Celsius (°C) is a way to measure temperature. Water freezes at 0°C and boils at 100°C. Your body temperature is about 37°C. A cold winter day might be 5°C. A hot summer day might be 40°C. It's named after Anders Celsius, a Swedish astronomer who invented this temperature scale."
};

// State management
let currentSection = 0;
let isPlaying = false;
let utterance = null;

// Initialize the AI Tutor
window.initializeBreathTutor = function() {
    const container = document.getElementById('tutor-container');

    container.innerHTML = `
        <div class="tutor-interface">
            <div class="tutor-narration">
                <h4>📚 Chapter Narration</h4>
                <div class="narration-controls">
                    <button id="prev-section" class="control-btn" onclick="previousSection()">⏮ Previous</button>
                    <button id="play-pause" class="control-btn primary" onclick="toggleNarration()">▶️ Play Section ${currentSection + 1}</button>
                    <button id="next-section" class="control-btn" onclick="nextSection()">⏭ Next</button>
                </div>
                <div class="section-info">
                    <h5 id="section-title">${chapterNarration[0].title}</h5>
                    <p id="section-text">${chapterNarration[0].text}</p>
                    <div class="progress-indicator">
                        Section <span id="current-section">1</span> of ${chapterNarration.length}
                    </div>
                </div>
            </div>

            <div class="tutor-qa">
                <h4>💬 Ask Questions</h4>
                <p>Ask me anything about breathing, temperature, air, or the story!</p>
                <div class="qa-interface">
                    <input type="text" id="question-input" placeholder="Type your question or use voice..." />
                    <button onclick="askQuestion()" class="ask-btn">Ask</button>
                    <button onclick="startVoiceQuestion()" class="voice-btn">🎤</button>
                </div>
                <div id="answer-container" class="answer-box"></div>

                <div class="suggested-questions">
                    <h5>💡 Try asking:</h5>
                    <button onclick="askPredefined('Why can breath be both hot and cold?')">Why can breath be both hot and cold?</button>
                    <button onclick="askPredefined('What is water vapor?')">What is water vapor?</button>
                    <button onclick="askPredefined('How does the paper snake work?')">How does the paper snake work?</button>
                    <button onclick="askPredefined('Why does breathing speed up after exercise?')">Why does breathing speed up after exercise?</button>
                    <button onclick="askPredefined('Who wrote this story?')">Who wrote this story?</button>
                </div>
            </div>
        </div>

        <style>
            .tutor-interface {
                display: grid;
                gap: 2rem;
            }

            .tutor-narration, .tutor-qa {
                background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
                padding: 2rem;
                border-radius: 12px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            }

            .tutor-narration h4, .tutor-qa h4 {
                color: #0284c7;
                margin-bottom: 1rem;
            }

            .narration-controls {
                display: flex;
                gap: 1rem;
                margin-bottom: 1.5rem;
                flex-wrap: wrap;
            }

            .control-btn {
                padding: 0.75rem 1.5rem;
                border: 2px solid #0284c7;
                background: white;
                color: #0284c7;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .control-btn:hover {
                background: #0284c7;
                color: white;
                transform: translateY(-2px);
            }

            .control-btn.primary {
                background: #0284c7;
                color: white;
            }

            .control-btn:disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }

            .section-info {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                margin-top: 1rem;
            }

            .section-info h5 {
                color: #0284c7;
                margin-bottom: 0.5rem;
            }

            .progress-indicator {
                margin-top: 1rem;
                padding-top: 1rem;
                border-top: 2px solid #bfdbfe;
                color: #0284c7;
                font-weight: 500;
            }

            .qa-interface {
                display: flex;
                gap: 0.5rem;
                margin: 1rem 0;
            }

            #question-input {
                flex: 1;
                padding: 0.75rem;
                border: 2px solid #0284c7;
                border-radius: 8px;
                font-size: 1rem;
            }

            .ask-btn, .voice-btn {
                padding: 0.75rem 1.5rem;
                background: #0284c7;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .ask-btn:hover, .voice-btn:hover {
                background: #0369a1;
                transform: scale(1.05);
            }

            .answer-box {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                margin-top: 1rem;
                min-height: 100px;
                border-left: 4px solid #0284c7;
            }

            .answer-box:empty::after {
                content: 'Your answer will appear here...';
                color: #9ca3af;
                font-style: italic;
            }

            .suggested-questions {
                margin-top: 1.5rem;
                padding-top: 1.5rem;
                border-top: 2px solid #bfdbfe;
            }

            .suggested-questions h5 {
                color: #0284c7;
                margin-bottom: 0.75rem;
            }

            .suggested-questions button {
                margin: 0.25rem;
                padding: 0.5rem 1rem;
                background: white;
                border: 2px solid #0284c7;
                color: #0284c7;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .suggested-questions button:hover {
                background: #0284c7;
                color: white;
            }
        </style>
    `;

    setupEventListeners();
};

function setupEventListeners() {
    document.getElementById('question-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            askQuestion();
        }
    });
}

// Narration controls
window.toggleNarration = function() {
    const button = document.getElementById('play-pause');

    if (isPlaying) {
        stopNarration();
        button.textContent = `▶️ Play Section ${currentSection + 1}`;
        isPlaying = false;
    } else {
        playNarration();
        button.textContent = '⏸ Pause';
        isPlaying = true;
    }
};

function playNarration() {
    const text = chapterNarration[currentSection].text;

    if ('speechSynthesis' in window) {
        utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;

        utterance.onend = () => {
            isPlaying = false;
            document.getElementById('play-pause').textContent = `▶️ Play Section ${currentSection + 1}`;
        };

        speechSynthesis.speak(utterance);
    }
}

function stopNarration() {
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
    }
}

window.previousSection = function() {
    if (currentSection > 0) {
        stopNarration();
        currentSection--;
        updateSectionDisplay();
    }
};

window.nextSection = function() {
    if (currentSection < chapterNarration.length - 1) {
        stopNarration();
        currentSection++;
        updateSectionDisplay();
    }
};

function updateSectionDisplay() {
    const section = chapterNarration[currentSection];
    document.getElementById('section-title').textContent = section.title;
    document.getElementById('section-text').textContent = section.text;
    document.getElementById('current-section').textContent = currentSection + 1;
    document.getElementById('play-pause').textContent = `▶️ Play Section ${currentSection + 1}`;
    isPlaying = false;

    document.getElementById('prev-section').disabled = currentSection === 0;
    document.getElementById('next-section').disabled = currentSection === chapterNarration.length - 1;
}

// Q&A functionality
window.askQuestion = function() {
    const input = document.getElementById('question-input');
    const question = input.value.trim();

    if (question) {
        const answer = findAnswer(question);
        displayAnswer(question, answer);
        input.value = '';
    }
};

window.askPredefined = function(question) {
    document.getElementById('question-input').value = question;
    askQuestion();
};

function findAnswer(question) {
    const lowerQuestion = question.toLowerCase();

    // Check for direct keyword matches
    for (const [keyword, answer] of Object.entries(knowledgeBase)) {
        if (lowerQuestion.includes(keyword)) {
            return answer;
        }
    }

    // Default response if no match found
    return "That's an interesting question! While I don't have specific information about that, I can tell you about breathing, temperature, hot and cold air, the paper snake experiment, Dr. Zakir Hussain's story, water vapor, heartbeat, or musical instruments. Try asking about any of these topics!";
}

function displayAnswer(question, answer) {
    const container = document.getElementById('answer-container');
    container.innerHTML = `
        <div class="qa-pair">
            <div style="color: #0284c7; font-weight: 600; margin-bottom: 0.5rem;">
                ❓ ${question}
            </div>
            <div style="color: #374151; line-height: 1.6;">
                💡 ${answer}
            </div>
        </div>
    `;

    // Speak the answer
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(answer);
        utterance.rate = 0.9;
        speechSynthesis.speak(utterance);
    }
}

// Voice input
window.startVoiceQuestion = function() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            document.getElementById('question-input').value = transcript;
            askQuestion();
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            alert('Could not recognize speech. Please try again or type your question.');
        };

        recognition.start();
        document.querySelector('.voice-btn').textContent = '🎤 Listening...';

        recognition.onend = () => {
            document.querySelector('.voice-btn').textContent = '🎤';
        };
    } else {
        alert('Voice recognition is not supported in your browser. Please type your question.');
    }
};
