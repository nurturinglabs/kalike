/**
 * Grade 5 Science - Chapter: Experiments with Water
 * Interactive chapter about floating, sinking, dissolving, and water properties
 */

export const chapterData = {
    id: 'experiments-with-water',
    title: 'Experiments with Water',
    subtitle: 'Discover the fascinating properties of water through fun experiments',

    metadata: {
        estimatedTime: '25-30 minutes',
        difficulty: 'intermediate',
        activities: 4,
        achievements: ['young-scientist', 'water-explorer'],
        standards: ['5-PS1-1', '5-PS1-3']
    },

    hero: {
        title: 'Experiments with Water',
        subtitle: 'Explore floating, sinking, dissolving, and amazing water properties',
        backgroundImage: 'assets/subjects/science/images/water/hero-water-experiments.jpg'
    },

    sections: [
        {
            id: 'introduction',
            title: 'What Floats – What Sinks?',
            type: 'content',
            content: `
                <p>Have you ever wondered why some things float on water while others sink? Let's explore this mystery with Ayesha's story!</p>

                <div class="story-box">
                    <h4>🍳 Ayesha's Puri Experiment</h4>
                    <p>Ayesha was watching her mother make puris. She noticed something interesting - when the puri was first put in hot oil, it sank to the bottom. But as it puffed up, it came up and started floating!</p>
                    <p>One puri didn't puff up and stayed at the bottom. This made Ayesha curious. She took some dough, rolled it into a ball, flattened it, and put it in water. It sank and stayed there!</p>
                </div>

                <div class="think-box">
                    <h4>🤔 Think About This:</h4>
                    <ul>
                        <li>Would a puffed puri float or sink in water?</li>
                        <li>What about a steel plate - would it sink or float?</li>
                        <li>Would a plastic bottle cap sink or float?</li>
                    </ul>
                </div>

                <div class="poem-box">
                    <h4>📜 Why, Oh Why?</h4>
                    <p><em>A wooden boat in water will float,<br>
                    But a needle will sink!<br>
                    Why does this happen? Let me think...</em></p>

                    <p><em>An iron ship will also float,<br>
                    Though it's much heavier than my boat!</em></p>

                    <p><em>But a needle, light as a leaf, thin as a pin,<br>
                    Will sink right in!<br>
                    Why does this happen? Let me think...</em></p>
                </div>
            `
        },

        {
            id: 'floating-sinking',
            title: 'Understanding Floating and Sinking',
            type: 'content',
            content: `
                <p>Whether something floats or sinks depends on more than just its weight. It also depends on its <strong>shape</strong> and how it <strong>spreads out</strong> in water!</p>

                <div class="experiment-grid">
                    <div class="experiment-card">
                        <h4>🥣 Empty Bowl (Katori)</h4>
                        <p>An empty bowl floats on water because it has air trapped inside and spreads its weight over a large area.</p>
                    </div>
                    <div class="experiment-card">
                        <h4>📌 Iron Nail</h4>
                        <p>An iron nail sinks because all its weight is concentrated in a small, dense object.</p>
                    </div>
                    <div class="experiment-card">
                        <h4>🪵 Matchstick</h4>
                        <p>A matchstick floats because wood is less dense than water - it's light and has tiny air pockets inside.</p>
                    </div>
                    <div class="experiment-card">
                        <h4>🧊 Ice Cube</h4>
                        <p>Ice floats on water! This is special - ice is actually less dense than liquid water.</p>
                    </div>
                </div>

                <div class="info-box">
                    <h4>💡 Amazing Fact!</h4>
                    <p>A huge iron ship floats even though it's very heavy! Why? Because it's hollow inside - full of air. The shape matters as much as the material!</p>
                </div>
            `
        },

        {
            id: 'salty-water',
            title: 'The Magic of Salty Water',
            type: 'content',
            content: `
                <div class="story-box">
                    <h4>🥚 Ayesha's Egg Surprise</h4>
                    <p>One morning, Ayesha was asked to boil eggs. She accidentally put too much salt in the water. Something magical happened - the eggs that were at the bottom started to float!</p>
                </div>

                <div class="experiment-highlight">
                    <h4>🍋 Try This: Float a Lemon!</h4>
                    <ol>
                        <li>Take a glass of water and put a lemon in it</li>
                        <li>The lemon will sink or stay just below the surface</li>
                        <li>Now add salt, half a spoon at a time, and stir</li>
                        <li>Watch the lemon slowly rise up and float!</li>
                    </ol>
                    <p><strong>Why does this happen?</strong> Salt makes water "heavier" (more dense), making it easier for things to float!</p>
                </div>

                <div class="info-box special">
                    <h4>🌊 The Dead Sea - Nature's Wonder!</h4>
                    <p>The Dead Sea is the saltiest body of water on Earth. It has about 300 grams of salt in every liter of water - that's 10 times saltier than ocean water!</p>
                    <p>Here's the amazing part: Even if you don't know how to swim, you won't drown in the Dead Sea. You'll float on the water as if lying on it! The water is so salty and dense that it easily holds you up.</p>
                </div>
            `
        },

        {
            id: 'dissolving',
            title: 'What Dissolves - What Doesn\'t?',
            type: 'content',
            content: `
                <div class="story-box">
                    <h4>🍬 Hamid's Sweet Task</h4>
                    <p>Ayesha's cousin Hamid came to visit. Ammi asked him to dissolve sugar in water for making shakkarpara (a sweet dish). Hamid wanted to finish quickly so he could watch TV!</p>
                </div>

                <div class="quick-tips">
                    <h4>⚡ Ways to Dissolve Sugar Quickly:</h4>
                    <ul>
                        <li>Stir it continuously with a spoon</li>
                        <li>Use warm water instead of cold water</li>
                        <li>Break big lumps into smaller pieces</li>
                        <li>Use powdered sugar instead of crystals</li>
                    </ul>
                </div>

                <div class="comparison-grid">
                    <div class="compare-card dissolves">
                        <h4>✅ Things That Dissolve</h4>
                        <ul>
                            <li><strong>Salt</strong> - Dissolves completely, becomes invisible</li>
                            <li><strong>Sugar</strong> - Dissolves and makes water sweet</li>
                            <li><strong>Milk powder</strong> - Mixes and dissolves in water</li>
                        </ul>
                    </div>
                    <div class="compare-card not-dissolves">
                        <h4>❌ Things That Don't Dissolve</h4>
                        <ul>
                            <li><strong>Oil</strong> - Stays as separate droplets</li>
                            <li><strong>Chalk powder</strong> - Settles at the bottom</li>
                            <li><strong>Soil</strong> - Makes water muddy, then settles</li>
                        </ul>
                    </div>
                </div>

                <div class="think-box">
                    <h4>🤔 Think About This:</h4>
                    <p><strong>Q:</strong> Can you see salt after it dissolves in water?</p>
                    <p><strong>A:</strong> No, you can't see it. But it's still there! Taste the water - it's salty!</p>

                    <p><strong>Q:</strong> Where did the salt go?</p>
                    <p><strong>A:</strong> The salt broke into tiny, tiny pieces (so small you can't see them) and mixed evenly throughout the water.</p>
                </div>
            `
        },

        {
            id: 'evaporation',
            title: 'Where Did the Water Go?',
            type: 'content',
            content: `
                <div class="story-box">
                    <h4>☕ The Disappearing Water</h4>
                    <p>One day, Ammi put water on the stove to make tea. She got busy and forgot about it. When she came back, most of the water was gone! Where did it go?</p>
                </div>

                <div class="process-explanation">
                    <h4>💨 Water Turns into Vapor</h4>
                    <p>When water is heated, it slowly changes into water vapor (an invisible gas) and goes into the air. This is called <strong>evaporation</strong>.</p>

                    <div class="evaporation-examples">
                        <h5>Where Do We See Evaporation?</h5>
                        <ul>
                            <li>🌞 Wet clothes dry in the sun</li>
                            <li>🍃 Puddles disappear after rain</li>
                            <li>🧺 Wet hair dries after a bath</li>
                            <li>🏖️ Making salt from sea water</li>
                        </ul>
                    </div>
                </div>

                <div class="quick-tips">
                    <h4>🚀 How to Dry Things Faster:</h4>
                    <ul>
                        <li><strong>Sun:</strong> Keep in sunlight - heat makes water evaporate faster</li>
                        <li><strong>Wind:</strong> Hang in a breezy place - moving air carries vapor away</li>
                        <li><strong>Spread:</strong> Spread things out - more surface means faster drying</li>
                        <li><strong>Squeeze:</strong> Remove excess water first - less water to dry</li>
                    </ul>
                </div>

                <div class="historical-box">
                    <h4>🇮🇳 Dandi March - Freedom and Salt</h4>
                    <p>In 1930, the British government had made a law that Indians couldn't make their own salt - even from sea water! They had to buy expensive salt with heavy taxes.</p>
                    <p>Mahatma Gandhi said, "How can a law stop us from using what nature gives us freely?" He walked from Ahmedabad to Dandi seashore in Gujarat to protest against this unfair law.</p>

                    <div class="salt-making">
                        <h5>How Salt is Made from Sea Water:</h5>
                        <ol>
                            <li>Collect sea water in shallow beds dug in sand</li>
                            <li>Let the water dry in the sun for many days</li>
                            <li>Water evaporates, leaving salt crystals behind</li>
                            <li>Collect the pure white salt from the ground</li>
                        </ol>
                    </div>
                </div>
            `
        },

        {
            id: 'water-properties',
            title: 'Other Amazing Water Properties',
            type: 'content',
            content: `
                <div class="experiment-highlight">
                    <h4>🏃 Racing Drops</h4>
                    <p>Ayesha tried a fun experiment! She put drops of different liquids on her tiffin box lid and tilted it:</p>
                    <ul>
                        <li><strong>Water drops</strong> - Slid down medium fast</li>
                        <li><strong>Oil drops</strong> - Slid down fastest! Less sticky to the surface</li>
                        <li><strong>Sugar solution</strong> - Slid slowly, more thick and sticky</li>
                    </ul>
                    <p>Different liquids flow at different speeds because they have different "stickiness" (called viscosity).</p>
                </div>

                <div class="soap-experiment">
                    <h4>🧼 The Floating Soap Case</h4>
                    <p>When Ayesha dropped the soap case in water, it floated. When she put the soap inside the case, it still floated! Why?</p>
                    <p>The plastic case had trapped air inside. This air made it light enough to float, even with the soap added!</p>
                </div>

                <div class="summary-box">
                    <h4>🎓 What We Learned:</h4>
                    <ul>
                        <li>Floating and sinking depends on weight, shape, and how spread out something is</li>
                        <li>Salty water makes things float more easily</li>
                        <li>Some things dissolve in water, others don't</li>
                        <li>Water evaporates (turns to vapor) when heated or left in sun</li>
                        <li>Different liquids have different properties - thickness, stickiness, etc.</li>
                    </ul>
                </div>
            `
        }
    ],

    assessments: [
        {
            type: 'completion',
            title: 'Chapter Complete!',
            description: 'Congratulations on becoming a young water scientist!',
            achievements: ['young-scientist', 'water-explorer']
        }
    ],

    nextChapter: 'weather-systems',
    previousChapter: 'every-drop-counts'
};

export default chapterData;
