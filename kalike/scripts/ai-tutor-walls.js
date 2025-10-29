/**
 * AI Tutor for "Walls Tell Stories" Chapter
 * Provides narration and Q&A about Golconda Fort history and architecture
 */

// Chapter narration divided into manageable sections
const chapterNarration = [
    {
        section: 1,
        title: "Introduction to Golconda Fort",
        text: "Welcome to the fascinating world of Golconda Fort! Imagine standing before massive walls that have witnessed over 800 years of history. These aren't just ordinary walls—they tell stories of brave kings, brilliant engineers, and a civilization that built wonders without modern technology. Today, we'll explore how Golconda Fort was not just a military fortress, but a complete self-sufficient city where over 50,000 people once lived, worked, and thrived."
    },
    {
        section: 2,
        title: "Magnificent Architecture",
        text: "Let's marvel at the incredible architecture of Golconda Fort. The fort has 87 massive bastions—these are like giant watchtowers where soldiers could spot enemies approaching from any direction. The walls are so thick that even powerful cannons couldn't break through them! The gates were reinforced with iron spikes to stop enemy elephants from smashing them down. Deep ditches surrounded the fort, and being built on a hill gave defenders a perfect view of approaching armies. Here's something amazing: the architects designed an acoustic system so clever that a clap at the entrance could be heard at the highest point—a brilliant early warning system without any electronic devices!"
    },
    {
        section: 3,
        title: "Journey Through Time",
        text: "Every stone in Golconda Fort has witnessed fascinating history. In 1200 CE, the fort was first built using mud and simple materials. Then, from 1518 to 1687, the Qutubshahi Sultans ruled from here, transforming it into a magnificent fortress city with granite walls, beautiful palaces, and lush gardens. The Qutubshahi Sultans loved art and culture—they didn't just build for war, but for beauty and comfort too! In 1687, after an intense 8-month siege, Emperor Aurangzeb finally conquered the fort. But here's the incredible part—the fort didn't fall because its walls were breached, but because someone from inside opened the gates! This proves how truly impenetrable the fort's design was."
    },
    {
        section: 4,
        title: "Life Inside the Fort City",
        text: "Inside Golconda Fort was an entire thriving city! The Sultan's palace had two stories with fine carvings, beautiful fountains on terraces, and rooms cleverly designed to stay cool in summer heat. Lush gardens with fruit trees and flowers made the fort beautiful, while fields inside grew food for residents. Golconda was famous for diamond trading, and artisans worked in busy workshops making jewelry, weapons, and crafts. Markets buzzed with activity as merchants sold their goods. Thousands of families—soldiers, servants, craftsmen, and merchants—lived together inside these protective walls, creating a complete community."
    },
    {
        section: 5,
        title: "The Unbreakable Defense and Water Engineering",
        text: "Why couldn't Aurangzeb's massive army break into Golconda Fort for 8 whole months? The answer lies in brilliant defensive engineering! The 87 bastions meant enemies could never approach unseen. Multiple heavily-guarded gates created layers of defense. The height advantage let defenders see far and attack from above. Most importantly, the fort had its own ingenious water management system. Here's where ancient engineering truly shines—how do you lift water from the bottom of a hill to the palace at the top without electricity? Engineers used bullocks walking in circles to turn large wheels, which connected to smaller wheels, lifting water through clay pipes embedded in walls, stage by stage, until it reached storage tanks at the top. This system worked perfectly for hundreds of years!"
    },
    {
        section: 6,
        title: "Heritage, Learning, and Preservation",
        text: "Today, Golconda Fort is a UNESCO World Heritage Site, preserved for future generations to learn from and admire. Archaeological excavations have uncovered pottery, jewelry, weapons, coins, and tools that tell us how people lived centuries ago. We preserve historical sites because they teach us about our ancestors' achievements, inspire us with their ingenuity, give us cultural identity, and create opportunities for communities. When you visit such sites, remember—you're a guardian of this shared heritage! Don't litter, don't damage structures, and follow all rules. These monuments belong not just to one nation, but to all of humanity, representing our collective creativity and engineering brilliance. Walls truly do tell stories—stories of human achievement that echo through time!"
    }
];

