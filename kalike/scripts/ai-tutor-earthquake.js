/**
 * AI Tutor for "When the Earth Shook!" Chapter
 * Interactive guide for earthquakes, safety, and disaster preparedness
 */

const chapterNarration = [
    {
        section: 1,
        title: "Jasma's Terrifying Experience",
        text: "Meet Jasma, an 11-year-old girl from Jaspar village in Kutch, Gujarat. On January 26, 2001, Republic Day, something terrible happened that changed her life forever. While celebrating with her family and friends, suddenly the ground started shaking violently. It was an earthquake! Jasma's house collapsed. She was trapped under heavy debris - bricks, wood, and broken walls. She screamed for help but couldn't move. Her leg was badly hurt and bleeding. The earthquake lasted only a few minutes, but it felt like forever. When the shaking finally stopped, Jasma saw destruction everywhere. Her beautiful village was now just broken pieces. Many people were hurt, and sadly, some had died. This was one of the most devastating earthquakes in India's history."
    },
    {
        section: 2,
        title: "Understanding Earthquakes",
        text: "What exactly is an earthquake? It's when the ground suddenly shakes and trembles. The Earth's surface is not one solid piece - it's made of huge rocky plates that slowly move. Sometimes these plates get stuck against each other, and when they suddenly slip, energy is released. This energy travels through the ground as waves, making everything shake. The Bhuj earthquake on January 26, 2001 happened at 8:46 in the morning. It was extremely powerful! The shaking was so strong that buildings collapsed, roads cracked open, and entire villages were destroyed. Scientists measure earthquakes using special instruments. This particular earthquake was one of the strongest ever recorded in India."
    },
    {
        section: 3,
        title: "The Immediate Aftermath",
        text: "When Jasma was finally pulled out from the rubble, she saw heartbreaking scenes. Her village looked completely different - houses had collapsed into piles of broken bricks and stones. The school where she studied was destroyed. The temple where they celebrated that morning was damaged. Dust filled the air. People were crying, calling out names of loved ones. Some were injured and bleeding. Others were in shock, unable to believe what had happened. Electricity was gone. Water pipes were broken. Roads were blocked with debris. The joyful celebration of Republic Day had turned into the worst day of their lives. Jasma and her family, like many others, had to spend the night outside in the open, afraid to go near any building."
    },
    {
        section: 4,
        title: "Help Arrives",
        text: "But something beautiful happened in the midst of tragedy. Even though everyone had lost something, people helped each other. Motabapu, the village sarpanch, shared his food and water with everyone, even though his own family was suffering. Soon, help started coming from cities. Trucks arrived carrying food packets, bottles of water, medicines, and clothes. Doctors came to treat the injured. Volunteers helped search for people trapped under collapsed buildings. The army arrived with tents so families had somewhere safe to sleep. People from all over India sent supplies. This showed Jasma something important - in times of disaster, humanity comes together. Strangers became helpers. Everyone worked together to survive and rebuild."
    },
    {
        section: 5,
        title: "Rebuilding with Knowledge",
        text: "After the earthquake, scientists, engineers, and architects came to help rebuild the villages. But this time, they didn't just rebuild the same way. They used special knowledge to build earthquake-safe houses! The new houses had stronger foundations that go deep into the ground. The walls were reinforced with steel rods and special cement mixtures. The roofs were designed to be lighter so they wouldn't cause as much damage if they fell. Buildings were constructed with flexible joints that could move slightly during earthquakes without breaking. Wide spaces were left between buildings so they wouldn't crash into each other during shaking. The rebuilding took years, but the new village was much safer than before."
    },
    {
        section: 6,
        title: "Earthquake Safety - What to Do",
        text: "Jasma learned important safety rules from the volunteers and teachers. During an earthquake: If you're indoors, immediately DROP to the ground, take COVER under a strong table or desk, and HOLD ON until the shaking stops. This is called Drop, Cover, and Hold On. Stay away from windows, mirrors, and heavy objects that could fall. Do NOT run outside during shaking - falling debris is dangerous. Do NOT use elevators - use stairs only. If you're outside, move away from buildings, trees, and power lines. Go to an open space. If you're in a vehicle, stop safely and stay inside until shaking stops. After the earthquake stops, check for injuries, turn off gas if you smell it, and move to a safe open area. These rules can save your life!"
    },
    {
        section: 7,
        title: "The Importance of Community",
        text: "Jasma realized something powerful through this experience. During disasters, community is everything. When her house collapsed, neighbors helped dig her out. When they had no food, Motabapu shared what he had. When they were scared, they comforted each other. When rebuilding seemed impossible, people from far away cities sent help. The earthquake took away many things, but it also showed the strength of people working together. Jasma learned that in difficult times, being kind, sharing what you have, and helping others is what makes us truly human. Her village became stronger not just because of better buildings, but because people learned to support each other. This lesson stayed with Jasma forever."
    },
    {
        section: 8,
        title: "Other Natural Disasters in India",
        text: "Earthquakes are not the only natural disasters. India experiences many types: Floods happen when rivers overflow during heavy monsoon rains, submerging villages and cities. Cyclones are powerful storms with strong winds and heavy rain that affect coastal areas. Droughts occur when there's no rain for long periods, causing water scarcity and crop failure. Landslides happen in mountain areas when heavy rain makes soil slip down slopes. Tsunamis are huge ocean waves caused by underwater earthquakes. Each disaster is different, but all require preparation and community response. Understanding these disasters helps us be ready and stay safe."
    },
    {
        section: 9,
        title: "Being Prepared for Emergencies",
        text: "Jasma's family now keeps an emergency kit ready at home. Every family should have one! It should contain: Drinking water for at least three days, non-perishable food like biscuits and dry snacks, a first-aid box with bandages, medicines, and antiseptic, a flashlight with extra batteries, a battery-powered radio to hear news, important phone numbers written on paper, some cash in case ATMs don't work, copies of important documents in a waterproof bag, a whistle to signal for help, warm clothes and blankets. They also decided on a meeting point where the family would gather if separated during a disaster. Being prepared doesn't stop disasters, but it helps you survive and recover faster."
    },
    {
        section: 10,
        title: "How We Can Help Others",
        text: "When disasters strike, we can all help. If you're safe and others are affected: Donate essential supplies like food, water, clothes, and medicines to relief organizations. Don't send old or unusable items - they create more problems. Volunteer your time if you're old enough and trained. Spread correct information and avoid rumors that create panic. Follow instructions from authorities and emergency services. Don't crowd disaster areas - let rescue workers do their job. If you have extra space, you can temporarily shelter affected families. Donate blood if needed. Help children who are traumatized by being kind and patient. Even small actions matter. Remember, today you help someone, tomorrow someone might help you. Humanity becomes stronger when we care for each other."
    }
];

