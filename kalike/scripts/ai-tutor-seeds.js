/**
 * AI Tutor - Seeds and Seeds Chapter
 * Voice Reading and Interactive Teaching for Seeds Chapter
 */

class AITutor {
    constructor() {
        this.synthesis = window.speechSynthesis;
        this.recognition = null;
        this.currentUtterance = null;
        this.isReading = false;
        this.isListening = false;
        this.conversationHistory = [];
        this.voiceSettings = {
            rate: 0.9,
            pitch: 1.1,
            volume: 1,
            voice: null
        };

        // Full chapter content for Read Mode - Seeds and Seeds
        this.fullChapterContent = `Welcome to the fascinating world of Seeds and Seeds! I'm going to read you the entire chapter about seed germination, plant growth, and how seeds travel.

Chapter: Seeds and Seeds - The Amazing Journey from Seed to Plant.

Gopal's Seed Adventure. One Sunday morning, Gopal was having his breakfast. "Eat quickly or you will miss the school bus!" his mother called out. Gopal loved chana. Today he felt that the chana in his dish was especially delicious. His mother told him that she had soaked some chana in water overnight. The soaked chana had been easier to cook and had turned soft and tasty. Some of the chana had peeped out of the water. Gopal found that these had grown a tiny stem! This gave Gopal an idea. What if he could watch seeds grow and transform into plants?

Watch Seeds Sprout! Just like Gopal discovered, seeds need water to sprout! When you soak seeds in water, amazing changes begin to happen inside them.

Gopal's Seed Experiment. Day 1 - Setting Up. Gopal took some chana and soaked them in water. He tied them in a damp cloth and hung the cloth from a wire. He made sure to sprinkle water on the cloth from time to time.

Day 2 - First Changes. The next day, the chana had swollen. Within two days they had sprouted white roots.

Day 5 - Amazing Growth! After a few days, the chana plants had grown quite a bit, with tiny leaves appearing!

Here's an important observation: Seeds need moisture, that is water, and warmth to sprout. They don't need soil initially - just water!

From Seed to Plant - The Four Stages of Growth.

Stage 1: The Seed. The seed has a protective coat and contains a baby plant inside with stored food.

Stage 2: Sprouting. When water is absorbed, the seed coat breaks and a tiny root emerges. This is called germination.

Stage 3: The Seedling. The stem grows upward and first leaves appear to start making food through photosynthesis.

Stage 4: Young Plant. More leaves grow, roots spread deeper into the soil, and the plant becomes stronger and more established.

Many Types of Seeds. Seeds come in all shapes, sizes, and colors! Let's explore the amazing variety of seeds around us.

Legumes. These include Rajma or kidney beans, moong or green gram, chana or chickpeas, and masoor or lentils. These are packed with protein and are very nutritious!

Grains. These include rice, wheat, bajra or millet, and jowar or sorghum. These are staple foods eaten around the world and provide us with energy.

Nuts. These include almonds, peanuts, cashews, and walnuts. They are rich in healthy fats and energy.

Vegetable Seeds. These include lady's finger or okra, pumpkin, bitter gourd, and mustard. These are seeds that grow into vegetables we eat.

How Seeds Travel - Seed Dispersal Methods. Seeds have amazing ways to travel and spread! They need to move away from the parent plant to find new places to grow.

Wind Dispersal. Examples include dandelion, maple, and drumstick. These seeds have special structures like wings or parachutes that help them fly through the air! The wind carries them to new locations where they can grow.

Water Dispersal. Examples include coconut, water lily, and lotus. These seeds can float and travel long distances on rivers and oceans! Coconuts can float across entire oceans and still sprout on distant shores.

Animal Dispersal. Examples include burdock, xanthium or burr, and berries. Seeds stick to animal fur with tiny hooks, or are eaten by animals and deposited elsewhere in their droppings! This helps seeds travel many kilometers.

Explosive Dispersal. Examples include balsam, pea pods, and touch-me-not plants. The pod suddenly bursts open and shoots seeds out with great force! Some plants can shoot their seeds several meters away.

Plants from Different Lands. Many plants we see today in India originally came from other parts of the world! Traders, travelers, and explorers brought seeds across continents.

From the Americas. These include chilli peppers, potatoes, tomatoes, corn or maize, and common beans. Can you imagine Indian food without chillies? But they only arrived here about 500 years ago!

From Asia. These include rice, wheat, cucumber, citrus fruits, and tea. These crops originated in different parts of Asia and spread across the continent.

From Africa. These include coffee, peanuts, watermelon, sorghum, and black-eyed peas. Africa has given us many important crops that we use today.

Here's a fun fact: When Portuguese traders came to India in the 1500s, they brought chilli peppers from South America. Before that, there were no chillies in Indian food! Now we can't imagine Indian cuisine without spicy chillies!

Remember, seeds are amazing! They can survive for long periods waiting for the right conditions. They can travel thousands of kilometers. And from a tiny seed, a massive tree can grow! Seeds are truly nature's miracle packages, containing everything needed to create new plant life.

This concludes the Seeds and Seeds chapter. I hope you enjoyed learning about these amazing plant beginnings! Remember to observe seeds around you and try your own sprouting experiments at home.`;

        // Knowledge base for answering questions about seeds
        this.seedsKnowledge = {
            'sprouting': 'Seeds need water and warmth to sprout. When you soak seeds, they absorb water, swell up, and the seed coat breaks. A tiny root emerges first, followed by the stem and leaves.',
            'germination': 'Germination is the process when a seed begins to grow into a new plant. It starts when the seed absorbs water and ends when the first leaves appear.',
            'gopal': 'Gopal discovered that soaked chana seeds sprouted tiny stems. He conducted an experiment by tying soaked chana in a damp cloth and sprinkling water on it. Within two days, white roots sprouted, and after five days, tiny leaves appeared.',
            'water': 'Water is essential for seeds to sprout. It softens the seed coat and activates the baby plant inside. Seeds can sprout without soil, but they need moisture.',
            'dispersal': 'Seed dispersal is how seeds spread to new locations. There are four main methods: wind dispersal using wings or parachutes, water dispersal by floating, animal dispersal by sticking to fur or being eaten, and explosive dispersal where pods burst open.',
            'wind': 'Wind dispersal happens with seeds like dandelion, maple, and drumstick. These seeds have special structures like wings or parachutes that help them fly through the air to new locations.',
            'animals': 'Animals help spread seeds in two ways: seeds with hooks stick to their fur and are carried away, or animals eat fruits and the seeds pass through their digestive system and are deposited far from the parent plant.',
            'coconut': 'Coconuts use water dispersal. They can float on ocean water for long distances and still remain viable. This is why coconut palms grow on tropical beaches all around the world.',
            'chilli': 'Chilli peppers originally came from South America. Portuguese traders brought them to India in the 1500s. Before that, there were no chillies in Indian food! Now they are essential to Indian cuisine.',
            'legumes': 'Legumes include rajma (kidney beans), moong (green gram), chana (chickpeas), and masoor (lentils). They are packed with protein and very nutritious.',
            'stages': 'Seeds grow through four stages: First, the seed with its protective coat and stored food. Second, sprouting when the root emerges. Third, the seedling when stem and leaves appear. Fourth, the young plant when more leaves and roots develop.',
            'root': 'The root is always the first part to emerge from a sprouting seed. It grows downward to anchor the plant and absorb water and nutrients from the soil.',
            'protection': 'Seeds have a hard protective coat that keeps the baby plant inside safe until conditions are right for growth. This coat can protect seeds for months or even years.',
            'food': 'Many of our foods come from seeds! Grains like rice and wheat are seeds. Legumes like beans and lentils are seeds. Nuts are seeds. Even coffee and cocoa come from seeds.'
        };

        this.initializeSpeechRecognition();
    }