// Knowledge base for Q&A
const knowledgeBase = {
    // Fort Architecture
    "bastions": "Bastions, also called 'burj' in Urdu, are large protruding structures built at angles along fort walls. Golconda Fort has 87 bastions. They allowed soldiers to watch for enemies from multiple directions and shoot arrows or fire weapons at attackers trying to climb the walls. Think of them as strategic watchtowers that gave defenders a huge advantage!",

    "thick walls": "The walls of Golconda Fort are extremely thick—several feet in width! They were built using massive granite blocks fitted together so precisely that even powerful cannons from Aurangzeb's army couldn't break through them. This thickness also helped keep the fort cool in summer and warm in winter.",

    "iron spikes": "The fort gates were reinforced with large iron spikes pointing outward. Why? In ancient warfare, armies would use elephants as battering rams to break down gates. These spikes prevented elephants from getting close enough to smash the gates with their heads.",

    "acoustic system": "The architects cleverly designed the fort so that sound travels exceptionally well from the entrance to the highest point. A simple clap at the main gate can be heard at the top of the fort! This was an early warning system—guards at the entrance could alert those at the palace about visitors or threats without any electronic communication.",

    // History
    "qutubshahi sultans": "The Qutubshahi dynasty ruled the Golconda Sultanate from 1518 to 1687. They were known for their love of art, architecture, culture, and especially poetry. They transformed Golconda from a simple mud fort into a magnificent granite fortress city with beautiful palaces, gardens, and advanced engineering systems.",

    "aurangzeb": "Aurangzeb was a powerful Mughal emperor who wanted to expand his empire. He laid siege to Golconda Fort for 8 months in 1687 but couldn't break through its defenses. The fort finally fell when someone from inside betrayed the defenders and opened the gates for Aurangzeb's army—proving the fort's design was truly impenetrable.",

    "siege": "A siege is a military strategy where an army surrounds a fort or city, cutting off all supplies of food, water, and reinforcements, hoping the defenders will eventually surrender. Aurangzeb's 8-month siege of Golconda was one of the longest and most intense sieges in Indian history.",

    "1200 ce": "In 1200 CE (over 800 years ago!), the first version of Golconda Fort was built using mud and simpler materials by local rulers. It wasn't as magnificent as it would later become, but it established the strategic importance of building a fortress on this hilltop location.",

    // Life and Culture
    "diamond trading": "Golconda was world-famous for diamonds! The region had rich diamond mines, and the fort became a major center for diamond cutting, polishing, and trading. Some of the world's most famous diamonds, including the Koh-i-Noor and Hope Diamond, came from this region!",

    "50000 people": "At its peak, over 50,000 people lived inside Golconda Fort! This included the royal family, nobles, soldiers, servants, craftsmen, merchants, farmers, and their families. The fort was essentially a complete city with everything needed for daily life—markets, workshops, gardens, fields, temples, and mosques.",

    "sultan palace": "The Sultan's palace inside the fort was magnificent! It had two-story buildings with intricate carvings, beautiful fountains on terraces that created a cooling effect, separate quarters for different members of the royal family, and rooms specifically designed with thick walls and strategic window placement to stay cool during hot summers.",

    // Engineering
    "water system": "This is one of the most impressive engineering achievements! Water sources were at the bottom of the hill, but the palace was at the top. Engineers designed a system where bullocks walked in circles turning large wheels. These wheels were connected to a series of smaller wheels and pulleys that lifted water through clay pipes embedded in the fort walls. Water was lifted in stages from one level to the next until it reached storage tanks at the top. All of this without electricity!",

    "persian wheel": "Also called a bullock wheel, this is a water-lifting device where an animal (usually a bull or ox) walks in a circle, turning a large wheel. This wheel is connected to a chain of buckets or a pulley system that scoops water from a well or lower level and brings it up. It's a simple but brilliant use of animal power to solve water management problems.",

    "clay pipes": "Ancient engineers used specially made clay pipes to transport water through the fort. These pipes were embedded inside the fort walls and ran from the bottom of the hill to the top. Clay was perfect because it was abundant, easy to shape, didn't rust like metal, and kept water relatively cool.",

    // Map and Direction
    "cardinal directions": "These are the four main compass directions: North, South, East, and West. They're called 'cardinal' because they're the most important points for navigation. The sun rises in the East and sets in the West. Maps typically show North at the top. Understanding these helps you navigate any location, including historical sites like Golconda Fort!",

    "map reading": "Reading a map involves understanding symbols, directions, and scale. Maps use small pictures (symbols) to represent real things—a tree symbol for gardens, a building icon for structures, etc. The scale tells you how distances on the map relate to real distances. When visiting places like Golconda Fort, maps help you plan your route and find important sites.",

    // Archaeology
    "artifacts": "Artifacts are objects made or used by humans in the past, discovered through archaeological excavation. At Golconda, archaeologists found pottery, jewelry, weapons, coins, tools, and stone carvings. Each artifact is like a piece of a historical puzzle—a clay pot tells us about food storage and cooking methods, jewelry shows artistic styles, weapons reveal warfare techniques, and coins display the faces of rulers who once governed.",

    "archaeological excavation": "This is the scientific process where archaeologists carefully dig at historical sites, layer by layer, to find and study artifacts. They document exactly where each item was found, photograph everything, and analyze objects in laboratories. It's like being a time detective—piecing together clues to understand how people lived hundreds or thousands of years ago.",

    // Preservation
    "unesco": "UNESCO stands for United Nations Educational, Scientific and Cultural Organization. They identify and protect important cultural and natural heritage sites around the world. Being designated a UNESCO World Heritage Site means the location has outstanding universal value and deserves special protection and preservation for all of humanity.",

    "asi": "The Archaeological Survey of India (ASI) is the government organization responsible for archaeological research and protection of India's cultural heritage. They maintain and restore historical monuments like Golconda Fort, conduct excavations, prevent damage, and educate visitors about India's rich history.",

    "preservation": "Preserving historical sites means protecting them from damage, decay, and destruction so future generations can learn from and appreciate them. This involves repairing damaged structures using traditional techniques, controlling visitor access, preventing vandalism, documenting everything photographically, and educating the public about the site's importance.",

    // General Questions
    "why wars": "Throughout history, rulers fought wars mainly to expand their territory and power. More land meant more farmers, crops, and wealth. Some regions had valuable resources like gold mines, diamond mines, or fertile soil. Controlling strategic locations like hilltop forts or trade routes meant military advantage and more tax revenue. Some rulers also wanted glory and to be remembered as great conquerors. However, wars caused immense suffering, which is why modern nations try to resolve disputes peacefully through dialogue.",

    "fort vs castle": "Forts and castles are similar but have some differences. Both are fortified structures built for defense. Castles were typically homes for royalty and nobles with elaborate living quarters. Forts were primarily military strongholds, though large ones like Golconda also housed entire communities. The terminology varies by region—in India, we typically use 'fort,' while in Europe, 'castle' is more common."
};