const knowledgeBase = {
    "earthquake": "An earthquake is when the ground suddenly shakes and trembles. It happens because the Earth's surface is made of huge rocky plates that slowly move. When these plates get stuck and then suddenly slip, energy is released as waves that travel through the ground, making everything shake. Earthquakes can be small and barely noticeable, or very powerful and destructive like the Bhuj earthquake.",

    "bhuj": "The Bhuj earthquake happened on January 26, 2001 (Republic Day) at 8:46 AM in Gujarat, India. It was one of the most devastating earthquakes in India's history. The earthquake was extremely powerful and destroyed entire villages and towns. Thousands of people died, many were injured, and hundreds of thousands of buildings collapsed. The city of Bhuj and surrounding areas in Kutch district were worst affected.",

    "jasma": "Jasma is an 11-year-old girl from Jaspar village in Kutch, Gujarat. She experienced the devastating Bhuj earthquake on January 26, 2001. Her house collapsed during the earthquake and she was trapped under the debris with her leg badly hurt. Through this terrifying experience, she learned about the importance of community, helping others, and being prepared for disasters.",

    "kutch": "Kutch is a district in Gujarat, India. It experienced a massive earthquake on January 26, 2001. Many villages in Kutch, including Jasma's village Jaspar, were completely destroyed. The earthquake killed thousands of people and left many more homeless. After the disaster, the area was rebuilt with earthquake-resistant buildings.",

    "collapse": "During the Bhuj earthquake, thousands of buildings collapsed. When the ground shakes violently, buildings that are not designed to withstand earthquakes can break apart and fall down. Walls crack, roofs fall, and entire structures crumble into piles of broken bricks, concrete, and wood. Many people were trapped under collapsed buildings. That's why building earthquake-safe structures is so important.",

    "trapped": "When buildings collapse during earthquakes, people can get trapped under heavy debris - bricks, concrete slabs, wooden beams, and furniture. Jasma was trapped under her collapsed house. Being trapped is very dangerous and scary. Rescue workers use special equipment and trained dogs to find trapped people. Time is critical - the faster someone is found and rescued, the better their chances of survival.",

    "rescue": "After the Bhuj earthquake, rescue operations began immediately. The army, disaster response teams, volunteers, and local people worked together to rescue those trapped under collapsed buildings. They used their hands, tools, and sometimes heavy machinery to carefully remove debris and pull people out. Rescue workers work day and night in dangerous conditions to save lives. Every minute counts in rescue operations.",

    "help": "After the earthquake, help came from many sources. The village sarpanch Motabapu shared food and water with everyone. Trucks arrived from cities carrying food, water, medicines, and clothes. Doctors treated the injured. The army brought tents for shelter. Volunteers helped with rescue and relief work. People from all over India sent donations. This shows how humanity comes together during disasters.",

    "motabapu": "Motabapu is the sarpanch (village head) of Jasma's village. Even though his own family suffered in the earthquake, he shared his food and water with all the villagers. His selfless act of kindness helped people survive in the difficult days right after the disaster. He is an example of true leadership and community spirit.",

    "sarpanch": "A sarpanch is the elected head of a village in India. The sarpanch is responsible for the village's development and welfare. In Jasma's village, the sarpanch Motabapu showed great leadership by sharing resources with everyone during the crisis after the earthquake.",

    "rebuild": "After the Bhuj earthquake, destroyed villages and towns had to be rebuilt. But this time, scientists, engineers, and architects used special knowledge to build earthquake-safe buildings. They made stronger foundations, reinforced walls with steel, designed lighter roofs, and left space between buildings. The rebuilding took years, but created safer communities that could better withstand future earthquakes.",

    "earthquake-safe": "Earthquake-safe buildings are designed to withstand shaking. They have: strong foundations that go deep into the ground, walls reinforced with steel rods and special cement, lighter roofs that won't cause much damage if they fall, flexible joints that can move during shaking without breaking, and proper spacing between buildings. These design features help buildings survive earthquakes and protect the people inside.",

    "foundation": "The foundation is the part of a building that goes into the ground and supports the entire structure. For earthquake-safe buildings, foundations need to be very strong and go deep into solid ground. This helps the building stay stable when the ground shakes. Strong foundations are the first step in earthquake-safe construction.",

    "safety": "Earthquake safety involves knowing what to do before, during, and after an earthquake. The most important rule during shaking is DROP, COVER, and HOLD ON - drop to the ground, take cover under a strong table or desk, and hold on until shaking stops. Stay away from windows and heavy objects that could fall. After the earthquake, check for injuries, turn off gas if you smell it, and move to a safe open area.",

    "drop cover hold": "DROP, COVER, and HOLD ON is the most important earthquake safety rule. When shaking starts: DROP to the ground immediately so you don't fall and get hurt. Take COVER under a strong desk or table to protect yourself from falling objects. HOLD ON to your shelter and stay there until the shaking completely stops. This simple action can save your life!",

    "indoor": "If you're indoors during an earthquake: Drop to the ground, take cover under a strong table or desk, and hold on until shaking stops. Stay away from windows, mirrors, and heavy furniture that could fall. Do NOT run outside during shaking - falling debris outside is very dangerous. Stay where you are until the shaking stops, then carefully exit the building.",

    "outdoor": "If you're outside during an earthquake: Move quickly to an open space away from buildings, trees, and power lines. Buildings can shed bricks, glass, and other debris. Trees can fall. Power lines can snap and electrocute you. Once you're in an open space, stay there and drop to the ground until the shaking stops. Open ground is the safest place to be.",

    "community": "Community means people living together and supporting each other. During the earthquake disaster, Jasma learned how important community is. Neighbors helped rescue each other. The sarpanch shared food. People from other cities sent supplies. Volunteers came to help rebuild. In difficult times, community strength and people helping each other makes survival possible and gives hope for the future.",

    "disaster": "A disaster is a sudden event that causes great damage, destruction, and suffering. Natural disasters include earthquakes, floods, cyclones, droughts, landslides, and tsunamis. Disasters can destroy homes, infrastructure, and lives. But they also show human strength, resilience, and the power of people helping each other. Being prepared and knowing what to do can reduce the impact of disasters.",

    "flood": "Floods happen when water overflows onto normally dry land. In India, floods often occur during monsoon season when rivers overflow due to heavy rain. Floodwater can submerge villages and cities, destroy homes and crops, and wash away roads and bridges. Flash floods in mountains are especially dangerous. People in flood-prone areas should know evacuation routes and keep emergency supplies ready.",

    "cyclone": "Cyclones are powerful rotating storms with very strong winds and heavy rain. They form over warm ocean water and hit coastal areas. India's east and west coasts experience cyclones. The strong winds can destroy buildings, uproot trees, and create huge ocean waves called storm surges that flood coastal areas. Weather departments track cyclones and warn people to evacuate to safer areas.",

    "drought": "Drought happens when an area receives much less rainfall than normal for a long time. Without rain, crops fail, rivers and lakes dry up, and people face water scarcity. Droughts can last months or even years. They affect farming, food supply, and drinking water. Parts of India experience drought regularly. Water conservation and proper planning help communities cope with droughts.",

    "landslide": "Landslides happen when soil and rocks on slopes slide down, often during heavy rain. The water makes the soil heavy and loose, causing it to slip. Landslides are common in mountain areas and hilly regions. They can bury roads, houses, and entire villages. Cutting trees on slopes increases landslide risk because tree roots help hold soil in place.",

    "tsunami": "Tsunami means a series of huge ocean waves caused by underwater earthquakes or volcanic eruptions. When these waves reach shallow coastal areas, they grow very tall and crash onto land with tremendous force, flooding coastal areas and destroying everything in their path. The 2004 Indian Ocean tsunami affected India's coast and taught us the importance of early warning systems.",

    "emergency kit": "An emergency kit contains essential supplies for survival during and after a disaster. It should have: drinking water for 3 days, non-perishable food, first-aid supplies, flashlight with batteries, battery-powered radio, important phone numbers on paper, some cash, copies of important documents in waterproof bag, whistle to signal for help, warm clothes and blankets. Keep the kit in an easily accessible place.",

    "preparation": "Being prepared for disasters means: having an emergency kit ready, knowing what to do during different disasters, deciding on a family meeting point, keeping important documents safe, knowing emergency phone numbers, understanding evacuation routes, and staying informed about risks in your area. Preparation doesn't prevent disasters, but it greatly increases your chances of staying safe and recovering quickly.",

    "first aid": "First aid is immediate help given to an injured person before professional medical help arrives. A first-aid kit should contain: bandages, antiseptic cream, pain relief medicine, scissors, cotton, adhesive tape, and any special medicines family members need. Knowing basic first aid like how to stop bleeding, treat burns, or help someone who has fainted can save lives during disasters.",

    "volunteer": "Volunteers are people who help others without expecting payment. After the Bhuj earthquake, thousands of volunteers came to help with rescue operations, distribution of food and water, medical care, and rebuilding. Volunteers play a crucial role in disaster relief. Even small actions like comforting traumatized children or organizing supplies make a big difference.",

    "donate": "Donating means giving resources to help others. During disasters, you can donate money, food, water, clothes, medicines, and other essential items to relief organizations. It's important to donate useful things that are actually needed. Old or broken items create more problems. Cash donations are often most helpful because relief organizations can buy exactly what's needed most urgently.",

    "rebuilding": "Rebuilding after a disaster is a long process that can take years. It involves: clearing debris, constructing new earthquake-safe buildings, rebuilding infrastructure like roads and schools, restoring water and electricity supply, and helping people recover emotionally from trauma. The villages destroyed in the Bhuj earthquake were rebuilt with better, safer buildings using earthquake-resistant designs.",

    "scientist": "Scientists study earthquakes to understand why and how they happen. They use special instruments called seismographs to detect and measure earthquakes. Scientists analyze earthquake patterns to identify high-risk areas. This knowledge helps in planning where and how to build safely. After the Bhuj earthquake, scientists helped rebuild villages using earthquake-safe designs.",

    "engineer": "Engineers design and build structures like buildings, bridges, and roads. After the Bhuj earthquake, engineers came to help rebuild villages using earthquake-resistant techniques. They designed buildings with strong foundations, reinforced walls, and flexible structures that can withstand shaking. Engineering knowledge is crucial for creating safer communities in earthquake-prone areas.",

    "architect": "Architects design buildings and spaces where people live and work. After the Bhuj earthquake, architects worked with engineers to design earthquake-safe houses that were not only strong and safe, but also comfortable and suited to local climate and culture. Good architecture considers both safety and how people will use the space.",

    "warning": "Early warning systems can alert people before disasters strike. For cyclones and floods, weather departments monitor conditions and issue warnings hours or days in advance, giving people time to evacuate. For tsunamis, sensors detect underwater earthquakes and warn coastal areas. Unfortunately, earthquakes currently cannot be predicted, but early warning systems can detect initial waves and give a few seconds to take cover.",

    "survive": "Surviving a disaster requires: staying calm and not panicking, knowing safety procedures (like Drop, Cover, Hold On for earthquakes), having emergency supplies ready, helping each other, following instructions from authorities, and having hope. Physical survival is important, but emotional strength and community support are equally crucial for getting through and recovering from disasters.",

    "trauma": "Trauma is deep emotional shock from a terrible experience. Disaster survivors, especially children, can experience trauma. They might have nightmares, feel scared, or be unable to forget what happened. Jasma had nightmares about the earthquake. Recovering from trauma takes time and support. Talking about feelings, being with loved ones, and getting professional help when needed aids recovery.",

    "republic day": "Republic Day is celebrated on January 26 every year to honor the day India's Constitution came into effect in 1950. It's a national holiday with celebrations across India. Tragically, the Bhuj earthquake happened on Republic Day 2001, turning a day of celebration into one of the worst disasters in India's history.",

    "damage": "The Bhuj earthquake caused massive damage. Thousands of buildings collapsed completely. Roads cracked and broke. Water pipes and electricity lines were destroyed. Schools, hospitals, temples, and houses were reduced to rubble. Entire villages were flattened. The damage was not just to buildings but also to lives - people lost family members, homes, belongings, and their sense of security.",

    "humanity": "Humanity means the quality of being kind, compassionate, and caring towards other humans. Disasters bring out the best in humanity. Strangers help strangers. People share whatever little they have. Communities come together. The response to the Bhuj earthquake showed beautiful examples of humanity - from Motabapu sharing food to volunteers traveling from far away to help people they didn't know."
};

