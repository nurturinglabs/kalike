/**
 * AI Tutor - Voice Reading and Interactive Teaching
 * Uses Web Speech API for text-to-speech and speech recognition
 */

class AITutor {
    constructor() {
        this.synthesis = window.speechSynthesis;
        this.recognition = null;
        this.currentUtterance = null;
        this.isReading = false;
        this.isListening = false;
        this.conversationHistory = [];
        this.currentTopic = null;
        this.voiceSettings = {
            rate: 0.9,
            pitch: 1.1,
            volume: 1,
            voice: null
        };

        // Full chapter content for Read Mode
        this.fullChapterContent = `Welcome to the fascinating world of Super Senses! I'm going to read you the entire chapter about how animals use their amazing senses to survive and thrive.

Chapter: Super Senses - Amazing Animal Experiences.

Have you ever wondered why animals seem to know things we don't? Let's explore real situations that show how animals have super powers compared to humans!

The Sleeping Dog Mystery. As you walked softly past a sleeping dog, its ears shot up instantly. Even in deep sleep, the dog heard your quiet footsteps from far away! Dogs can hear sounds 4 times fainter than humans can detect!

The Eagle's Sharp Eyes. While eating in the playground, an eagle swooped down and snatched your roti. It spotted this small piece of food from hundreds of meters up in the sky! Eagles can see a mouse from 3 kilometers away!

The Sweet Discovery. You dropped a tiny piece of candy. Within minutes, dozens of ants appeared from nowhere and formed a perfect line to carry it away! Ants can smell food from 10 times farther than humans!

Understanding Animal Super Senses.

Chemical Communication - Pheromones. Ants are master communicators who use invisible chemical messages called pheromones. These are like secret smells that only ants can detect and understand! Pheromones are chemical compounds that ants produce in special glands. Different pheromones mean different things. Some say "food this way," others warn "danger!" Scientists have discovered that ants can create over 20 different chemical messages!

Super Vision Powers. Birds have some of the most advanced vision systems in the animal kingdom. Their eyes are specially designed for their lifestyle! Predator Birds like Hawks and Eagles have eyes facing forward for precise hunting focus. Prey Birds like Pigeons and Chickens have eyes on sides of head to watch for danger from all directions. Owls cannot move their eyes, so they turn their necks 270 degrees! Eagles see 8 times sharper than humans and can spot a rabbit from 2 miles away! Hummingbirds see ultraviolet colors that are invisible to humans!

Amazing Hearing Abilities. Elephants hear sounds too low for humans to detect. Bats use echolocation - they see with sound! Dogs hear high-pitched sounds we can't hear. Snakes have no ears but feel sound vibrations through their bodies.

Bat Echolocation. Bats emit high-frequency sounds, 20,000 to 200,000 hertz, far above what humans can hear! They listen for the echoes. Their brain processes these echoes to create a detailed 3D sound picture of their surroundings. They can detect objects as thin as a human hair! Some bats can detect objects 0.2 millimeters thin. They can identify different insect species by their wing beat patterns. And they emit up to 200 calls per second when closing in on prey!

Dolphin Sonar. Dolphins produce rapid clicking sounds, up to 1,000 clicks per second, in their nasal passages. These clicks travel through water and bounce back from objects. Dolphins can determine an object's size, shape, distance, speed, and even internal structure! Dolphins can echolocate objects up to 100 meters away in murky water. They can tell the difference between objects that differ by less than 1 millimeter. And their sonar is so precise that the US Navy has studied it for underwater detection systems!

Protecting Animals and Their Super Senses. Even with all their amazing abilities, many animals face serious threats from human activities. Here's how we can help protect them and their habitats!

Major Threats to Wildlife. Habitat Loss - Forests cut down for buildings and farms. Hunting and Poaching - Animals killed for fur, tusks, and body parts. Pollution - Chemicals and noise damage animal senses. Climate Change - Temperature changes affect food and shelter.

We can all make a difference by respecting all animals and their habitats, learning more about wildlife and sharing knowledge, reducing waste and pollution in our daily lives, and supporting wildlife conservation efforts.

This concludes the Super Senses chapter. I hope you enjoyed learning about these amazing animal abilities!`;

        this.lessonContent = {
            'ant-communication': {
                title: 'Ant Communication',
                content: `Hello! Let's learn about how ants communicate! Did you know that ants are master communicators? They use invisible chemical messages called pheromones. These are like secret smells that only ants can detect and understand! When a scout ant finds food, it leaves a pheromone trail on its way back home. Other ants can smell this chemical trail and follow it to the food source. The more ants that follow the trail, the stronger it becomes! Scientists have discovered that ants can create over 20 different chemical messages! Some say "food this way," others warn "danger!"`,
                questions: ["What are pheromones?", "How do ants find food?", "Why is the ant trail important?"]
            },
            'eagle-vision': {
                title: 'Eagle Super Vision',
                content: `Let's explore the amazing vision of eagles! Eagles have some of the best eyesight in the animal kingdom. They can see things that are 6 to 8 times farther away than what humans can see clearly! An eagle can spot a small rabbit from 2 miles away while flying high in the sky. That's like being able to read a book from across a football field! Their eyes are specially designed with lots of light-sensing cells and a unique shape that works like a telescope. Eagles also see more colors than humans, including ultraviolet light!`,
                questions: ["How much better is eagle vision than human vision?", "What makes eagle eyes so special?", "Can eagles see colors we can't see?"]
            },
            'bat-echolocation': {
                title: 'Bat Echolocation',
                content: `Now let's discover how bats see with sound! Bats have an amazing ability called echolocation. They emit high-frequency sounds, up to 200,000 hertz, that are far above what humans can hear! When these sound waves hit an object, they bounce back as echoes. The bat's brain processes these echoes to create a detailed 3D sound picture of their surroundings! Bats can detect objects as thin as a human hair and identify different insect species by their wing beat patterns. They can emit up to 200 calls per second when closing in on prey!`,
                questions: ["What is echolocation?", "How do bats use sound to navigate?", "What can bats detect with echolocation?"]
            },
            'dolphin-sonar': {
                title: 'Dolphin Sonar',
                content: `Let's dive into the world of dolphin sonar! Dolphins use sophisticated sonar, similar to bats' echolocation, but underwater! They produce rapid clicking sounds, up to 1,000 clicks per second, in their nasal passages. These clicks travel through water and bounce back from objects. Dolphins can determine an object's size, shape, distance, speed, and even internal structure! Dolphin sonar is so precise that the US Navy has studied it for underwater detection systems. Dolphins can echolocate objects up to 100 meters away in murky water and tell the difference between objects that differ by less than 1 millimeter!`,
                questions: ["How is dolphin sonar similar to bat echolocation?", "What information can dolphins get from their sonar?", "Why is dolphin sonar so impressive?"]
            }
        };

        this.initializeSpeechRecognition();
    }