// Speech synthesis state
let currentUtterance = null;
let isPaused = false;
let currentSection = 0;

// Initialize AI Tutor
function initializeAITutor() {
    console.log('🤖 Initializing AI History Tutor for Walls Tell Stories...');

    const startBtn = document.getElementById('start-narration');
    const pauseBtn = document.getElementById('pause-narration');
    const stopBtn = document.getElementById('stop-narration');
    const askBtn = document.getElementById('ask-btn');
    const questionInput = document.getElementById('user-question');

    if (startBtn) startBtn.addEventListener('click', startNarration);
    if (pauseBtn) pauseBtn.addEventListener('click', pauseNarration);
    if (stopBtn) stopBtn.addEventListener('click', stopNarration);
    if (askBtn) askBtn.addEventListener('click', handleQuestion);
    if (questionInput) {
        questionInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleQuestion();
        });
    }

    console.log('✅ AI Tutor initialized successfully');
}

// Start chapter narration
function startNarration() {
    if (isPaused && currentUtterance) {
        window.speechSynthesis.resume();
        isPaused = false;
        updateButtonStates(true);
        return;
    }

    currentSection = 0;
    narrateSection(currentSection);
    updateButtonStates(true);
    addTutorMessage(`Starting narration of "Walls Tell Stories"... 🏰`);
}

// Narrate a specific section
function narrateSection(sectionIndex) {
    if (sectionIndex >= chapterNarration.length) {
        addTutorMessage("That completes the chapter narration! Feel free to ask me any questions about Golconda Fort. 🏰");
        updateButtonStates(false);
        return;
    }

    const section = chapterNarration[sectionIndex];
    addTutorMessage(`**${section.title}**\n\n${section.text}`);

    // Create speech utterance
    currentUtterance = new SpeechSynthesisUtterance(section.text);
    currentUtterance.rate = 0.9;
    currentUtterance.pitch = 1.0;
    currentUtterance.volume = 1.0;

    // When this section finishes, move to next
    currentUtterance.onend = () => {
        currentSection++;
        if (currentSection < chapterNarration.length) {
            setTimeout(() => narrateSection(currentSection), 1000);
        } else {
            updateButtonStates(false);
            addTutorMessage("Narration complete! Ask me anything about the chapter. 📚");
        }
    };

    currentUtterance.onerror = (event) => {
        console.error('Speech synthesis error:', event);
        addTutorMessage("Sorry, I encountered an issue with narration. You can still read the content and ask questions!");
        updateButtonStates(false);
    };

    window.speechSynthesis.speak(currentUtterance);
}

// Pause narration
function pauseNarration() {
    if (window.speechSynthesis.speaking && !isPaused) {
        window.speechSynthesis.pause();
        isPaused = true;
        document.getElementById('start-narration').textContent = '▶️ Resume';
        addTutorMessage("Narration paused. Click Resume to continue.");
    }
}

