/**
 * AI Tutor for "What if it Finishes...?" Chapter
 * Interactive guide for fuel conservation and sustainable energy
 */

const chapterNarration = [
    {
        section: 1,
        title: "Understanding Petroleum and Fuel",
        text: "Welcome to our exploration of fuel and energy! Have you ever wondered where the petrol for cars and buses comes from? Petroleum is an amazing natural resource that forms deep underground, sometimes more than 3 kilometers below the Earth's surface! But here's the incredible part - it takes lakhs of years, that means hundreds of thousands of years, for petroleum to form naturally. It comes from tiny plants and animals that lived in ancient seas millions of years ago. When they died and were buried under layers of rock and sand, over millions of years the heat and pressure transformed them into petroleum. This means once we use it all up, we won't get more for millions of years!"
    },
    {
        section: 2,
        title: "How We Use Petroleum Every Day",
        text: "Petroleum isn't just fuel for vehicles! It's used to make so many things we use every day. From petrol and diesel for vehicles, to LPG for cooking, to plastics for bottles and toys, to paints for coloring our homes, and even medicines! Look around your classroom right now - how many things can you spot that are made from petroleum? Maybe your plastic pen, the paint on the walls, or synthetic fabrics in your clothes. We depend on petroleum for thousands of products, which is why it's so important to use it wisely and not waste it."
    },
    {
        section: 3,
        title: "The Pollution Problem",
        text: "When vehicles burn petrol or diesel, they release harmful smoke and gases into the air. In big cities with thousands of vehicles, this creates thick smog that makes it hard to breathe, especially for children and elderly people. The smoke contains dangerous chemicals that can cause cough, asthma, and lung diseases. It also releases carbon dioxide, a gas that traps heat in Earth's atmosphere and contributes to climate change. Plus, all that traffic creates constant noise pollution. Have you noticed how much clearer the air looks in areas with less traffic?"
    },
    {
        section: 4,
        title: "Amazing Alternatives to Petrol and Diesel",
        text: "The good news is we have wonderful alternatives! Electric vehicles run on electricity with zero smoke - you can charge them at home just like a phone! CNG, or Compressed Natural Gas, burns much cleaner than petrol. Many buses and auto-rickshaws now use CNG. Some vehicles even use solar panels to generate electricity from sunlight - completely renewable! Scientists are also developing hydrogen fuel cells that produce only water as waste. And hybrid vehicles use both petrol and electricity, saving fuel and reducing pollution. The future of transportation is clean and green!"
    },
    {
        section: 5,
        title: "Cooking Fuels Across India",
        text: "Different families use different fuels for cooking. In cities, most people use LPG in cylinders, which burns cleanly. But in many villages, families still collect wood from forests or use upla - dried cow dung cakes. While these are renewable, burning them inside homes creates a lot of smoke, which can cause health problems, especially for women who cook. Over the years, more and more families have switched to cleaner fuels like LPG. In 1976, only 5% of homes used LPG, but by 1996, it increased to 25%! This is good news for health and the environment."
    },
    {
        section: 6,
        title: "How You Can Make a Difference",
        text: "Even as young students, you can help save fuel and protect our planet! Walk or cycle to nearby places instead of taking a vehicle - it's good exercise too! Use public transport like buses or metro instead of private cars. Encourage your family to carpool with neighbors. When your family is waiting in a vehicle, remind them to turn off the engine instead of keeping it running. Plant trees - they absorb carbon dioxide from the air. Use stairs instead of elevators. Reduce use of plastic products. Every small action counts! When millions of people make small changes, together we create a big difference for our planet's future!"
    }
];

