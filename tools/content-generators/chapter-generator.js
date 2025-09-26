#!/usr/bin/env node

/**
 * Kalike - Chapter Generator
 * Generates new chapter templates
 */

const fs = require('fs');
const path = require('path');

function generateChapter(grade, subject, title, chapterType = 'standard') {
    const chapterId = title.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const chapterPath = `content/grades/grade-${grade}/subjects/${subject}/chapters/${chapterId}.js`;
    
    // Ensure directory exists
    const chapterDir = path.dirname(chapterPath);
    if (!fs.existsSync(chapterDir)) {
        fs.mkdirSync(chapterDir, { recursive: true });
    }
    
    const template = getChapterTemplate(chapterId, title, subject, chapterType);
    
    fs.writeFileSync(chapterPath, template);
    console.log(`✅ Generated chapter: ${chapterPath}`);
}

function getChapterTemplate(id, title, subject, type) {
    return `/**
 * Grade ${process.env.GRADE || '5'} ${subject.charAt(0).toUpperCase() + subject.slice(1)} - Chapter: ${title}
 * Generated on ${new Date().toISOString()}
 */

export const chapterData = {
    id: '${id}',
    title: '${title}',
    subtitle: 'Chapter subtitle goes here',
    
    metadata: {
        estimatedTime: '15-20 minutes',
        difficulty: 'beginner',
        activities: 1,
        achievements: [],
        standards: []
    },

    hero: {
        title: '${title}',
        subtitle: 'Learning objectives for this chapter',
        backgroundImage: 'assets/subjects/${subject}/images/${id}-hero.jpg'
    },

    sections: [
        {
            id: 'introduction',
            title: 'Introduction',
            type: 'content',
            content: \`
                <p>Chapter introduction goes here.</p>
            \`
        },
        
        {
            id: 'main-content',
            title: 'Main Content',
            type: 'content', 
            content: \`
                <p>Main chapter content goes here.</p>
            \`
        },
        
        {
            id: 'quiz-section',
            title: 'Check Your Understanding',
            type: 'quiz',
            questions: [
                {
                    id: 'q1',
                    question: 'Sample question?',
                    options: [
                        'Option A',
                        'Option B',
                        'Option C', 
                        'Option D'
                    ],
                    correct: 0,
                    explanation: 'Explanation for the correct answer.'
                }
            ]
        }
    ],
    
    assessments: [
        {
            type: 'completion',
            title: 'Chapter Complete!',
            description: 'Great job completing this chapter!',
            achievements: []
        }
    ],
    
    nextChapter: null,
    previousChapter: null
};

export default chapterData;
`;
}

// Command line usage
if (require.main === module) {
    const args = process.argv.slice(2);
    const grade = args.find(arg => arg.startsWith('--grade=')).split('=')[1];
    const subject = args.find(arg => arg.startsWith('--subject=')).split('=')[1];
    const title = args.find(arg => arg.startsWith('--title=')).split('=')[1];
    
    if (!grade || !subject || !title) {
        console.log('Usage: node chapter-generator.js --grade=5 --subject=science --title="Chapter Title"');
        process.exit(1);
    }
    
    generateChapter(grade, subject, title);
}

module.exports = { generateChapter };