// Stop narration
function stopNarration() {
    window.speechSynthesis.cancel();
    currentUtterance = null;
    isPaused = false;
    currentSection = 0;
    updateButtonStates(false);
    document.getElementById('start-narration').textContent = '▶️ Start Narration';
    addTutorMessage("Narration stopped.");
}

// Handle user questions
function handleQuestion() {
    const questionInput = document.getElementById('user-question');
    const question = questionInput.value.trim().toLowerCase();

    if (!question) return;

    // Add user message to chat
    addUserMessage(questionInput.value);
    questionInput.value = '';

    // Find relevant answer from knowledge base
    let answer = findAnswer(question);

    // Add tutor response
    setTimeout(() => {
        addTutorMessage(answer);
        speakAnswer(answer);
    }, 500);
}

// Find answer in knowledge base
function findAnswer(question) {
    // Check for exact or partial matches in knowledge base
    for (let [key, value] of Object.entries(knowledgeBase)) {
        if (question.includes(key)) {
            return value;
        }
    }

    // Specific question patterns
    if (question.includes('how many') && question.includes('bastion')) {
        return "Golconda Fort has 87 bastions (also called burj)! These massive watchtowers were strategically placed along the fort walls, allowing soldiers to monitor every approach and defend from multiple angles. With 87 bastions, the fort had complete 360-degree surveillance—no enemy could approach without being spotted!";
    }

    if (question.includes('how long') && question.includes('siege')) {
        return "Aurangzeb's siege of Golconda Fort lasted 8 months! That's 8 whole months of the Mughal emperor's massive army surrounding the fort, trying everything they could to break in—and they still couldn't succeed! The fort only fell when someone from inside betrayed the defenders and opened the gates. This shows how brilliantly the fort was designed for defense.";
    }

    if (question.includes('when') && (question.includes('built') || question.includes('build'))) {
        return "Golconda Fort was first built in 1200 CE (over 800 years ago!) using mud and simple materials. Then, from 1518 to 1687, the Qutubshahi Sultans transformed it into the magnificent granite fortress we see today, adding beautiful palaces, gardens, and advanced defensive systems.";
    }

    if (question.includes('why') && question.includes('important')) {
        return "Golconda Fort is important for many reasons! Historically, it was the capital of the powerful Qutubshahi Sultanate and a major diamond trading center. Architecturally, it showcases brilliant ancient engineering—from the acoustic warning system to the water-lifting mechanism. Culturally, it represents centuries of Indian history, art, and innovation. Today, as a UNESCO World Heritage Site, it teaches us about our ancestors' achievements and inspires us with their ingenuity.";
    }

    if (question.includes('diamond')) {
        return knowledgeBase["diamond trading"];
    }

    if (question.includes('water') && (question.includes('how') || question.includes('lift') || question.includes('system'))) {
        return knowledgeBase["water system"];
    }

    if (question.includes('people') || question.includes('lived') || question.includes('population')) {
        return knowledgeBase["50000 people"];
    }

    // General helpful response
    return "That's an interesting question! While I may not have a specific answer, I can tell you that Golconda Fort is a treasure trove of history, engineering, and culture. You might find more details by exploring specific topics like: the 87 bastions and defensive architecture, the Qutubshahi Sultans' reign, the ingenious water-lifting system, diamond trading history, or archaeological discoveries. Feel free to ask about any of these topics! 🏰";
}

// Speak answer using text-to-speech
function speakAnswer(text) {
    // Remove markdown formatting for speech
    const cleanText = text.replace(/\*\*/g, '').replace(/\n/g, ' ');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    window.speechSynthesis.speak(utterance);
}

// Add tutor message to chat
function addTutorMessage(message) {
    const chatWindow = document.getElementById('chat-window');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chat-message tutor';
    messageDiv.innerHTML = `
        <div class="message-label">🏰 History Tutor</div>
        <p>${message.replace(/\n/g, '<br>')}</p>
    `;
    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Add user message to chat
function addUserMessage(message) {
    const chatWindow = document.getElementById('chat-window');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chat-message user';
    messageDiv.innerHTML = `
        <div class="message-label">👤 You</div>
        <p>${message}</p>
    `;
    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Update button states
function updateButtonStates(isPlaying) {
    const startBtn = document.getElementById('start-narration');
    const pauseBtn = document.getElementById('pause-narration');
    const stopBtn = document.getElementById('stop-narration');

    if (startBtn) startBtn.disabled = isPlaying && !isPaused;
    if (pauseBtn) pauseBtn.disabled = !isPlaying;
    if (stopBtn) stopBtn.disabled = !isPlaying;
}

// Make function globally available
window.initializeAITutor = initializeAITutor;

console.log('📚 AI Tutor script for Walls Tell Stories loaded successfully!');
