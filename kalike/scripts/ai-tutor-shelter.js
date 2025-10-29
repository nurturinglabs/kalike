/**
 * AI Tutor for "A Shelter so High!" Chapter
 * Interactive guide for houses, climate adaptation, and Ladakh
 */

const chapterNarration = [
    {
        section: 1,
        title: "Gaurav Jani's Amazing Journey",
        text: "Welcome to an amazing adventure across India! Meet Gaurav Jani and his motorcycle called 'Loner'. Together they traveled from Mumbai all the way to the highest roads in India - in Ladakh! The journey took two months. Imagine riding a motorcycle through different states, seeing how cities change to villages, and villages change to mountains. Gaurav packed everything he needed on his motorcycle - a small tent, sleeping bag, warm clothes, food, camera, and extra petrol. He traveled 1400 kilometers from Mumbai to Delhi in just three days! But the real adventure was ahead - the journey to the cold desert of Ladakh."
    },
    {
        section: 2,
        title: "Leh and the Cold Desert",
        text: "When Gaurav reached Leh in Ladakh, he discovered something amazing - a cold desert! Yes, deserts can be cold too! Ladakh is high up in the mountains with very little rainfall, just like hot deserts. But instead of heat, there's extreme cold with snow-capped mountains all around. Children in Leh welcomed Gaurav saying 'jule, jule' which means 'welcome' in their language. They were so excited to see his motorcycle! Gaurav stayed with a boy named Tashi and learned how houses in Leh are specially built to protect people from the freezing cold."
    },
    {
        section: 3,
        title: "Special Houses in Leh",
        text: "Tashi's house was built in a very clever way! The walls were made of thick stones coated with mud and lime to keep the cold out. The ground floor had no windows and was used for keeping animals and storing things. In extreme winters, the family even moves to the ground floor because it's warmer there! The first floor is where they live, with wooden floors and ceilings that trap warmth. The flat roof is super important - in summer, they dry fruits, vegetables, chillies, corn, and even cow dung cakes on the roof to store for winter when fresh food isn't available. Every part of the house has a purpose!"
    },
    {
        section: 4,
        title: "Journey to 5000 Meters High",
        text: "Gaurav rode even higher to Changthang, at almost 5000 meters altitude! That's so high that it becomes difficult to breathe normally because there's less oxygen in the air. Gaurav had a headache and felt weak at first, but slowly his body adjusted. For days, he traveled through areas with no people, no petrol pumps, no mechanics - just beautiful blue sky and lakes. Then he saw tents in the distance and met the Changpa people - a tribe living on top of the world!"
    },
    {
        section: 5,
        title: "The Changpa Tribe and Their Goats",
        text: "The Changpa are special people - only about 5000 of them exist! They're always moving from place to place with their goats and sheep. This is called nomadic life. These aren't ordinary goats - they produce the world-famous pashmina wool! The Changpas get everything from their animals - milk, meat, skin for tents, and wool for clothes. The more animals a family has, the richer they are. They graze their goats at very high, cold places so the goats grow softer, thicker fur. They live in such difficult conditions because that's where their special goats can survive."
    },
    {
        section: 6,
        title: "The Amazing Pashmina and the Rebo Tent",
        text: "Did you know that one pashmina shawl is as warm as six sweaters? The wool comes from goats living at 5000 meters where temperatures drop to minus 40 degrees! The goat's hair is so fine that six of these hairs would be as thick as one of your hairs! It takes 250 hours of hand weaving to make one plain pashmina shawl. The Changpas live in cone-shaped tents called Rebo made from yak hair. The design is over 1000 years old! It's big enough to stand in and has two wooden poles holding it up. The tent protects them from winds blowing at 70 kilometers per hour!"
    },
    {
        section: 7,
        title: "Beautiful Houses of Srinagar",
        text: "When Gaurav reached Srinagar, he was amazed by the variety of houses! Some houses are on mountains, some are actually on water! There are houseboats on Dal Lake that are 80 feet long - like floating homes! Some families live in boats called 'donga' on the lake and Jhelum river. Old houses have beautiful wooden carvings called 'khatamband' on ceilings that look like jigsaw puzzles. There are special windows called 'dab' that come out of the wall - perfect for sitting and enjoying the view! In villages, houses have sloping roofs so snow slides off easily. Every house is adapted to its environment!"
    }
];

