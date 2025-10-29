/**
 * Grade 5 Science - Chapter: Seeds and Seeds
 * Interactive chapter about seed germination, plant growth, and seed dispersal
 */

export const chapterData = {
    id: 'seeds-and-seeds',
    title: 'Seeds and Seeds',
    subtitle: 'Discover the amazing world of seeds, how they sprout, and how plants grow',

    metadata: {
        estimatedTime: '20-25 minutes',
        difficulty: 'beginner',
        activities: 4,
        achievements: ['seed-explorer', 'plant-scientist'],
        standards: ['5-LS1-1', '3-LS1-1']
    },

    hero: {
        title: 'Seeds and Seeds',
        subtitle: 'Explore the journey from tiny seeds to mighty plants',
        backgroundImage: 'assets/subjects/science/images/plants/hero-seeds.jpg'
    },

    sections: [
        {
            id: 'introduction',
            title: 'Gopal\'s Seed Adventure',
            type: 'content',
            content: `
                <p><strong>One Sunday morning</strong>, Gopal was having his breakfast. "Eat quickly or you will miss the school bus!" his mother called out.</p>
                <p>Gopal loved chana. Today he felt that the chana in his dish was especially delicious. His mother told him that she had soaked some chana in water overnight. The soaked chana had been easier to cook and had turned soft and tasty.</p>
                <p>Some of the chana had peeped out of the water. Gopal found that these had grown a tiny stem!</p>
                <p><em>This gave Gopal an idea...</em> What if he could watch seeds grow and transform into plants?</p>
            `
        },

        {
            id: 'seed-sprouting-demo',
            title: 'Watch Seeds Sprout!',
            type: 'interactive-demo',
            demoType: 'seed-sprouting',
            content: `
                <p>Just like Gopal discovered, seeds need water to sprout! Let's see what happens when we soak different seeds.</p>
                <div class="demo-placeholder" data-demo="seed-sprouting">
                    <h4>🌱 Interactive Demo: Seed Sprouting</h4>
                    <p>Soak different seeds and watch them sprout over time</p>
                    <button class="demo-btn" data-action="start-sprouting-demo">Start Sprouting Experiment</button>
                </div>
            `
        },

        {
            id: 'gopal-experiment',
            title: 'Gopal\'s Seed Experiment',
            type: 'content',
            content: `
                <div class="story-box">
                    <h4>Day 1 - Setting Up</h4>
                    <p>Gopal took some chana and soaked them in water. He tied them in a damp cloth and hung the cloth from a wire. He made sure to sprinkle water on the cloth from time to time.</p>

                    <h4>Day 2 - First Changes</h4>
                    <p>The next day, the chana had swollen. Within two days they had sprouted white roots.</p>

                    <h4>Day 5 - Amazing Growth!</h4>
                    <p>After a few days, the chana plants had grown quite a bit, with tiny leaves appearing!</p>

                    <div class="observation-note">
                        <strong>💡 Observation:</strong> Seeds need moisture (water) and warmth to sprout. They don't need soil initially - just water!
                    </div>
                </div>
            `
        },

        {
            id: 'plant-growth-stages',
            title: 'From Seed to Plant',
            type: 'content',
            content: `
                <div class="growth-stages">
                    <div class="stage-card">
                        <div class="stage-icon">🌰</div>
                        <h4>Stage 1: Seed</h4>
                        <p>The seed has a protective coat and contains a baby plant inside with stored food</p>
                    </div>
                    <div class="stage-card">
                        <div class="stage-icon">🌱</div>
                        <h4>Stage 2: Sprouting</h4>
                        <p>When water is absorbed, the seed coat breaks and a tiny root emerges</p>
                    </div>
                    <div class="stage-card">
                        <div class="stage-icon">🪴</div>
                        <h4>Stage 3: Seedling</h4>
                        <p>The stem grows upward and first leaves appear to start making food</p>
                    </div>
                    <div class="stage-card">
                        <div class="stage-icon">🌿</div>
                        <h4>Stage 4: Young Plant</h4>
                        <p>More leaves grow, roots spread, and the plant becomes stronger</p>
                    </div>
                </div>
            `
        },

        {
            id: 'seed-collection',
            title: 'Many Types of Seeds',
            type: 'content',
            content: `
                <p>Seeds come in all shapes, sizes, and colors! Let's explore the amazing variety of seeds around us.</p>

                <div class="seed-types-grid">
                    <div class="seed-card">
                        <h4>🫘 Legumes</h4>
                        <p>Rajma (kidney beans), moong (green gram), chana (chickpeas), masoor (lentils)</p>
                        <span class="seed-fact">These are packed with protein!</span>
                    </div>
                    <div class="seed-card">
                        <h4>🌾 Grains</h4>
                        <p>Rice, wheat, bajra (millet), jowar (sorghum)</p>
                        <span class="seed-fact">Staple foods eaten around the world</span>
                    </div>
                    <div class="seed-card">
                        <h4>🌰 Nuts</h4>
                        <p>Almonds, peanuts, cashews, walnuts</p>
                        <span class="seed-fact">Rich in healthy fats and energy</span>
                    </div>
                    <div class="seed-card">
                        <h4>🥬 Vegetables</h4>
                        <p>Lady's finger (okra), pumpkin, bitter gourd, mustard</p>
                        <span class="seed-fact">Seeds that grow into vegetables we eat</span>
                    </div>
                </div>
            `
        },

        {
            id: 'seed-dispersal-demo',
            title: 'How Seeds Travel',
            type: 'interactive-demo',
            demoType: 'seed-dispersal',
            content: `
                <p>Seeds have amazing ways to travel and spread! Some fly on the wind, some stick to animals, and some float on water.</p>
                <div class="demo-placeholder" data-demo="seed-dispersal">
                    <h4>🌬️ Interactive Demo: Seed Dispersal</h4>
                    <p>See how different seeds spread to new places</p>
                    <button class="demo-btn" data-action="start-dispersal-demo">Explore Seed Travel</button>
                </div>
            `
        },

        {
            id: 'seed-dispersal-types',
            title: 'Seed Dispersal Methods',
            type: 'content',
            content: `
                <div class="dispersal-methods">
                    <div class="method-card">
                        <h4>🌬️ Wind Dispersal</h4>
                        <p><strong>Examples:</strong> Dandelion, maple, drumstick</p>
                        <p>These seeds have special structures like wings or parachutes that help them fly!</p>
                    </div>
                    <div class="method-card">
                        <h4>💦 Water Dispersal</h4>
                        <p><strong>Examples:</strong> Coconut, water lily, lotus</p>
                        <p>These seeds can float and travel long distances on rivers and oceans!</p>
                    </div>
                    <div class="method-card">
                        <h4>🐿️ Animal Dispersal</h4>
                        <p><strong>Examples:</strong> Burdock, xanthium (burr), berries</p>
                        <p>Seeds stick to animal fur or are eaten and deposited elsewhere!</p>
                    </div>
                    <div class="method-card">
                        <h4>💥 Explosive Dispersal</h4>
                        <p><strong>Examples:</strong> Balsam, pea pods, touch-me-not</p>
                        <p>The pod suddenly bursts open and shoots seeds out!</p>
                    </div>
                </div>
            `
        },

        {
            id: 'plants-around-world',
            title: 'Plants from Different Lands',
            type: 'content',
            content: `
                <p>Many plants we see today in India originally came from other parts of the world! Traders, travelers, and explorers brought seeds across continents.</p>

                <div class="world-plants-grid">
                    <div class="plant-origin">
                        <h4>🌎 From the Americas</h4>
                        <ul>
                            <li>🌶️ Chilli peppers</li>
                            <li>🥔 Potatoes</li>
                            <li>🍅 Tomatoes</li>
                            <li>🌽 Corn (maize)</li>
                            <li>🫘 Common beans</li>
                        </ul>
                    </div>
                    <div class="plant-origin">
                        <h4>🌏 From Asia</h4>
                        <ul>
                            <li>🍚 Rice</li>
                            <li>🌾 Wheat</li>
                            <li>🥒 Cucumber</li>
                            <li>🍋 Citrus fruits</li>
                            <li>☕ Tea</li>
                        </ul>
                    </div>
                    <div class="plant-origin">
                        <h4>🌍 From Africa</h4>
                        <ul>
                            <li>☕ Coffee</li>
                            <li>🥜 Peanuts</li>
                            <li>🍉 Watermelon</li>
                            <li>🌾 Sorghum</li>
                            <li>🫘 Black-eyed peas</li>
                        </ul>
                    </div>
                </div>

                <div class="fun-fact">
                    <strong>🌍 Fun Fact:</strong> When Portuguese traders came to India in the 1500s, they brought chilli peppers from South America. Now we can't imagine Indian food without spicy chillies!
                </div>
            `
        },

        {
            id: 'quiz-section',
            title: 'Test Your Knowledge',
            type: 'quiz',
            questions: [
                {
                    id: 'q1',
                    question: 'What do seeds need to start sprouting?',
                    options: [
                        'Only sunlight',
                        'Only soil',
                        'Water and warmth',
                        'Fertilizer'
                    ],
                    correct: 2,
                    explanation: 'Seeds need water and warmth to begin sprouting. The water softens the seed coat and activates the baby plant inside!'
                },
                {
                    id: 'q2',
                    question: 'Which seed dispersal method uses wings or parachutes?',
                    options: [
                        'Water dispersal',
                        'Animal dispersal',
                        'Wind dispersal',
                        'Explosive dispersal'
                    ],
                    correct: 2,
                    explanation: 'Wind dispersal! Seeds like dandelions and maple have special structures that help them fly on the wind.'
                },
                {
                    id: 'q3',
                    question: 'What was the first sign that Gopal\'s soaked chana was sprouting?',
                    options: [
                        'Green leaves appeared',
                        'A tiny white root grew',
                        'The seed turned red',
                        'Flowers bloomed'
                    ],
                    correct: 1,
                    explanation: 'The first sign was a tiny white root sprouting from the chana! Roots always emerge first to anchor the plant and absorb water.'
                },
                {
                    id: 'q4',
                    question: 'Which continent did chilli peppers originally come from?',
                    options: [
                        'Asia',
                        'Africa',
                        'The Americas',
                        'Europe'
                    ],
                    correct: 2,
                    explanation: 'Chilli peppers came from the Americas! Portuguese traders brought them to India in the 1500s, and now they\'re essential in Indian cooking.'
                }
            ]
        }
    ],

    assessments: [
        {
            type: 'completion',
            title: 'Chapter Complete!',
            description: 'Excellent work learning about seeds and plant growth!',
            achievements: ['seed-explorer']
        }
    ],

    nextChapter: 'plant-growth',
    previousChapter: 'animal-senses'
};

export default chapterData;
