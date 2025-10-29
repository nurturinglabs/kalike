/**
 * AI Tutor for "Sunita in Space" Chapter
 * Provides narration and Q&A about space, gravity, Earth, and celestial bodies
 */

// Chapter narration divided into manageable sections
const chapterNarration = [
    {
        section: 1,
        title: "Earth's Shape and Our Place on It",
        text: "Welcome to the fascinating world of space exploration! Have you ever wondered why we don't fall off Earth if it's round like a ball? Let's start with Uzaira and Shahmir, two curious children playing with a globe. They're puzzled: if Earth is round like this globe, where are we? Are we inside or outside? And what about people in Argentina - are they standing upside down? These are brilliant questions! The truth is amazing: Earth IS round like a ball, and we live ON its surface. People in Argentina and India are actually standing upside down relative to each other, yet neither falls off! There's actually no up or down on Earth - it's all relative. What keeps us from falling? It's Earth's special invisible pull that holds everything toward its center."
    },
    {
        section: 2,
        title: "Life in Space - Sunita's Amazing Experience",
        text: "Now let's travel 360 kilometers above Earth with astronaut Sunita Williams! She spent over six months in space and came to India to fulfill her friend Kalpana Chawla's dream of meeting children. Life in space is incredibly different from Earth! Sunita couldn't sit at one place - she kept floating from one end of the spaceship to another. Water didn't stay in cups - it floated around as blobs, and astronauts had to catch these blobs to wash their hands! Food packets floated in the dining area, and everyone floated around catching them to eat. The most fun part? Sunita's hair stood up all the time without needing a comb! Papers had to be stuck to walls, and to stay in one place, astronauts had to strap themselves down. Everything floated because at that distance from Earth, the gravitational pull is very weak!"
    },
    {
        section: 3,
        title: "Understanding Gravity - Earth's Invisible Pull",
        text: "Let's understand why things are so different in space compared to Earth. On Earth, when we throw a ball up, it comes back down. Water stays in a glass. We can walk and sit normally. Why? Because Earth has something special - it pulls everything toward its center! This pull is what scientists call gravity, though we don't need fancy words to understand it. Think about it: children always slide DOWN the slide, never up. Water always flows downward on slopes, even on mountains. This same pull keeps people in Argentina from falling off - they're pulled toward Earth's center, just like we are. The sea water doesn't fall off for the same reason. When Sunita went 360 kilometers away, Earth's pull became so weak that everything floated. That's why her hair stood up - there was nothing pulling it down!"
    },
    {
        section: 4,
        title: "Earth from Space - No Borders, Just Beauty",
        text: "From her spaceship window, Sunita saw something that changed how she thinks about our world. She describes it beautifully: The Earth looks so beautiful and amazing! We could watch it for hours. We could clearly see the curved shape of Earth. But here's the most important thing she noticed - from space, you can only see land and sea. You cannot see different countries! There are no lines dividing India from Pakistan, or China from Nepal. Those borders exist only on our maps, only in our minds. Sunita often says: Division into countries has been done by us. All the lines on maps are made by us. Where are the lines, really? This is such an important lesson - we all share one beautiful planet Earth, without any real divisions. The borders are human-made, not natural!"
    },
    {
        section: 5,
        title: "The Moon and Stars Above Us",
        text: "Have you looked at the night sky carefully? It's magical! Stars twinkle like diamonds, and the moon changes its shape throughout the month. The moon doesn't rise at the same time every day - it comes about 50 minutes later each day. Sometimes you can even see the moon in the afternoon! The moon's shape appears to change from a thin crescent to a full circle and back over about 30 days. Different cultures celebrate festivals based on these moon phases. Here's something fun - you can hide the moon behind a coin! Hold a coin at arm's length, close one eye, and you can make the big moon disappear behind a small coin. The moon is actually round like a ball, not flat. And stars? They're always there in the sky, even during the day. We just can't see them because the sun's light is so bright it drowns out their fainter light!"
    },
    {
        section: 6,
        title: "Sunita's Inspiring Message",
        text: "Let me tell you Sunita Williams' amazing journey to inspire you. When she was five, she saw pictures of Neil Armstrong walking on the moon and was fascinated, just like any child. But her path wasn't easy! As a young girl, she loved sports and swimming, not studies. After high school, she wanted to become a diver but couldn't get into that course. Life had different plans! She became a helicopter pilot instead. One day, she discovered that with study and training, she could join the Space Mission. She worked incredibly hard, and in 2007, she set a new record for the longest space flight by a woman! Her message to all children is powerful: If you want something but get something else, do not give up. Do your best, and things will work out! Remember, Sunita came to India to honor her friend Kalpana Chawla, another brave astronaut. Both inspire us to dream big and reach for the stars!"
    }
];