const knowledgeBase = {
    "petroleum": "Petroleum is a natural fuel formed from ancient plants and animals that lived millions of years ago. It's found deep underground, sometimes more than 3 kilometers below the surface. It takes lakhs of years to form naturally, which is why we call it a non-renewable resource.",

    "oil": "Oil is another name for petroleum. It forms from tiny organisms that lived in ancient seas. When they died, they were buried under layers of sand and rock. Over millions of years, heat and pressure transformed them into the black liquid we call petroleum or crude oil.",

    "fuel": "Fuel is anything that can be burned to produce energy. Petrol, diesel, coal, wood, and natural gas are all fuels. We use fuels to run vehicles, cook food, heat homes, and generate electricity. The challenge is that many fuels we use today will eventually run out.",

    "petrol": "Petrol, also called gasoline, is made from petroleum. It's the fuel used in most cars, motorcycles, and scooters. When petrol burns in an engine, it releases energy that makes the vehicle move, but it also releases harmful gases into the air.",

    "diesel": "Diesel is another fuel made from petroleum. It's used in buses, trucks, trains, and some cars. Diesel engines are more fuel-efficient than petrol engines, but they produce more smoke and particulate matter that can harm our lungs.",

    "cng": "CNG stands for Compressed Natural Gas. It's a much cleaner alternative to petrol and diesel. When CNG burns, it produces less pollution. Many buses, auto-rickshaws, and some cars now run on CNG. You can recognize CNG vehicles by the green sticker they often have.",

    "lpg": "LPG stands for Liquefied Petroleum Gas. It's the cooking gas many families use in their homes. It comes in cylinders and burns cleanly without creating smoke. LPG is much better for cooking than wood or coal because it doesn't produce indoor smoke that can harm health.",

    "pollution": "Pollution happens when harmful substances are released into the air, water, or soil. Vehicle smoke causes air pollution with dangerous chemicals like carbon monoxide and particulate matter. This makes it hard to breathe and can cause serious health problems like asthma and lung diseases.",

    "smoke": "The smoke from vehicles contains many harmful chemicals including carbon monoxide, nitrogen oxides, and tiny particles. These can damage our lungs and heart. In cities with lots of traffic, the smoke creates a thick haze called smog that reduces visibility and makes breathing difficult.",

    "renewable": "Renewable resources are things that can be naturally replaced or replenished. Solar energy, wind energy, water power, and biomass are all renewable. Once we use sunlight to generate electricity, more sunlight will come tomorrow! That's why renewable energy is the future.",

    "non-renewable": "Non-renewable resources cannot be replaced once used up, or they take millions of years to form again. Petroleum, coal, and natural gas are non-renewable because they took millions of years to form. Once we use them all, they're gone forever!",

    "electric vehicle": "Electric vehicles, or EVs, run on electricity stored in batteries. They produce zero smoke or pollution while driving! You can charge them at home or at charging stations, just like charging your phone. Many countries are switching to electric vehicles to reduce pollution.",

    "solar": "Solar energy comes from the Sun. We can use solar panels to capture sunlight and convert it into electricity. This electricity can power homes, buildings, and even vehicles! Solar energy is completely renewable and produces no pollution. The Sun will keep shining for billions of years!",

    "conservation": "Conservation means using resources carefully and not wasting them. Fuel conservation involves using less fuel by walking instead of driving for short distances, using public transport, turning off engines when not moving, and choosing fuel-efficient vehicles. Every liter of fuel we save makes a difference!",

    "save": "We can save fuel in many ways! Walk or cycle to nearby places. Use buses or metro instead of cars. Carpool with friends and neighbors. Turn off vehicle engines when waiting instead of letting them idle. Use energy-efficient appliances. Plant trees. Every action helps!",

    "climate change": "Climate change is the long-term change in Earth's temperature and weather patterns. When we burn fuels like petrol and diesel, they release carbon dioxide gas. This gas traps heat in the atmosphere, making Earth warmer. This causes ice to melt, sea levels to rise, and weather patterns to change.",

    "carbon dioxide": "Carbon dioxide, or CO2, is a gas released when we burn fuels. While plants need some CO2 to grow, too much CO2 in the atmosphere traps heat and causes global warming. Trees help by absorbing CO2, which is why planting trees is so important!",

    "trees": "Trees are amazing! They absorb carbon dioxide from the air and release oxygen that we breathe. A single large tree can absorb as much as 22 kilograms of CO2 per year! Planting trees helps fight climate change and reduces pollution. Plus, they provide shade and homes for birds and animals.",

    "price": "Fuel prices keep increasing because petroleum is becoming harder to find and extract. In 2002, petrol cost around ₹30-35 per liter in India. By 2017, it had more than doubled to ₹70-75 per liter! As petroleum becomes scarcer, prices will continue to rise.",

    "traffic": "Traffic happens when too many vehicles are on the road at the same time. It wastes fuel because vehicles keep their engines running while standing still. It creates more pollution and noise. Using public transport, carpooling, and better city planning can help reduce traffic.",

    "bus": "Buses are a great example of efficient public transport! One bus can carry 40-50 people. If all those people traveled in separate cars, we would need 30-40 cars! So buses save fuel, reduce traffic, and cause less pollution per person. CNG buses are even cleaner!",

    "walk": "Walking is the most environmentally friendly way to travel! It uses no fuel, creates no pollution, and is great exercise for your body. For short distances like going to a nearby shop or friend's house, walking is perfect. It's free, healthy, and helps our planet!",

    "cycle": "Cycling is another wonderful way to travel! It uses no fuel, creates no pollution, and keeps you fit and healthy. Many cities around the world are building special cycle lanes to make cycling safer. A bicycle is much more efficient than a car for short trips.",

    "plastic": "Plastic is made from petroleum! That plastic water bottle, shopping bag, or toy all came from petroleum. We use so much plastic that it's become a huge problem because plastic doesn't decompose naturally. It stays in the environment for hundreds of years. Reducing plastic use helps conserve petroleum.",

    "wood": "Wood comes from trees and has been used as fuel for cooking for thousands of years. Many village families in India still use wood for cooking. While wood is renewable if we plant new trees, burning it creates smoke that can harm health when done indoors. It also leads to deforestation if not managed sustainably.",

    "upla": "Upla are dried cow dung cakes used as fuel for cooking in many Indian villages. While upla is renewable and free, burning it indoors creates a lot of smoke that can cause respiratory problems, especially for women and children. Cleaner alternatives like LPG are healthier.",

    "kerosene": "Kerosene is a fuel made from petroleum. It's used for lighting lamps and for cooking in some homes. However, kerosene produces smoke when burned and can be dangerous if not handled carefully. Many families have switched from kerosene to LPG for cooking.",

    "hydrogen": "Hydrogen is the most abundant element in the universe! Scientists are developing hydrogen fuel cells that can power vehicles. The amazing thing is that when hydrogen burns, it produces only water - no smoke, no pollution! Hydrogen fuel is still being developed but could be the future of clean transportation.",

    "future": "The future of energy looks bright and clean! We're moving towards renewable energy sources like solar, wind, and water. Electric vehicles are becoming more common and affordable. Scientists are developing new technologies like hydrogen fuel cells and better batteries. The choices we make today will determine what kind of world we live in tomorrow!",

    "help": "You can help in so many ways! Walk or cycle when possible. Use public transport. Turn off lights and fans when not needed. Plant trees. Reduce use of plastic. Encourage your family to consider cleaner vehicles. Remember, every small action counts! When millions of people make small changes, together we make a huge difference!"
};

