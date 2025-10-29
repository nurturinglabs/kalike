/**
 * Grade 5 Science - Chapter: Every Drop Counts
 * Interactive chapter about water conservation and traditional water management systems
 */

export const chapterData = {
    id: 'every-drop-counts',
    title: 'Every Drop Counts',
    subtitle: 'Discover water conservation and traditional water management in India',

    metadata: {
        estimatedTime: '20-25 minutes',
        difficulty: 'intermediate',
        activities: 4,
        achievements: ['water-warrior', 'conservation-champion'],
        standards: ['5-ESS3-1', '5-ESS2-2']
    },

    hero: {
        title: 'Every Drop Counts',
        subtitle: 'Journey through India\'s ancient water wisdom and modern conservation',
        backgroundImage: 'assets/subjects/science/images/water/hero-water-conservation.jpg'
    },

    sections: [
        {
            id: 'introduction',
            title: 'The Story of Ghadsisar',
            type: 'content',
            content: `
                <p>Imagine a lake that has provided water to an entire city for over 650 years! In the golden desert city of Jaisalmer, Rajasthan, stands the magnificent Ghadsisar lake, built way back in 1367 CE.</p>
                <p>But Ghadsisar is not alone. It's part of an amazing network of nine interconnected lakes, each feeding into the next. This incredible system shows how our ancestors understood the precious value of every single drop of water.</p>
                <div class="info-box">
                    <h4>💧 Did You Know?</h4>
                    <p>Rajasthan receives very little rainfall, yet ancient communities created elaborate systems to capture and store every drop!</p>
                </div>
            `
        },

        {
            id: 'historical-wisdom',
            title: 'Al-Biruni\'s Observations',
            type: 'content',
            content: `
                <p>Nearly a thousand years ago, a scholar named Al-Biruni traveled to India and was amazed by what he saw. He wrote about the incredible water management systems:</p>
                <blockquote class="historical-quote">
                    "They have wells from which water is poured from one into another... The wells are so deep that the water is reached only by many hundreds of steps."
                </blockquote>
                <p>He was describing the magnificent <strong>bavdis</strong> or stepwells - architectural marvels that went deep into the earth to reach groundwater.</p>
                <div class="tradition-grid">
                    <div class="tradition-card">
                        <h4>🏛️ Bavdis (Stepwells)</h4>
                        <p>Deep wells with hundreds of steps to reach water</p>
                    </div>
                    <div class="tradition-card">
                        <h4>💧 Johads</h4>
                        <p>Earth dams to capture rainwater</p>
                    </div>
                    <div class="tradition-card">
                        <h4>🏞️ Lakes & Ponds</h4>
                        <p>Community water storage systems</p>
                    </div>
                </div>
            `
        },

        {
            id: 'rainwater-harvesting',
            title: 'Harvesting Rain in Every Home',
            type: 'content',
            content: `
                <p>In traditional Indian homes, especially in water-scarce regions, every roof became a water collector! The system was beautifully simple yet effective:</p>
                <ol class="process-list">
                    <li><strong>Rain falls on the roof</strong> - The sloping roof becomes a giant collector</li>
                    <li><strong>Water flows through channels</strong> - Gutters guide the water carefully</li>
                    <li><strong>Collected in underground tanks</strong> - Large storage areas called <em>tankas</em></li>
                    <li><strong>Used throughout the year</strong> - Clean water available even in dry months</li>
                </ol>
                <div class="info-box success">
                    <h4>🌟 Smart Design!</h4>
                    <p>These systems filtered water naturally and kept it cool underground. Some tankas could store enough water for an entire year!</p>
                </div>
            `
        },

        {
            id: 'modern-challenges',
            title: 'Water Crisis Today',
            type: 'content',
            content: `
                <p>Today, many of these traditional systems have fallen into disrepair. The result? A water crisis:</p>
                <div class="challenge-grid">
                    <div class="challenge-card">
                        <span class="challenge-icon">🏜️</span>
                        <h4>Dried Wells</h4>
                        <p>Many wells that provided water for centuries have run dry</p>
                    </div>
                    <div class="challenge-card">
                        <span class="challenge-icon">🚛</span>
                        <h4>Water Tankers</h4>
                        <p>Cities now depend on trucks bringing water from far away</p>
                    </div>
                    <div class="challenge-card">
                        <span class="challenge-icon">⚖️</span>
                        <h4>Unequal Access</h4>
                        <p>Not everyone gets the water they need</p>
                    </div>
                </div>
                <p>But there's hope! Communities are coming together to rebuild and restore these traditional systems.</p>
            `
        },

        {
            id: 'revival-efforts',
            title: 'Bringing Water Back',
            type: 'content',
            content: `
                <p>In villages across Rajasthan, inspiring work is happening. Organizations like <strong>Tarun Bharat Sangh</strong> are working with communities to:</p>
                <ul class="action-list">
                    <li>Rebuild old johads and check dams</li>
                    <li>Restore traditional stepwells</li>
                    <li>Teach rainwater harvesting techniques</li>
                    <li>Create community-managed water systems</li>
                </ul>
                <div class="success-story">
                    <h4>🎉 Success Story</h4>
                    <p>In one village, after rebuilding just a few johads, dried-up rivers started flowing again! Wells that had been dry for 20 years filled with water. This shows that when we work with nature, miracles can happen.</p>
                </div>
            `
        },

        {
            id: 'conservation-tips',
            title: 'What Can You Do?',
            type: 'content',
            content: `
                <p>Every drop counts, and YOU can make a difference! Here are actions you can take:</p>
                <div class="tips-grid">
                    <div class="tip-card">
                        <span class="tip-number">1</span>
                        <h4>Fix Leaks</h4>
                        <p>A dripping tap wastes 15 liters per day!</p>
                    </div>
                    <div class="tip-card">
                        <span class="tip-number">2</span>
                        <h4>Shorter Showers</h4>
                        <p>Reduce shower time by 2 minutes, save 20 liters</p>
                    </div>
                    <div class="tip-card">
                        <span class="tip-number">3</span>
                        <h4>Reuse Water</h4>
                        <p>Use leftover water for plants</p>
                    </div>
                    <div class="tip-card">
                        <span class="tip-number">4</span>
                        <h4>Turn Off Taps</h4>
                        <p>Don't let water run while brushing teeth</p>
                    </div>
                    <div class="tip-card">
                        <span class="tip-number">5</span>
                        <h4>Collect Rainwater</h4>
                        <p>Even a small container helps!</p>
                    </div>
                    <div class="tip-card">
                        <span class="tip-number">6</span>
                        <h4>Spread Awareness</h4>
                        <p>Tell others about water conservation</p>
                    </div>
                </div>
            `
        }
    ],

    assessments: [
        {
            type: 'completion',
            title: 'Chapter Complete!',
            description: 'Congratulations on becoming a water conservation champion!',
            achievements: ['water-warrior', 'conservation-champion']
        }
    ],

    nextChapter: 'weather-systems',
    previousChapter: 'seeds-and-seeds'
};

export default chapterData;