// Knowledge base for Q&A
const knowledgeBase = {
    // Gravity and Earth
    "gravity": "Gravity is the invisible force that pulls everything toward the center of Earth. It's why when you throw a ball up, it comes back down. It's why water flows downward. It's what keeps us from floating away! Earth pulls everything - people, water, air, everything - toward its center. That's why people in Argentina don't fall off even though they're on the 'bottom' of the round Earth.",

    "fall off": "Great question! We don't fall off Earth because Earth pulls everything toward its center - this pull is called gravity. Imagine Earth is like a huge magnet, but instead of attracting metal, it attracts everything! People in Argentina are pulled toward Earth's center, people in India are pulled toward Earth's center. Even people on the 'bottom' of Earth are pulled toward the center, not 'down' into space.",

    "argentina": "People in Argentina are actually standing 'upside down' relative to people in India! But they don't fall off because Earth's gravity pulls them toward Earth's center, just like it pulls us. There's actually no 'up' or 'down' on Earth - these are relative terms. What we call 'down' is always toward Earth's center, no matter where we stand on the planet.",

    "round": "Yes, Earth is round like a ball (we call this shape a sphere). We know this from photographs taken from space, like the ones Sunita Williams saw! For thousands of years, people could only imagine Earth's shape, but now we have clear proof. When you're on a globe, you can see the curved shape. Sunita could clearly see Earth's curved shape from her spaceship.",

    // Space and Zero Gravity
    "space": "Space is the vast area beyond Earth's atmosphere where the sun, moon, stars, and planets exist. It's mostly empty, with no air to breathe. Sunita Williams went 360 kilometers above Earth into space. That might sound far, but Earth is so big that at this distance, she could still see our whole planet! In space, there's very little gravity, so everything floats.",

    "float": "Everything floats in space because Earth's gravitational pull becomes very weak at 360 kilometers above Earth. On Earth, gravity pulls us down. In space, without strong gravity, there's nothing to pull things down, so everything floats! That's why Sunita's hair stood up, water formed blobs, and food packets floated around. Astronauts have to strap themselves down to stay in one place.",

    "hair": "Sunita's hair stood up in space because there was no gravity to pull it down! On Earth, gravity pulls our hair toward the ground, so it hangs down. In space, without that pull, hair spreads out in all directions and 'stands up.' It looks funny, but it's perfectly normal in zero gravity!",

    "water blobs": "In space, water doesn't stay in a glass or bucket - it forms floating blobs! This happens because without strong gravity, water molecules stick together due to surface tension, forming ball-shaped blobs that float around. To wash their hands, astronauts had to catch these floating water blobs and wet paper towels with them. Drinking water is also tricky - it's usually in special pouches with straws!",

    "eating in space": "Eating in space is very different and quite fun! Food comes in special packets that are sealed to prevent crumbs from floating everywhere. Astronauts float into the dining area and catch their floating food packets! They have to be careful because if they drop something, it floats away. Even hot food has to be in sealed containers. Some foods are freeze-dried and need water added before eating.",

    "360 kilometers": "Sunita Williams went 360 kilometers (about 224 miles) above Earth. To understand how far this is, find a city that's about 360 kilometers from where you live - that's how far up she went! It seems very far, but Earth is so large (about 12,742 kilometers in diameter) that from 360 km up, astronauts can still see large parts of Earth. The spaceship orbits (goes around) Earth at this height.",

    // Earth from Space
    "earth from space": "From space, Earth looks absolutely beautiful! It's a blue and white marble floating in black space. The blue parts are oceans, white parts are clouds, and you can see brown and green land. Sunita said Earth looks so beautiful and amazing that astronauts can watch it for hours. The curved shape is clearly visible. But here's something important - you cannot see country borders! There are no lines dividing countries.",

    "borders": "This is one of the most important lessons from space! When Sunita looked at Earth from space, she could only see land, sea, and clouds. She couldn't see the lines between India and Pakistan, or between any countries. Those borders exist only on our maps, only in our minds! Sunita says: Division into countries has been done by us. All the lines on maps are made by us. Where are the lines, really? It teaches us that we all share one Earth.",

    "lines": "The lines on maps showing country borders, state boundaries - these are human-made! They don't exist in reality. They're just agreements between people about who controls which area. From space, Earth has no such lines. It's one continuous planet with land and water. Uzaira asked if we'd find lines on the ground when traveling from Delhi to Rajasthan - the answer is no! We just decide where one state ends and another begins.",

    // Moon and Stars
    "moon": "The moon is Earth's natural satellite - a large rocky ball that orbits (goes around) our planet. It's about 384,400 kilometers away from Earth. The moon doesn't make its own light - it reflects sunlight, which is why it appears to glow! The moon takes about 27 days to orbit Earth, and during this time, we see different amounts of its lit side, which is why it appears to change shape.",

    "moon phases": "The moon's shape appears to change throughout the month - from a thin crescent to a full round moon and back. But the moon itself doesn't change! We just see different amounts of its sunlit side as it orbits Earth. When the moon is between Earth and the sun, we see very little (new moon). When Earth is between the moon and sun, we see the full sunlit side (full moon). Many cultures have festivals based on moon phases!",

    "moon rise": "The moon doesn't rise at the same time every day! It rises about 50 minutes later each day. This is because while Earth rotates once in 24 hours, the moon is also moving in its orbit around Earth. Sometimes the moon rises during the day, and yes, you can see the moon in the afternoon! You just need to look carefully.",

    "stars": "Stars are huge balls of hot gas (mostly hydrogen and helium) that make their own light through nuclear reactions. Our sun is actually a star - it's just much closer to us than other stars! Stars are incredibly far away - the nearest star (besides the sun) is about 40 trillion kilometers away! They look like tiny dots because they're so distant. On a clear night, you can see about 2,000-3,000 stars with your eyes.",

    "twinkling": "Stars twinkle because their light has to pass through Earth's atmosphere to reach our eyes. The atmosphere is constantly moving (due to wind and temperature differences), which bends the starlight slightly. This bending keeps changing, making stars appear to twinkle. In space, stars don't twinkle because there's no atmosphere!",

    "day stars": "Stars are still in the sky during the day! They don't go anywhere. We just can't see them because the sun's light is so bright. The sun is also a star, and it's much closer to us, so its light is much brighter and drowns out the faint light from distant stars. At night when the sun is on the other side of Earth, we can see the stars clearly.",

    "shooting star": "A 'shooting star' isn't really a star! It's actually a meteorite - a small piece of rock or dust from space that enters Earth's atmosphere. As it falls through the atmosphere at high speed, friction makes it heat up and glow brightly, creating a bright streak across the sky. Most meteorites burn up completely before reaching Earth's surface.",

    "satellite": "A satellite is an object that orbits (goes around) a planet. The moon is Earth's natural satellite. Humans have also launched thousands of artificial satellites that orbit Earth. These satellites help us with TV broadcasts, telephone calls, internet, weather predictions, and GPS navigation. If you see a steady light moving across the night sky, it might be a satellite!",

    // Astronauts
    "sunita williams": "Sunita Williams is an amazing American astronaut of Indian descent! She holds the record for the longest spaceflight by a woman (195 days continuously in space). She's been to space twice and has also done spacewalks! Sunita loved sports as a child but wasn't interested in studies. She wanted to be a diver but became a helicopter pilot instead, and then eventually an astronaut. Her message to children: Do your best, and things will work out!",

    "kalpana chawla": "Kalpana Chawla was an Indian-American astronaut and the first woman of Indian origin to go to space. She flew on the Space Shuttle Columbia twice. Tragically, she died when Columbia broke apart during re-entry in 2003. Kalpana dreamed of meeting children in India. Sunita Williams came to India to fulfill her friend Kalpana's dream. Both inspire millions to reach for the stars!",

    "neil armstrong": "Neil Armstrong was an American astronaut who became the first human to walk on the moon on July 20, 1969! When he stepped onto the moon's surface, he said the famous words: That's one small step for man, one giant leap for mankind. This event inspired millions of children around the world, including young Sunita Williams, to dream about space exploration.",

    "astronaut": "An astronaut is a person trained to travel and work in space. It's an incredibly difficult job! Astronauts need to study hard (especially science and math), stay very fit and healthy, learn to operate spacecraft, and train for years. They work on space stations, conduct scientific experiments, repair satellites, and explore space. It's a challenging career but absolutely amazing!",

    // General
    "slide": "Children always slide DOWN the slide, never up! This is because of Earth's gravity pulling them toward the ground. If this slide were in Sunita's spacecraft in space, children wouldn't slide at all - they'd just float! Gravity is what makes sliding possible on Earth.",

    "experiments": "There are fun experiments that show how gravity works! The coin and paper experiment: normally paper falls slower than a coin because air slows it down. But if you place paper ON the coin, they fall together! The mouse and elephant experiment uses circular motion to lift a heavy stone with a light one - it's like fighting against gravity!",

    "become astronaut": "If you want to become an astronaut, here's what helps: Study hard, especially science and mathematics. Stay physically fit and healthy. Learn to work well in teams. Be curious and keep asking questions! Most astronauts have university degrees in science or engineering. Remember Sunita's message: even if things don't go as planned, do your best and things will work out!"
};