// State management
let currentSection = 0;
let isPlaying = false;
let utterance = null;

// Initialize the AI Tutor
window.initializeFuelTutor = function() {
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
                <p>Ask me anything about fuel conservation, petroleum, pollution, or renewable energy!</p>
                <div class="qa-interface">
                    <input type="text" id="question-input" placeholder="Type your question or use voice..." />
                    <button onclick="askQuestion()" class="ask-btn">Ask</button>
                    <button onclick="startVoiceQuestion()" class="voice-btn">🎤</button>
                </div>
                <div id="answer-container" class="answer-box"></div>

                <div class="suggested-questions">
                    <h5>💡 Try asking:</h5>
                    <button onclick="askPredefined('What is petroleum?')">What is petroleum?</button>
                    <button onclick="askPredefined('How can I save fuel?')">How can I save fuel?</button>
                    <button onclick="askPredefined('What is CNG?')">What is CNG?</button>
                    <button onclick="askPredefined('Why plant trees?')">Why plant trees?</button>
                    <button onclick="askPredefined('What is pollution?')">What is pollution?</button>
                </div>
            </div>
        </div>

        <style>
            .tutor-interface {
                display: grid;
                gap: 2rem;
            }

            .tutor-narration, .tutor-qa {
                background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
                padding: 2rem;
                border-radius: 12px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            }

            .tutor-narration h4, .tutor-qa h4 {
                color: #047857;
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
                border: 2px solid #047857;
                background: white;
                color: #047857;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .control-btn:hover {
                background: #047857;
                color: white;
                transform: translateY(-2px);
            }

            .control-btn.primary {
                background: #047857;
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
                color: #047857;
                margin-bottom: 0.5rem;
            }

            .progress-indicator {
                margin-top: 1rem;
                padding-top: 1rem;
                border-top: 2px solid #d1fae5;
                color: #047857;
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
                border: 2px solid #047857;
                border-radius: 8px;
                font-size: 1rem;
            }

            .ask-btn, .voice-btn {
                padding: 0.75rem 1.5rem;
                background: #047857;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .ask-btn:hover, .voice-btn:hover {
                background: #065f46;
                transform: scale(1.05);
            }

            .answer-box {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                margin-top: 1rem;
                min-height: 100px;
                border-left: 4px solid #047857;
            }

            .answer-box:empty::after {
                content: 'Your answer will appear here...';
                color: #9ca3af;
                font-style: italic;
            }

            .suggested-questions {
                margin-top: 1.5rem;
                padding-top: 1.5rem;
                border-top: 2px solid #d1fae5;
            }

            .suggested-questions h5 {
                color: #047857;
                margin-bottom: 0.75rem;
            }

            .suggested-questions button {
                margin: 0.25rem;
                padding: 0.5rem 1rem;
                background: white;
                border: 2px solid #047857;
                color: #047857;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .suggested-questions button:hover {
                background: #047857;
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
    return "That's an interesting question! While I don't have specific information about that, I can tell you about petroleum formation, fuel conservation, pollution, renewable energy, or how you can help save fuel. Try asking about any of these topics!";
}

function displayAnswer(question, answer) {
    const container = document.getElementById('answer-container');
    container.innerHTML = `
        <div class="qa-pair">
            <div style="color: #047857; font-weight: 600; margin-bottom: 0.5rem;">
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