const knowledgeBase = {
    "ladakh": "Ladakh is a region in the northernmost part of India, located at very high altitude in the Himalayas. It's called a 'cold desert' because it gets very little rainfall like a desert, but instead of being hot, it's extremely cold with temperatures dropping many degrees below zero. It has beautiful snow-capped mountains and clear blue skies.",

    "cold desert": "A cold desert is a desert that is cold instead of hot! Ladakh is a cold desert - it gets very little rainfall just like hot sandy deserts, but the temperature is freezing cold. There are high mountains covered with snow and the ground is cold and flat. Not all deserts are hot and sandy!",

    "leh": "Leh is the main town in Ladakh. It has beautiful white houses built specially to protect people from extreme cold. The houses have thick stone walls, flat roofs for drying food, and ground floors for animals. People in Leh say 'jule' which means 'welcome'!",

    "changpa": "The Changpa are a nomadic tribe living in the high mountains of Ladakh. Only about 5000 Changpa people exist. They're always moving from place to place with their goats and sheep. They live in tents called Rebo and their goats produce the world-famous pashmina wool. They live at very high, cold altitudes because that's where their special goats can survive.",

    "nomadic": "Nomadic means always moving from place to place instead of living in one permanent home. The Changpa tribe is nomadic - they pack up their belongings on horses and yaks, move to a new grazing area, and set up their tents there. It takes them only 2.5 hours to pack everything and move! They do this to find good grazing land for their goats.",

    "pashmina": "Pashmina is the world's finest, softest, and warmest wool! It comes from special goats that live at 5000 meters altitude in extreme cold. One pashmina shawl is as warm as SIX sweaters! The goat's hair is so fine that six pashmina hairs equal one of your hairs. It cannot be woven by machines - skilled weavers in Kashmir make pashmina shawls by hand, taking 250 hours for one plain shawl!",

    "rebo": "Rebo is the cone-shaped tent that Changpa people live in. It's made from yak hair woven into strips and stitched together. The tent is held up by two wooden poles inside and tied with nine sticks outside. The design is more than 1000 years old! The tent is as big as a room and has an opening at the top to let smoke out. It's strong enough to protect from winds blowing at 70 km per hour!",

    "altitude": "Altitude means the height above sea level. As you go higher up mountains, the altitude increases. At high altitudes like Changthang (5000 meters), there is less oxygen in the air. This makes it difficult to breathe normally. People can get headaches and feel weak until their bodies adjust. At very high altitudes, some people need oxygen cylinders.",

    "breathing": "At high altitudes, the air has less oxygen. Our bodies need oxygen to work properly. When we suddenly go to very high places, we might get headaches, feel tired, and find it hard to breathe. Gaurav Jani experienced this at 5000 meters in Changthang. Slowly our bodies adjust and we get used to breathing in thinner air.",

    "tashi": "Tashi is a boy in Leh who invited Gaurav to his home. Tashi's house has two floors - the ground floor for animals and storage, and the first floor where the family lives. The house is made of stones with thick walls to protect from cold. Tashi explained how the flat roof is used to dry fruits and vegetables in summer to store for winter.",

    "house": "Houses are built differently in different regions based on climate, available materials, and people's needs. In cold Ladakh, houses have thick stone walls and flat roofs. In snowy Kashmir, houses have sloping roofs so snow slides off. In cities like Mumbai, houses are made of cement and bricks. Traditional houses are specially designed to suit their environment!",

    "climate": "Climate is the usual weather pattern of a place over many years. Houses are built to match the climate. Cold places need thick walls and no windows to keep warmth in. Rainy and snowy places need sloping roofs so water slides off. Hot places need ventilation and shade. That's why houses look different in different parts of India!",

    "roof": "Roofs can be flat or sloping depending on the climate. In Leh, roofs are flat and used for drying and storing food. In Kashmir villages, roofs are sloping so snow slides off easily. If snow collected on flat roofs, it would become too heavy and could damage the house!",

    "srinagar": "Srinagar is the beautiful capital city of Jammu and Kashmir. It has amazing variety in houses - some on mountains, some on water! There are houseboats on Dal Lake, boats called 'donga' where families live, old houses with beautiful wooden carvings, and special windows called 'dab'. Every house has its own special design!",

    "houseboat": "Houseboats are boats designed to be used as homes! In Srinagar, tourists love staying in houseboats on Dal Lake. These boats can be 80 feet long and 8-9 feet wide. Inside they have different rooms just like a regular house. The ceilings often have beautiful wood carvings called 'khatamband'.",

    "donga": "Donga is a boat on Dal Lake and Jhelum river in Srinagar where families actually live! From inside, it's just like a house with different rooms. Many families in Srinagar make their homes on these boats on the water.",

    "kashmir": "Kashmir is a region known for its natural beauty and unique houses. Villages have houses with sloping roofs made of stones and wood. Old houses have beautiful arches called 'mehraab' on doors and windows. There's special wood carving called 'khatamband' that looks like jigsaw puzzles. Some houses even have special windows called 'dab' that come out of the wall!",

    "stones": "Stones are commonly used for building houses in Leh and Kashmir because stones are easily available in mountain areas. Stones are stacked one on top of another to make walls, then coated with mud and lime. Stone walls are very strong and in cold areas, thick stone walls help keep houses warm by preventing cold air from coming in.",

    "walls": "In Leh, walls are made very thick with stones and coated with mud and lime. This thick coating acts like insulation - it keeps cold air out and warm air in. The thicker the walls, the warmer the house stays in extreme cold. In contrast, houses in hot areas might have thinner walls with more windows for air flow.",

    "animals": "The Changpa people depend completely on their goats and sheep. They get milk, meat, skin for making tents, and wool for clothes. The more animals a family has, the richer they are. In Leh, people also keep animals on the ground floor of their houses. In winter, the animals' body heat helps warm the house!",

    "goat": "The Changpa raise special goats that produce pashmina wool. These goats live at very high, cold altitudes (5000 meters) where temperatures drop to -40°C. In extreme cold, the goats grow a coat of very fine, soft, warm hair. In summer, they shed some of this hair. This is collected and woven into expensive pashmina shawls.",

    "winter": "Winters in Ladakh are extremely harsh. Temperature drops many degrees below zero (-40°C in some areas). Winds blow at 70 km per hour. That's why houses have thick walls, wooden floors and ceilings, and sometimes no windows on the ground floor. Families dry and store food in summer to eat during winter when fresh food isn't available.",

    "summer": "Summer in Ladakh is the time when people prepare for winter! They dry fruits, vegetables, chillies, pumpkins, corn, and cow dung cakes on flat roofs. These are stored to eat and use during winter. The goats also shed their thick winter coat in summer, and this hair is collected for making pashmina.",

    "food": "In Ladakh, fresh fruits and vegetables aren't available in winter because of extreme cold. So families dry and preserve food during summer. Tashi's family dries fruits, vegetables, chillies, pumpkins, and corn on their flat roof and stores them for winter. This is why the roof is the most important part of the house!",

    "tent": "Gaurav carried a small nylon tent for his journey that he could just barely fit in to sleep. But the Changpa's Rebo tent is much bigger - as big as a room! It's made from yak hair which is warm and strong. The tent can be packed up in 2.5 hours and set up at a new place. It's designed to withstand strong winds and protect from freezing cold.",

    "motorcycle": "Gaurav's motorcycle is called 'Loner', but Loner is never lonely because Gaurav and his motorcycle are always together! They traveled from Mumbai through Maharashtra, Gujarat, Rajasthan, Delhi, Manali, and all the way to Ladakh. Gaurav had to carry everything he needed on the motorcycle - tent, clothes, food, camera, and extra petrol.",

    "journey": "Gaurav's journey took about two months! He covered 1400 km from Mumbai to Delhi in three days, passing through small villages and towns. From Delhi he went to Manali, then through difficult mountain roads to reach Leh, and even higher to Changthang at 5000 meters. He returned via Srinagar, seeing amazing different types of houses everywhere.",

    "mumbai": "Mumbai is where Gaurav started his journey. It's a busy, crowded, noisy city with houses made of cement, bricks, glass, and steel. Gaurav was tired of seeing these similar houses and wanted to travel to see different types of houses - wooden houses with sloping roofs in mountains and traditional houses adapted to their environment.",

    "different": "India has amazing diversity in houses! In Leh, houses have thick walls and flat roofs for cold desert climate. In Kashmir villages, houses have sloping roofs for snow. In Srinagar, some houses are on water! Some people live in tents that can move. In cities, houses are made of cement and bricks. Each house type suits its environment and people's needs.",

    "material": "Houses are made from materials available nearby. In mountains, there are lots of stones and trees, so houses are made of stone and wood. In cities, cement and bricks are easily available. The Changpas use yak hair for tents because they raise yaks. Using local materials is practical and cheaper!",

    "warm": "To stay warm in extreme cold, houses in Ladakh have several special features: thick stone walls coated with mud act as insulation, wooden floors and ceilings trap heat, ground floor has no windows so cold air can't enter, and sometimes the family moves to the ground floor in extreme cold because animals' body heat warms that area. Every design element helps keep people warm!",

    "cold": "Ladakh experiences extreme cold with temperatures dropping below -40°C in some areas. This is why houses are specially designed with thick walls, wooden insulation, and minimal windows. The Changpa's Rebo tents are made from warm yak hair. Everything about shelter in cold places is designed to protect people from freezing temperatures and strong cold winds."
};