    initialize() {
        console.log('🤖 Initializing AI Tutor...');
        this.loadVoices();
        this.setupEventListeners();
        // Show mode selection screen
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
        this.speak('Welcome to Read Mode! Press the play button, and I\'ll read the entire Super Senses chapter to you.');
    }

    enterInteractMode() {
        document.getElementById('mode-selection').style.display = 'none';
        document.getElementById('read-mode').style.display = 'none';
        document.getElementById('interact-mode').style.display = 'block';
        this.speak('Welcome to Interact Mode! Ask me anything about Super Senses.');
    }

    exitToModeSelection() {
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

        // Prefer female voices for educational content
        const preferredVoice = voices.find(voice =>
            voice.name.includes('Female') ||
            voice.name.includes('Samantha') ||
            voice.name.includes('Google UK English Female')
        ) || voices.find(voice => voice.lang.startsWith('en')) || voices[0];

        this.voiceSettings.voice = preferredVoice;

        // Populate voice selector
        const voiceSelect = document.getElementById('voice-select');
        if (voiceSelect) {
            voiceSelect.innerHTML = voices
                .filter(voice => voice.lang.startsWith('en'))
                .map(voice => `<option value="${voice.name}">${voice.name}</option>`)
                .join('');

            if (preferredVoice) {
                voiceSelect.value = preferredVoice.name;
            }
        }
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
                this.handleUserSpeech(transcript);
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.stopListening();
            };