// State management
let currentSection = 0;
let isPlaying = false;
let utterance = null;

// Initialize the AI Tutor
window.initializeEarthquakeTutor = function() {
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
                <p>Ask me anything about earthquakes, the Bhuj disaster, safety measures, or disaster preparedness!</p>
                <div class="qa-interface">
                    <input type="text" id="question-input" placeholder="Type your question or use voice..." />
                    <button onclick="askQuestion()" class="ask-btn">Ask</button>
                    <button onclick="startVoiceQuestion()" class="voice-btn">🎤</button>
                </div>
                <div id="answer-container" class="answer-box"></div>

                <div class="suggested-questions">
                    <h5>💡 Try asking:</h5>
                    <button onclick="askPredefined('What is an earthquake?')">What is an earthquake?</button>
                    <button onclick="askPredefined('What happened in Bhuj?')">What happened in Bhuj?</button>
                    <button onclick="askPredefined('What is Drop, Cover, Hold On?')">What is Drop, Cover, Hold On?</button>
                    <button onclick="askPredefined('How can I help during disasters?')">How can I help during disasters?</button>
                    <button onclick="askPredefined('What should be in an emergency kit?')">What should be in an emergency kit?</button>
                </div>
            </div>
        </div>

        <style>
            .tutor-interface {
                display: grid;
                gap: 2rem;
            }

            .tutor-narration, .tutor-qa {
                background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
                padding: 2rem;
                border-radius: 12px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            }

            .tutor-narration h4, .tutor-qa h4 {
                color: #dc2626;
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
                border: 2px solid #dc2626;
                background: white;
                color: #dc2626;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .control-btn:hover {
                background: #dc2626;
                color: white;
                transform: translateY(-2px);
            }

            .control-btn.primary {
                background: #dc2626;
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
                color: #dc2626;
                margin-bottom: 0.5rem;
            }

            .progress-indicator {
                margin-top: 1rem;
                padding-top: 1rem;
                border-top: 2px solid #fecaca;
                color: #dc2626;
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
                border: 2px solid #dc2626;
                border-radius: 8px;
                font-size: 1rem;
            }

            .ask-btn, .voice-btn {
                padding: 0.75rem 1.5rem;
                background: #dc2626;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .ask-btn:hover, .voice-btn:hover {
                background: #991b1b;
                transform: scale(1.05);
            }

            .answer-box {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                margin-top: 1rem;
                min-height: 100px;
                border-left: 4px solid #dc2626;
            }

            .answer-box:empty::after {
                content: 'Your answer will appear here...';
                color: #9ca3af;
                font-style: italic;
            }

            .suggested-questions {
                margin-top: 1.5rem;
                padding-top: 1.5rem;
                border-top: 2px solid #fecaca;
            }

            .suggested-questions h5 {
                color: #dc2626;
                margin-bottom: 0.75rem;
            }

            .suggested-questions button {
                margin: 0.25rem;
                padding: 0.5rem 1rem;
                background: white;
                border: 2px solid #dc2626;
                color: #dc2626;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .suggested-questions button:hover {
                background: #dc2626;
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
    return "That's an interesting question! While I don't have specific information about that, I can tell you about earthquakes, the Bhuj disaster, earthquake safety (Drop Cover Hold On), disaster preparedness, emergency kits, different natural disasters, or how to help during disasters. Try asking about any of these topics!";
}

function displayAnswer(question, answer) {
    const container = document.getElementById('answer-container');
    container.innerHTML = `
        <div class="qa-pair">
            <div style="color: #dc2626; font-weight: 600; margin-bottom: 0.5rem;">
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