// State management
let currentSection = 0;
let isPlaying = false;
let utterance = null;

// Initialize the AI Tutor
window.initializeShelterTutor = function() {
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
                <p>Ask me anything about houses, Ladakh, Changpa tribe, or climate adaptation!</p>
                <div class="qa-interface">
                    <input type="text" id="question-input" placeholder="Type your question or use voice..." />
                    <button onclick="askQuestion()" class="ask-btn">Ask</button>
                    <button onclick="startVoiceQuestion()" class="voice-btn">🎤</button>
                </div>
                <div id="answer-container" class="answer-box"></div>

                <div class="suggested-questions">
                    <h5>💡 Try asking:</h5>
                    <button onclick="askPredefined('What is a cold desert?')">What is a cold desert?</button>
                    <button onclick="askPredefined('Who are the Changpa?')">Who are the Changpa?</button>
                    <button onclick="askPredefined('What is pashmina?')">What is pashmina?</button>
                    <button onclick="askPredefined('Why are roofs flat in Leh?')">Why are roofs flat in Leh?</button>
                    <button onclick="askPredefined('What is a Rebo tent?')">What is a Rebo tent?</button>
                </div>
            </div>
        </div>

        <style>
            .tutor-interface {
                display: grid;
                gap: 2rem;
            }

            .tutor-narration, .tutor-qa {
                background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%);
                padding: 2rem;
                border-radius: 12px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            }

            .tutor-narration h4, .tutor-qa h4 {
                color: #7c3aed;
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
                border: 2px solid #7c3aed;
                background: white;
                color: #7c3aed;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .control-btn:hover {
                background: #7c3aed;
                color: white;
                transform: translateY(-2px);
            }

            .control-btn.primary {
                background: #7c3aed;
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
                color: #7c3aed;
                margin-bottom: 0.5rem;
            }

            .progress-indicator {
                margin-top: 1rem;
                padding-top: 1rem;
                border-top: 2px solid #f3e8ff;
                color: #7c3aed;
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
                border: 2px solid #7c3aed;
                border-radius: 8px;
                font-size: 1rem;
            }

            .ask-btn, .voice-btn {
                padding: 0.75rem 1.5rem;
                background: #7c3aed;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .ask-btn:hover, .voice-btn:hover {
                background: #5b21b6;
                transform: scale(1.05);
            }

            .answer-box {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                margin-top: 1rem;
                min-height: 100px;
                border-left: 4px solid #7c3aed;
            }

            .answer-box:empty::after {
                content: 'Your answer will appear here...';
                color: #9ca3af;
                font-style: italic;
            }

            .suggested-questions {
                margin-top: 1.5rem;
                padding-top: 1.5rem;
                border-top: 2px solid #f3e8ff;
            }

            .suggested-questions h5 {
                color: #7c3aed;
                margin-bottom: 0.75rem;
            }

            .suggested-questions button {
                margin: 0.25rem;
                padding: 0.5rem 1rem;
                background: white;
                border: 2px solid #7c3aed;
                color: #7c3aed;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .suggested-questions button:hover {
                background: #7c3aed;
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
    return "That's an interesting question! While I don't have specific information about that, I can tell you about Ladakh, the Changpa tribe, different types of houses, climate adaptation, pashmina wool, or the Rebo tent. Try asking about any of these topics!";
}

function displayAnswer(question, answer) {
    const container = document.getElementById('answer-container');
    container.innerHTML = `
        <div class="qa-pair">
            <div style="color: #7c3aed; font-weight: 600; margin-bottom: 0.5rem;">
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