            this.recognition.onend = () => {
                this.stopListening();
            };
        }
    }

    setupEventListeners() {
        // Interact Mode - Microphone button
        const zenMic = document.getElementById('zen-microphone');
        if (zenMic) {
            zenMic.addEventListener('click', () => this.toggleListening());
        }

        // Read Mode - Play/Pause button (toggles)
        const playBtn = document.getElementById('read-play-btn');
        if (playBtn) {
            playBtn.addEventListener('click', () => {
                if (this.isReading) {
                    this.pauseReading();
                } else {
                    this.startReading();
                }
            });
        }

        // Voice settings
        const rateSlider = document.getElementById('speech-rate');
        if (rateSlider) {
            rateSlider.addEventListener('input', (e) => {
                this.voiceSettings.rate = parseFloat(e.target.value);
                document.getElementById('rate-value').textContent = e.target.value + 'x';
            });
        }

        const pitchSlider = document.getElementById('speech-pitch');
        if (pitchSlider) {
            pitchSlider.addEventListener('input', (e) => {
                this.voiceSettings.pitch = parseFloat(e.target.value);
                document.getElementById('pitch-value').textContent = e.target.value;
            });
        }

        const voiceSelect = document.getElementById('voice-select');
        if (voiceSelect) {
            voiceSelect.addEventListener('change', (e) => {
                const voices = this.synthesis.getVoices();
                this.voiceSettings.voice = voices.find(v => v.name === e.target.value);
            });
        }

        // Topic buttons
        document.querySelectorAll('.topic-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const topic = e.target.dataset.topic;
                this.selectTopic(topic);
            });
        });

        // Question chips
        document.querySelectorAll('.question-chip').forEach(chip => {
            chip.addEventListener('click', (e) => {
                const question = e.target.textContent;
                this.handleQuestion(question);
            });
        });

        // Load voices when they change
        if (this.synthesis.onvoiceschanged !== undefined) {
            this.synthesis.onvoiceschanged = () => this.loadVoices();
        }
    }

    startReading() {
        if (this.isReading) {
            return;
        }

        this.isReading = true;

        const playBtn = document.getElementById('read-play-btn');
        const waveform = document.getElementById('read-waveform');
        const readStatus = document.getElementById('read-status');
        const readProgress = document.getElementById('read-progress');

        if (playBtn) {
            playBtn.classList.add('speaking');
            playBtn.textContent = '⏸️';
        }
        if (waveform) waveform.style.display = 'block';
        if (readStatus) readStatus.textContent = 'Reading the Super Senses chapter...';
        if (readProgress) readProgress.textContent = 'Listening...';

        this.speak(this.fullChapterContent, () => {
            this.pauseReading();
            if (readStatus) readStatus.textContent = 'Finished reading! Press play to listen again.';
            if (readProgress) readProgress.textContent = 'Chapter complete!';
        });
    }

    pauseReading() {
        this.synthesis.cancel();
        this.isReading = false;

        const playBtn = document.getElementById('read-play-btn');
        const waveform = document.getElementById('read-waveform');
        const readStatus = document.getElementById('read-status');

        if (playBtn) {
            playBtn.classList.remove('speaking');
            playBtn.textContent = '▶️';
        }
        if (waveform) waveform.style.display = 'none';
        if (readStatus) readStatus.textContent = 'Paused. Press play to continue.';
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
            this.speak('Sorry, speech recognition is not supported in your browser. Please try Chrome or Edge.');
            return;
        }

        this.isListening = true;
        this.updateStatus('Listening... Speak now!');

        // Zen mode microphone
        const zenMic = document.getElementById('zen-microphone');
        if (zenMic) {
            zenMic.classList.add('listening');
        }

        // Show waveform
        const waveform = document.getElementById('zen-waveform');
        if (waveform) {
            waveform.style.display = 'block';
        }

        try {
            this.recognition.start();
        } catch (error) {
            console.error('Recognition start error:', error);
            this.stopListening();
        }
    }

    stopListening() {
        this.isListening = false;
        this.updateStatus('Ask me anything about Super Senses...');

        // Zen mode microphone
        const zenMic = document.getElementById('zen-microphone');
        if (zenMic) {
            zenMic.classList.remove('listening');
            zenMic.classList.remove('speaking');
        }

        // Hide waveform
        const waveform = document.getElementById('zen-waveform');
        if (waveform) {
            waveform.style.display = 'none';
        }

        if (this.recognition) {
            try {
                this.recognition.stop();
            } catch (error) {
                // Recognition might already be stopped
            }
        }
    }

    handleUserSpeech(transcript) {
        console.log('User said:', transcript);
        this.addMessage('user', transcript);
        this.handleQuestion(transcript);
    }

    handleQuestion(question) {
        this.addMessage('user', question);

        const questionLower = question.toLowerCase();
        let response = '';

        if (questionLower.includes('pheromone')) {
            response = 'Pheromones are special chemical signals that ants produce to communicate with each other. They can mean different things like "food this way" or "danger ahead!" Ants leave pheromone trails that other ants can smell and follow.';
        } else if (questionLower.includes('eagle') && questionLower.includes('vision')) {
            response = 'Eagles have vision that is 6 to 8 times better than humans! They can spot a small rabbit from 2 miles away. Their eyes have special cells and are shaped like a telescope, allowing them to see incredible detail from far distances.';
        } else if (questionLower.includes('echolocation')) {
            response = 'Echolocation is how bats navigate using sound! They emit high-frequency sounds that bounce off objects and return as echoes. The bat\'s brain processes these echoes to create a 3D sound picture of their surroundings. It\'s like seeing with sound!';
        } else if (questionLower.includes('dolphin') && questionLower.includes('sonar')) {
            response = 'Dolphin sonar is similar to bat echolocation but works underwater! Dolphins make rapid clicking sounds that bounce off fish and objects. They can tell the size, shape, distance, and even if a fish is healthy or sick, just from the echoes!';
        } else if (questionLower.includes('how') || questionLower.includes('what') || questionLower.includes('why')) {
            response = `That's a great question! ${questionLower.includes('ant') ? 'Ants use chemical trails called pheromones to share information.' : questionLower.includes('bat') ? 'Bats use echolocation to navigate in the dark.' : questionLower.includes('dolphin') ? 'Dolphins use sonar clicks to hunt and navigate underwater.' : 'Let me explain more about this topic!'} Would you like me to read the lesson again?`;
        } else {
            response = 'That\'s interesting! I\'m here to help you learn about animal senses. Feel free to ask about ants, eagles, bats, or dolphins!';
        }

        this.speak(response);
        this.addMessage('ai', response);
    }

    speak(text, onEnd = null) {
        // Cancel any ongoing speech
        this.synthesis.cancel();

        this.currentUtterance = new SpeechSynthesisUtterance(text);
        this.currentUtterance.rate = this.voiceSettings.rate;
        this.currentUtterance.pitch = this.voiceSettings.pitch;
        this.currentUtterance.volume = this.voiceSettings.volume;
        this.currentUtterance.voice = this.voiceSettings.voice;

        this.currentUtterance.onstart = () => {
            this.updateAvatar('speaking');
        };

        this.currentUtterance.onend = () => {
            this.updateAvatar('idle');
            if (onEnd) onEnd();
        };

        this.synthesis.speak(this.currentUtterance);
    }

    updateAvatar(state) {
        // Zen mode microphone button
        const zenMic = document.getElementById('zen-microphone');
        if (zenMic) {
            if (state === 'speaking') {
                zenMic.classList.add('speaking');
            } else {
                zenMic.classList.remove('speaking');
            }
        }
    }

    updateStatus(status) {
        const statusEl = document.getElementById('ai-status');
        if (statusEl) {
            statusEl.textContent = status;
        }
    }

    addMessage(type, text) {
        const history = document.getElementById('conversation-history');
        if (!history) return;

        const message = document.createElement('div');
        message.style.cssText = `
            margin-bottom: 0.75rem;
            padding: 0.75rem 1rem;
            background: ${type === 'ai' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)'};
            border-radius: 1rem;
            backdrop-filter: blur(10px);
        `;
        message.innerHTML = `
            <div style="font-size: 0.75rem; opacity: 0.7; margin-bottom: 0.25rem;">${type === 'ai' ? '🤖 AI Tutor' : '👤 You'}</div>
            <div>${text}</div>
        `;

        history.appendChild(message);
        history.scrollTop = history.scrollHeight;

        this.conversationHistory.push({ type, text, timestamp: Date.now() });
    }

    showQuestions() {
        if (!this.currentTopic) return;

        const questionsContainer = document.getElementById('dynamic-questions');
        if (questionsContainer) {
            questionsContainer.innerHTML = this.currentTopic.questions
                .map(q => `<button class="question-chip" onclick="aiTutor.handleQuestion('${q}')">${q}</button>`)
                .join('');
        }
    }
}

// Initialize AI Tutor when DOM is ready
let aiTutor;
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('ai-tutor-content')) {
        aiTutor = new AITutor();
        aiTutor.initialize();
        console.log('✅ AI Tutor initialized!');
    }
});