// Speech synthesis state
let currentUtterance = null;
let isPaused = false;
let currentSection = 0;

// Initialize AI Tutor
function initializeSpaceTutor() {
    console.log('🚀 Initializing AI Space Tutor...');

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

    console.log('✅ AI Space Tutor initialized successfully');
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
    addTutorMessage(`Starting narration of "Sunita in Space"... 🚀`);
}

// Narrate a specific section
function narrateSection(sectionIndex) {
    if (sectionIndex >= chapterNarration.length) {
        addTutorMessage("That completes the chapter narration! Feel free to ask me any questions about space, gravity, or astronauts. 🌟");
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
            addTutorMessage("Narration complete! Ask me anything about the chapter. 🌍");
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
        if (question.includes(key.toLowerCase())) {
            return value;
        }
    }

    // Specific question patterns
    if (question.includes('how') && (question.includes('float') || question.includes('floating'))) {
        return knowledgeBase["float"];
    }

    if (question.includes('why') && question.includes('fall')) {
        return knowledgeBase["fall off"];
    }

    if (question.includes('upside down')) {
        return knowledgeBase["argentina"];
    }

    if (question.includes('hair') && question.includes('stand')) {
        return knowledgeBase["hair"];
    }

    if (question.includes('border') || question.includes('line') || question.includes('countries')) {
        return knowledgeBase["borders"];
    }

    if (question.includes('become') && question.includes('astronaut')) {
        return knowledgeBase["become astronaut"];
    }

    if (question.includes('kalpana')) {
        return knowledgeBase["kalpana chawla"];
    }

    // General helpful response
    return "That's an interesting question! While I may not have a specific answer, I can tell you that space exploration teaches us amazing things about our universe and our planet. You might find more details by exploring specific topics like: gravity and why we don't float on Earth, life in space without gravity, how Earth looks from space, the moon and its phases, or the inspiring stories of astronauts like Sunita Williams and Kalpana Chawla. Feel free to ask about any of these topics! 🚀";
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
        <div style="margin: 1rem 0; padding: 1rem; background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); border-radius: 12px;">
            <div style="font-weight: 600; color: #1e3a8a; margin-bottom: 0.5rem;">🚀 Space Tutor</div>
            <p style="margin: 0; white-space: pre-line;">${message.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>
        </div>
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
        <div style="margin: 1rem 0; padding: 1rem; background: #e0e7ff; border-radius: 12px;">
            <div style="font-weight: 600; color: #312e81; margin-bottom: 0.5rem;">👤 You</div>
            <p style="margin: 0;">${message}</p>
        </div>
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
window.initializeSpaceTutor = initializeSpaceTutor;

console.log('📚 AI Space Tutor script loaded successfully!');
