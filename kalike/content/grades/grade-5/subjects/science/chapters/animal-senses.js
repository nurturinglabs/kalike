/**
 * Grade 5 Science - Chapter: Animal Senses
 * Interactive chapter about how animals use their senses
 */

export const chapterData = {
    id: 'animal-senses',
    title: 'Amazing Animal Senses',
    subtitle: 'Discover how animals see, hear, smell, and feel the world around them',
    
    metadata: {
        estimatedTime: '15-20 minutes',
        difficulty: 'beginner',
        activities: 3,
        achievements: ['sense-explorer', 'animal-expert'],
        standards: ['5-LS1-1', 'K-ESS3-1']
    },

    hero: {
        title: 'Amazing Animal Senses',
        subtitle: 'Discover how animals experience the world through their incredible senses',
        backgroundImage: 'assets/subjects/science/images/animals/hero-animal-senses.jpg'
    },

    sections: [
        {
            id: 'introduction',
            title: 'Super Senses in Nature',
            type: 'content',
            content: `
                <p>Did you know that many animals have much better senses than humans? Some animals can see colors we can't see, hear sounds we can't hear, and smell things from miles away!</p>
                <p>Let's explore the amazing world of animal senses and discover how different creatures use their super-powered senses to survive and thrive.</p>
            `
        },
        
        {
            id: 'eagle-vision-demo',
            title: 'Eagle Eyes: Super Vision',
            type: 'interactive-demo',
            demoType: 'eagle-vision',
            content: `
                <p>Eagles have some of the best eyesight in the animal kingdom. They can see things that are 6-8 times farther away than what humans can see clearly!</p>
                <div class="demo-placeholder" data-demo="eagle-vision">
                    <h4>🦅 Interactive Demo: Eagle Vision</h4>
                    <p>Experience what an eagle sees compared to human vision</p>
                    <button class="demo-btn" data-action="start-eagle-demo">Start Eagle Vision Demo</button>
                </div>
            `
        },
        
        {
            id: 'ant-communication-demo', 
            title: 'Ant Highways: Chemical Communication',
            type: 'interactive-demo',
            demoType: 'ant-trail',
            content: `
                <p>Ants create invisible highways using special chemicals called pheromones. Watch how one ant can lead hundreds of others to food!</p>
                <div class="demo-placeholder" data-demo="ant-trail">
                    <h4>🐜 Interactive Demo: Ant Scent Trail</h4>
                    <p>See how ants use chemical trails to communicate</p>
                    <button class="demo-btn" data-action="start-ant-demo">Start Ant Trail Demo</button>
                </div>
            `
        },
        
        {
            id: 'animal-hearing',
            title: 'Super Hearing Champions', 
            type: 'content',
            content: `
                <div class="animal-grid">
                    <div class="animal-card">
                        <h4>🦇 Bats</h4>
                        <p>Use echolocation to "see" with sound waves</p>
                    </div>
                    <div class="animal-card">
                        <h4>🐘 Elephants</h4>
                        <p>Communicate with sounds too low for humans to hear</p>
                    </div>
                    <div class="animal-card">
                        <h4>🐕 Dogs</h4>
                        <p>Hear frequencies twice as high as humans can hear</p>
                    </div>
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
                    question: 'What special chemicals do ants use to create trails?',
                    options: [
                        'Hormones',
                        'Pheromones', 
                        'Enzymes',
                        'Proteins'
                    ],
                    correct: 1,
                    explanation: 'Pheromones are special chemical signals that ants release to communicate with each other and mark trails.'
                },
                {
                    id: 'q2', 
                    question: 'How much better is an eagle's vision compared to humans?',
                    options: [
                        '2-3 times better',
                        '4-5 times better',
                        '6-8 times better',
                        '10-12 times better'
                    ],
                    correct: 2,
                    explanation: 'Eagles can see details 6-8 times farther away than humans can see clearly!'
                }
            ]
        }
    ],
    
    assessments: [
        {
            type: 'completion',
            title: 'Chapter Complete!',
            description: 'Great job learning about animal senses!',
            achievements: ['sense-explorer']
        }
    ],
    
    nextChapter: 'plant-growth',
    previousChapter: null
};

export default chapterData;