    initialize() {
        console.log('🌱 Initializing AI Tutor for Seeds and Seeds...');
        this.loadVoices();
        this.showModeSelection();
    }

    showModeSelection() {
        document.getElementById('mode-selection').style.display = 'flex';
        document.getElementById('read-mode').style.display = 'none';
        document.getElementById('interact-mode').style.display = 'none';
    }

    enterReadMode() {
        document.getElementById('mode-selection').style.display = 'none';
        document.getElementById('read-mode').style.display = 'block';
        document.getElementById('interact-mode').style.display = 'none';
        this.speak('Welcome to Read Mode! Press the play button, and I\'ll read the entire Seeds and Seeds chapter to you.');
    }

    enterInteractMode() {
        document.getElementById('mode-selection').style.display = 'none';
        document.getElementById('read-mode').style.display = 'none';
        document.getElementById('interact-mode').style.display = 'block';
        this.speak('Welcome to Interact Mode! Ask me anything about seeds, sprouting, and plant growth.');
    }

    backToModeSelection() {
        this.synthesis.cancel();
        this.isReading = false;
        this.isListening = false;
        if (this.recognition) {
            try { this.recognition.stop(); } catch (e) {}
        }
        this.showModeSelection();
    }

    loadVoices() {
        const voices = this.synthesis.getVoices();
        const preferredVoice = voices.find(voice =>
            voice.name.includes('Female') ||
            voice.name.includes('Samantha') ||
            voice.name.includes('Google UK English Female')
        ) || voices.find(voice => voice.lang.startsWith('en')) || voices[0];

        this.voiceSettings.voice = preferredVoice;
    }

    initializeSpeechRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';

            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                console.log('Heard:', transcript);
                this.handleUserQuestion(transcript);
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.isListening = false;
                document.getElementById('listening-status').textContent = 'Error listening. Please try again.';
                document.getElementById('voice-visualizer').style.display = 'none';
            };

            this.recognition.onend = () => {
                this.isListening = false;
                document.getElementById('voice-visualizer').style.display = 'none';
            };
        }
    }

    speak(text, callback) {
        this.synthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = this.voiceSettings.voice;
        utterance.rate = this.voiceSettings.rate;
        utterance.pitch = this.voiceSettings.pitch;
        utterance.volume = this.voiceSettings.volume;

        if (callback) {
            utterance.onend = callback;
        }

        this.currentUtterance = utterance;
        this.synthesis.speak(utterance);
    }

    startReading() {
        if (this.isReading) {
            this.pauseReading();
            return;
        }

        this.isReading = true;

        const playBtn = document.getElementById('read-play-btn');
        const waveform = document.getElementById('read-waveform');

        if (playBtn) {
            playBtn.classList.add('speaking');
            playBtn.textContent = '⏸️';
        }
        if (waveform) waveform.style.display = 'flex';

        // Update progress ring
        this.updateProgressRing(0);

        this.speak(this.fullChapterContent, () => {
            this.pauseReading();
            this.updateProgressRing(100);
        });
    }

    pauseReading() {
        this.synthesis.cancel();
        this.isReading = false;

        const playBtn = document.getElementById('read-play-btn');
        const waveform = document.getElementById('read-waveform');

        if (playBtn) {
            playBtn.classList.remove('speaking');
            playBtn.textContent = '▶️';
        }
        if (waveform) waveform.style.display = 'none';
    }

    updateProgressRing(percentage) {
        const ring = document.getElementById('progress-ring');
        if (ring) {
            const circumference = 2 * Math.PI * 140; // radius = 140
            const offset = circumference - (percentage / 100) * circumference;
            ring.style.strokeDashoffset = offset;
        }
    }

    toggleListening() {
        if (this.isListening) {
            this.stopListening();
        } else {
            this.startListening();
        }
    }

    startListening() {
        if (!this.recognition) {
            alert('Speech recognition is not supported in your browser. Please use Chrome, Edge, or Safari.');
            return;
        }

        this.isListening = true;
        document.getElementById('listening-status').textContent = 'Listening... Ask your question now';
        document.getElementById('voice-visualizer').style.display = 'flex';
        document.getElementById('zen-microphone').style.background = 'rgba(240,147,251,0.2)';

        try {
            this.recognition.start();
        } catch (e) {
            console.error('Recognition start error:', e);
        }
    }

    stopListening() {
        this.isListening = false;
        document.getElementById('listening-status').textContent = 'Click the microphone to ask about seeds and plants';
        document.getElementById('voice-visualizer').style.display = 'none';
        document.getElementById('zen-microphone').style.background = 'rgba(255,255,255,0.03)';

        if (this.recognition) {
            try { this.recognition.stop(); } catch (e) {}
        }
    }

    handleUserQuestion(question) {
        console.log('Processing question:', question);
        this.stopListening();

        document.getElementById('listening-status').textContent = 'Thinking...';

        // Find relevant answer from knowledge base
        const answer = this.findAnswer(question);

        setTimeout(() => {
            document.getElementById('listening-status').textContent = 'Speaking...';
            this.speak(answer, () => {
                document.getElementById('listening-status').textContent = 'Click the microphone to ask another question';
            });
        }, 500);
    }

    findAnswer(question) {
        const lowerQuestion = question.toLowerCase();

        // Check for keywords and return appropriate answers
        if (lowerQuestion.includes('sprout') || lowerQuestion.includes('germinate') || lowerQuestion.includes('grow')) {
            return this.seedsKnowledge.sprouting;
        }
        if (lowerQuestion.includes('gopal')) {
            return this.seedsKnowledge.gopal;
        }
        if (lowerQuestion.includes('water') || lowerQuestion.includes('moisture')) {
            return this.seedsKnowledge.water;
        }
        if (lowerQuestion.includes('dispersal') || lowerQuestion.includes('spread') || lowerQuestion.includes('travel')) {
            return this.seedsKnowledge.dispersal;
        }
        if (lowerQuestion.includes('wind') || lowerQuestion.includes('dandelion') || lowerQuestion.includes('maple')) {
            return this.seedsKnowledge.wind;
        }
        if (lowerQuestion.includes('animal') || lowerQuestion.includes('bird') || lowerQuestion.includes('eaten')) {
            return this.seedsKnowledge.animals;
        }
        if (lowerQuestion.includes('coconut') || lowerQuestion.includes('float')) {
            return this.seedsKnowledge.coconut;
        }
        if (lowerQuestion.includes('chilli') || lowerQuestion.includes('pepper') || lowerQuestion.includes('america')) {
            return this.seedsKnowledge.chilli;
        }
        if (lowerQuestion.includes('legume') || lowerQuestion.includes('bean') || lowerQuestion.includes('lentil') || lowerQuestion.includes('chana')) {
            return this.seedsKnowledge.legumes;
        }
        if (lowerQuestion.includes('stage') || lowerQuestion.includes('phase')) {
            return this.seedsKnowledge.stages;
        }
        if (lowerQuestion.includes('root')) {
            return this.seedsKnowledge.root;
        }
        if (lowerQuestion.includes('coat') || lowerQuestion.includes('protect')) {
            return this.seedsKnowledge.protection;
        }
        if (lowerQuestion.includes('food') || lowerQuestion.includes('eat')) {
            return this.seedsKnowledge.food;
        }

        // Default answer
        return `That's an interesting question about seeds! Seeds are fascinating because they contain everything needed to grow a new plant. They can wait for the right conditions for months or even years, then sprout when they get water and warmth. Try asking me about sprouting, seed dispersal, Gopal's experiment, or different types of seeds!`;
    }
}

// Initialize AI Tutor when page loads
let aiTutor;
window.addEventListener('DOMContentLoaded', () => {
    aiTutor = new AITutor();
    aiTutor.initialize();

    // Load voices when they become available
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = () => aiTutor.loadVoices();
    }
});
