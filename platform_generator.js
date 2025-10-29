#!/usr/bin/env node

/**
 * Educational Platform Repository Generator
 * Creates complete folder structure and starter files for multi-grade, multi-subject platform
 * 
 * Usage: node generate-platform.js [platform-name]
 * Example: node generate-platform.js learnforge
 */

const fs = require('fs');
const path = require('path');

// Configuration
const PLATFORM_NAME = process.argv[2] || 'kalike';
const PLATFORM_DISPLAY_NAME = process.argv[3] || 'Kalike';

// Define the complete directory structure
const DIRECTORY_STRUCTURE = [
    // Root level
    '',
    
    // Assets
    'assets',
    'assets/branding',
    'assets/branding/logos',
    'assets/branding/logos/grade-badges',
    'assets/branding/logos/subject-icons',
    'assets/branding/themes',
    'assets/subjects',
    'assets/subjects/science',
    'assets/subjects/science/images',
    'assets/subjects/science/images/animals',
    'assets/subjects/science/images/plants',
    'assets/subjects/science/images/physics',
    'assets/subjects/science/images/chemistry',
    'assets/subjects/science/audio',
    'assets/subjects/science/audio/nature-sounds',
    'assets/subjects/science/audio/lab-sounds',
    'assets/subjects/science/videos',
    'assets/subjects/science/videos/experiments',
    'assets/subjects/science/videos/nature-docs',
    'assets/subjects/mathematics',
    'assets/subjects/mathematics/images',
    'assets/subjects/mathematics/images/geometry',
    'assets/subjects/mathematics/images/graphs',
    'assets/subjects/mathematics/images/manipulatives',
    'assets/subjects/mathematics/audio',
    'assets/subjects/mathematics/audio/counting-sounds',
    'assets/subjects/mathematics/interactive',
    'assets/subjects/mathematics/interactive/calculators',
    'assets/subjects/mathematics/interactive/graphing-tools',
    'assets/subjects/english',
    'assets/subjects/english/images',
    'assets/subjects/english/images/literature',
    'assets/subjects/english/images/grammar-visuals',
    'assets/subjects/english/images/writing-prompts',
    'assets/subjects/english/audio',
    'assets/subjects/english/audio/pronunciation',
    'assets/subjects/english/audio/story-narration',
    'assets/subjects/english/audio/poetry-readings',
    'assets/subjects/english/texts',
    'assets/subjects/english/texts/stories',
    'assets/subjects/english/texts/poems',
    'assets/subjects/social-studies',
    'assets/subjects/social-studies/images',
    'assets/subjects/social-studies/audio',
    'assets/subjects/social-studies/maps',
    'assets/ui',
    'assets/ui/icons',
    'assets/ui/backgrounds',
    'assets/ui/animations',
    
    // Styles
    'styles',
    'styles/core',
    'styles/layout',
    'styles/components',
    'styles/subjects',
    'styles/subjects/science',
    'styles/subjects/science/interactive-demos',
    'styles/subjects/mathematics',
    'styles/subjects/mathematics/interactive-tools',
    'styles/subjects/english',
    'styles/subjects/english/interactive-reading',
    'styles/responsive',
    
    // Scripts
    'scripts',
    'scripts/core',
    'scripts/components',
    'scripts/components/navigation',
    'scripts/components/learning',
    'scripts/components/ui',
    'scripts/subjects',
    'scripts/subjects/science',
    'scripts/subjects/science/demos',
    'scripts/subjects/science/demos/biology',
    'scripts/subjects/science/demos/chemistry',
    'scripts/subjects/science/demos/physics',
    'scripts/subjects/science/assessments',
    'scripts/subjects/mathematics',
    'scripts/subjects/mathematics/tools',
    'scripts/subjects/mathematics/tools/arithmetic',
    'scripts/subjects/mathematics/tools/geometry',
    'scripts/subjects/mathematics/tools/algebra',
    'scripts/subjects/mathematics/assessments',
    'scripts/subjects/english',
    'scripts/subjects/english/tools',
    'scripts/subjects/english/tools/reading',
    'scripts/subjects/english/tools/writing',
    'scripts/subjects/english/tools/literature',
    'scripts/subjects/english/assessments',
    'scripts/utils',
    
    // Content
    'content',
    'content/curriculum',
    'content/curriculum/state-standards',
    'content/curriculum/international',
    'content/grades',
    'content/grades/grade-k',
    'content/grades/grade-k/subjects',
    'content/grades/grade-k/subjects/science',
    'content/grades/grade-k/subjects/science/chapters',
    'content/grades/grade-k/subjects/mathematics',
    'content/grades/grade-k/subjects/mathematics/chapters',
    'content/grades/grade-k/subjects/english',
    'content/grades/grade-k/subjects/english/chapters',
    'content/grades/grade-k/assessments',
    'content/grades/grade-1',
    'content/grades/grade-1/subjects',
    'content/grades/grade-1/assessments',
    'content/grades/grade-2',
    'content/grades/grade-2/subjects',
    'content/grades/grade-2/assessments',
    'content/grades/grade-3',
    'content/grades/grade-3/subjects',
    'content/grades/grade-3/assessments',
    'content/grades/grade-4',
    'content/grades/grade-4/subjects',
    'content/grades/grade-4/assessments',
    'content/grades/grade-5',
    'content/grades/grade-5/subjects',
    'content/grades/grade-5/subjects/science',
    'content/grades/grade-5/subjects/science/chapters',
    'content/grades/grade-5/subjects/mathematics',
    'content/grades/grade-5/subjects/mathematics/chapters',
    'content/grades/grade-5/subjects/english',
    'content/grades/grade-5/subjects/english/chapters',
    'content/grades/grade-5/assessments',
    'content/grades/grade-6',
    'content/grades/grade-6/subjects',
    'content/grades/grade-6/assessments',
    'content/grades/grade-7',
    'content/grades/grade-7/subjects',
    'content/grades/grade-7/assessments',
    'content/grades/grade-8',
    'content/grades/grade-8/subjects',
    'content/grades/grade-8/assessments',
    'content/grades/grade-9',
    'content/grades/grade-9/subjects',
    'content/grades/grade-9/assessments',
    'content/grades/grade-10',
    'content/grades/grade-10/subjects',
    'content/grades/grade-10/assessments',
    'content/grades/grade-11',
    'content/grades/grade-11/subjects',
    'content/grades/grade-11/assessments',
    'content/grades/grade-12',
    'content/grades/grade-12/subjects',
    'content/grades/grade-12/assessments',
    'content/shared',
    'content/shared/vocabulary',
    'content/shared/templates',
    'content/shared/multimedia',
    
    // Data
    'data',
    'data/user-schemas',
    'data/api',
    
    // Admin
    'admin',
    
    // Documentation
    'docs',
    'docs/platform',
    'docs/curriculum',
    'docs/development',
    'docs/content-creation',
    
    // Tests
    'tests',
    'tests/unit',
    'tests/unit/core',
    'tests/unit/components',
    'tests/unit/subjects',
    'tests/integration',
    'tests/e2e',
    'tests/content',
    
    // Tools
    'tools',
    'tools/content-generators',
    'tools/validation',
    'tools/migration',
    'tools/build'
];

// File templates
const FILE_TEMPLATES = {
    // Root files
    'package.json': `{
  "name": "${PLATFORM_NAME}",
  "version": "1.0.0",
  "description": "${PLATFORM_DISPLAY_NAME} - Interactive Multi-Grade Educational Platform",
  "main": "index.html",
  "scripts": {
    "start": "npx http-server -c-1 -p 8080",
    "dev": "npx http-server -c-1 -p 3000",
    "build": "node tools/build/asset-optimizer.js && node tools/build/css-optimizer.js && node tools/build/js-optimizer.js",
    "test": "echo \\"Error: no test specified\\" && exit 1",
    "validate": "node tools/validation/content-validator.js",
    "generate-chapter": "node tools/content-generators/chapter-generator.js"
  },
  "keywords": [
    "education",
    "interactive",
    "learning",
    "k12",
    "science",
    "mathematics",
    "english"
  ],
  "author": "Your Name",
  "license": "MIT",
  "devDependencies": {
    "http-server": "^14.1.1"
  }
}`,

    'README.md': `# ${PLATFORM_DISPLAY_NAME}

Interactive Multi-Grade Educational Platform

## 🎓 Overview

${PLATFORM_DISPLAY_NAME} is a comprehensive, web-based educational platform designed to transform traditional textbook learning into engaging, interactive experiences for students from Kindergarten through 12th grade.

## 🌟 Features

- **Multi-Grade Support**: K-12 content with grade-appropriate interfaces
- **Multi-Subject**: Science, Mathematics, English Language Arts, and more
- **Interactive Demos**: Hands-on simulations and experiments
- **Progress Tracking**: Cross-subject student progress monitoring
- **Standards Aligned**: Common Core, NGSS, and state standards compliance
- **Responsive Design**: Works on desktops, tablets, and mobile devices

## 🚀 Quick Start

1. **Clone the repository:**
   \`\`\`bash
   git clone <your-repo-url>
   cd ${PLATFORM_NAME}
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Start development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in browser:**
   Navigate to \`http://localhost:3000\`

## 📁 Project Structure

\`\`\`
${PLATFORM_NAME}/
├── assets/          # Static assets (images, audio, video)
├── styles/          # CSS organization by components and subjects
├── scripts/         # JavaScript modules and functionality  
├── content/         # Educational content organized by grade/subject
├── data/           # Configuration and data schemas
├── admin/          # Administrative interface
├── docs/           # Documentation
├── tests/          # Testing framework
└── tools/          # Development and content creation tools
\`\`\`

## 🎯 Current Implementation

- **Grade 5 Science**: 22 interactive chapters covering animal senses, ecosystems, physics concepts
- **Core Platform**: Navigation, progress tracking, achievement system
- **Interactive Demos**: Ant communication, eagle vision, chemical reactions

## 🔧 Development

### Adding New Content

1. **New Chapter**: Use the chapter generator
   \`\`\`bash
   npm run generate-chapter -- --grade=5 --subject=science --title="Your Chapter"
   \`\`\`

2. **New Subject**: Follow the subject template in \`docs/development/adding-subjects.md\`

3. **New Grade**: Follow the grade template in \`docs/development/adding-grades.md\`

### Content Validation

\`\`\`bash
npm run validate
\`\`\`

## 📚 Documentation

- [Architecture Overview](docs/platform/architecture.md)
- [Getting Started](docs/platform/getting-started.md)  
- [Content Creation Guide](docs/content-creation/chapter-templates.md)
- [Development Guidelines](docs/development/coding-standards.md)

## 🏗️ Roadmap

### Phase 1: Foundation (Current)
- ✅ Grade 5 Science (22 chapters)
- ✅ Core platform architecture
- ✅ Interactive demo system

### Phase 2: Subject Expansion
- 🔄 Grade 5 Mathematics
- 🔄 Grade 5 English Language Arts
- 🔄 Cross-subject progress tracking

### Phase 3: Grade Expansion  
- 📅 Elementary grades (K-4)
- 📅 Middle school grades (6-8)
- 📅 High school foundation

### Phase 4: Advanced Features
- 📅 Teacher dashboard
- 📅 Parent progress reports
- 📅 Advanced assessments
- 📅 AI-powered tutoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: \`git checkout -b feature/amazing-feature\`
3. Commit changes: \`git commit -m 'Add amazing feature'\`
4. Push to branch: \`git push origin feature/amazing-feature\`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🌟 Acknowledgments

- Inspired by modern pedagogical research on interactive learning
- Built with accessibility and inclusivity in mind
- Designed for educators, by educators
`,

    '.gitignore': `# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Coverage directory used by tools like istanbul
coverage/
*.lcov

# Build outputs
dist/
build/

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE files
.vscode/
.idea/
*.swp
*.swo
*~

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# Logs
logs
*.log

# Temporary files
tmp/
temp/
*.tmp

# User data (local storage)
data/user-data/
`,

    'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${PLATFORM_DISPLAY_NAME} - Interactive Multi-Grade Educational Platform">
    <meta name="keywords" content="education, interactive learning, K-12, science, mathematics, english">
    <title>${PLATFORM_DISPLAY_NAME} - Interactive Learning Platform</title>
    
    <!-- Favicon -->
    <link rel="icon" type="image/svg+xml" href="assets/branding/logos/platform-logo.svg">
    
    <!-- Preload critical CSS -->
    <link rel="preload" href="styles/main.css" as="style">
    
    <!-- Main Stylesheet -->
    <link rel="stylesheet" href="styles/main.css">
    
    <!-- Preconnect to improve performance -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Nunito:wght@300;400;600;700;800&display=swap" rel="stylesheet">
</head>
<body>
    <!-- Loading Screen -->
    <div id="loading-screen" class="loading-screen">
        <div class="loading-spinner"></div>
        <p>Loading ${PLATFORM_DISPLAY_NAME}...</p>
    </div>

    <!-- Main Application Container -->
    <div id="app" class="app-container">
        <!-- Header -->
        <header id="main-header" class="main-header">
            <div class="header-content">
                <div class="logo-section">
                    <img src="assets/branding/logos/platform-logo.svg" alt="${PLATFORM_DISPLAY_NAME}" class="platform-logo">
                    <h1 class="platform-title">${PLATFORM_DISPLAY_NAME}</h1>
                </div>
                <nav class="header-nav">
                    <button id="grade-selector-btn" class="nav-btn">Select Grade</button>
                    <button id="progress-btn" class="nav-btn">My Progress</button>
                    <button id="help-btn" class="nav-btn">Help</button>
                </nav>
            </div>
        </header>

        <!-- Main Content Area -->
        <main id="main-content" class="main-content">
            <!-- Grade Selection Screen (Initial) -->
            <section id="grade-selection" class="grade-selection">
                <div class="selection-container">
                    <h2>Select Your Grade Level</h2>
                    <div class="grade-grid">
                        <div class="grade-card" data-grade="k">
                            <div class="grade-icon">🌱</div>
                            <h3>Kindergarten</h3>
                            <p>Foundation learning with colors, shapes, and basic concepts</p>
                        </div>
                        <div class="grade-card" data-grade="1">
                            <div class="grade-icon">🎨</div>
                            <h3>1st Grade</h3>
                            <p>Building blocks of reading, writing, and number sense</p>
                        </div>
                        <div class="grade-card" data-grade="2">
                            <div class="grade-icon">📚</div>
                            <h3>2nd Grade</h3>
                            <p>Expanding literacy and mathematical thinking</p>
                        </div>
                        <div class="grade-card" data-grade="3">
                            <div class="grade-icon">🔍</div>
                            <h3>3rd Grade</h3>
                            <p>Critical thinking and problem-solving skills</p>
                        </div>
                        <div class="grade-card" data-grade="4">
                            <div class="grade-icon">⚗️</div>
                            <h3>4th Grade</h3>
                            <p>Scientific inquiry and advanced mathematics</p>
                        </div>
                        <div class="grade-card active" data-grade="5">
                            <div class="grade-icon">🧪</div>
                            <h3>5th Grade</h3>
                            <p>Complex systems and abstract thinking</p>
                            <div class="coming-soon">Available Now!</div>
                        </div>
                        <div class="grade-card" data-grade="6">
                            <div class="grade-icon">🧬</div>
                            <h3>6th Grade</h3>
                            <p>Middle school concepts and deeper analysis</p>
                            <div class="coming-soon">Coming Soon</div>
                        </div>
                        <div class="grade-card" data-grade="7">
                            <div class="grade-icon">🌍</div>
                            <h3>7th Grade</h3>
                            <p>Global perspectives and advanced problem solving</p>
                            <div class="coming-soon">Coming Soon</div>
                        </div>
                        <div class="grade-card" data-grade="8">
                            <div class="grade-icon">🎯</div>
                            <h3>8th Grade</h3>
                            <p>Preparation for high school level thinking</p>
                            <div class="coming-soon">Coming Soon</div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Subject Selection Screen -->
            <section id="subject-selection" class="subject-selection hidden">
                <!-- Content loaded dynamically -->
            </section>

            <!-- Chapter Content Area -->
            <section id="chapter-content" class="chapter-content hidden">
                <!-- Content loaded dynamically -->
            </section>
        </main>

        <!-- Footer -->
        <footer id="main-footer" class="main-footer">
            <div class="footer-content">
                <div class="footer-links">
                    <a href="#about">About</a>
                    <a href="#privacy">Privacy</a>
                    <a href="#terms">Terms</a>
                    <a href="#support">Support</a>
                </div>
                <div class="footer-info">
                    <p>&copy; 2024 ${PLATFORM_DISPLAY_NAME}. Making learning interactive and engaging.</p>
                </div>
            </div>
        </footer>
    </div>

    <!-- Achievement Notification -->
    <div id="achievement-notification" class="achievement-notification">
        <div class="achievement-content">
            <div class="achievement-icon">🏆</div>
            <div class="achievement-text">
                <h4>Achievement Unlocked!</h4>
                <p>Great job completing this section!</p>
            </div>
        </div>
    </div>

    <!-- Modal Container -->
    <div id="modal-container" class="modal-container"></div>

    <!-- Scripts -->
    <script src="scripts/main.js" defer></script>
</body>
</html>`,

    // Core CSS
    'styles/main.css': `/*
 * ${PLATFORM_DISPLAY_NAME} - Main Stylesheet
 * Imports all component and layout styles
 */

/* Core Styles */
@import url('./core/reset.css');
@import url('./core/variables.css');
@import url('./core/typography.css');
@import url('./core/themes.css');
@import url('./core/accessibility.css');

/* Layout */
@import url('./layout/grid-system.css');
@import url('./layout/navigation.css');
@import url('./layout/sidebar.css');
@import url('./layout/header.css');
@import url('./layout/footer.css');

/* Components */
@import url('./components/buttons.css');
@import url('./components/cards.css');
@import url('./components/forms.css');
@import url('./components/modals.css');
@import url('./components/progress.css');
@import url('./components/badges.css');
@import url('./components/tooltips.css');
@import url('./components/animations.css');

/* Subject-Specific Styles */
@import url('./subjects/science/science-base.css');
@import url('./subjects/mathematics/math-base.css');
@import url('./subjects/english/english-base.css');

/* Responsive Design */
@import url('./responsive/mobile.css');
@import url('./responsive/tablet.css');
@import url('./responsive/print.css');

/* Main Application Styles */
.app-container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

.main-content {
    flex: 1;
    padding: 2rem;
}

.loading-screen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--gradient-primary);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    color: white;
}

.loading-spinner {
    width: 50px;
    height: 50px;
    border: 4px solid rgba(255, 255, 255, 0.3);
    border-top: 4px solid white;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 1rem;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

.hidden {
    display: none !important;
}

/* Grade Selection */
.grade-selection {
    max-width: 1200px;
    margin: 0 auto;
    text-align: center;
}

.grade-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
    margin-top: 3rem;
}

.grade-card {
    background: white;
    border-radius: 16px;
    padding: 2rem;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    cursor: pointer;
    border: 2px solid transparent;
    position: relative;
}

.grade-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.15);
}

.grade-card.active {
    border-color: var(--primary-color);
    background: linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%);
}

.grade-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.coming-soon {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: var(--accent-color);
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    font-size: 0.75rem;
    font-weight: 600;
}`,

    'styles/core/variables.css': `/*
 * ${PLATFORM_DISPLAY_NAME} - CSS Custom Properties
 * Design system variables for consistent theming
 */

:root {
    /* Primary Colors */
    --primary-color: #667eea;
    --primary-dark: #5a67d8;
    --primary-light: #a5b4fc;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
    
    /* Gradient Definitions */
    --gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --gradient-secondary: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    --gradient-success: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    --gradient-warning: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
    
    /* Subject Colors */
    --science-primary: #10b981;
    --science-secondary: #059669;
    --math-primary: #3b82f6;
    --math-secondary: #2563eb;
    --english-primary: #8b5cf6;
    --english-secondary: #7c3aed;
    
    /* Neutral Colors */
    --white: #ffffff;
    --gray-50: #f9fafb;
    --gray-100: #f3f4f6;
    --gray-200: #e5e7eb;
    --gray-300: #d1d5db;
    --gray-400: #9ca3af;
    --gray-500: #6b7280;
    --gray-600: #4b5563;
    --gray-700: #374151;
    --gray-800: #1f2937;
    --gray-900: #111827;
    --black: #000000;
    
    /* Status Colors */
    --success: #10b981;
    --success-light: #d1fae5;
    --error: #ef4444;
    --error-light: #fee2e2;
    --warning: #f59e0b;
    --warning-light: #fef3c7;
    --info: #3b82f6;
    --info-light: #dbeafe;
    
    /* Typography */
    --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-display: 'Nunito', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-mono: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, 'Courier New', monospace;
    
    /* Font Sizes */
    --text-xs: 0.75rem;    /* 12px */
    --text-sm: 0.875rem;   /* 14px */
    --text-base: 1rem;     /* 16px */
    --text-lg: 1.125rem;   /* 18px */
    --text-xl: 1.25rem;    /* 20px */
    --text-2xl: 1.5rem;    /* 24px */
    --text-3xl: 1.875rem;  /* 30px */
    --text-4xl: 2.25rem;   /* 36px */
    --text-5xl: 3rem;      /* 48px */
    --text-6xl: 3.75rem;   /* 60px */
    
    /* Font Weights */
    --font-light: 300;
    --font-normal: 400;
    --font-medium: 500;
    --font-semibold: 600;
    --font-bold: 700;
    --font-extrabold: 800;
    
    /* Spacing Scale */
    --space-1: 0.25rem;    /* 4px */
    --space-2: 0.5rem;     /* 8px */
    --space-3: 0.75rem;    /* 12px */
    --space-4: 1rem;       /* 16px */
    --space-5: 1.25rem;    /* 20px */
    --space-6: 1.5rem;     /* 24px */
    --space-8: 2rem;       /* 32px */
    --space-10: 2.5rem;    /* 40px */
    --space-12: 3rem;      /* 48px */
    --space-16: 4rem;      /* 64px */
    --space-20: 5rem;      /* 80px */
    --space-24: 6rem;      /* 96px */
    
    /* Border Radius */
    --radius-sm: 0.25rem;  /* 4px */
    --radius-base: 0.5rem; /* 8px */
    --radius-lg: 0.75rem;  /* 12px */
    --radius-xl: 1rem;     /* 16px */
    --radius-2xl: 1.5rem;  /* 24px */
    --radius-full: 50%;
    
    /* Shadows */
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
    --shadow-base: 0 4px 6px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
    --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);
    --shadow-2xl: 0 25px 50px rgba(0, 0, 0, 0.25);
    
    /* Transitions */
    --transition-fast: 0.15s ease;
    --transition-base: 0.3s ease;
    --transition-slow: 0.5s ease;
    
    /* Z-Index Scale */
    --z-dropdown: 1000;
    --z-sticky: 1020;
    --z-fixed: 1030;
    --z-modal-backdrop: 1040;
    --z-modal: 1050;
    --z-popover: 1060;
    --z-tooltip: 1070;
    --z-toast: 1080;
    
    /* Breakpoints */
    --breakpoint-sm: 640px;
    --breakpoint-md: 768px;
    --breakpoint-lg: 1024px;
    --breakpoint-xl: 1280px;
    --breakpoint-2xl: 1536px;
}

/* Dark mode variables (future implementation) */
@media (prefers-color-scheme: dark) {
    :root {
        --background: var(--gray-900);
        --foreground: var(--gray-100);
        --card-background: var(--gray-800);
    }
}`,

    // Core JavaScript
    'scripts/main.js': `/**
 * ${PLATFORM_DISPLAY_NAME} - Main Application Entry Point
 * Initializes the platform and coordinates all modules
 */

// Import core modules
import { App } from './core/app.js';
import { Router } from './core/router.js';
import { StateManager } from './core/state-manager.js';
import { UserManager } from './core/user-manager.js';

// Import UI components
import { GradeSelector } from './components/navigation/grade-selector.js';
import { SubjectMenu } from './components/navigation/subject-menu.js';
import { ProgressTracker } from './components/learning/progress-tracker.js';
import { AchievementSystem } from './components/learning/achievement-system.js';

// Global application state
window.Kalike = {
    app: null,
    router: null,
    state: null,
    user: null,
    components: {}
};

/**
 * Initialize the platform
 */
async function initializePlatform() {
    try {
        console.log('🚀 Initializing ${PLATFORM_DISPLAY_NAME}...');
        
        // Initialize core systems
        window.Kalike.state = new StateManager();
        window.Kalike.user = new UserManager();
        window.Kalike.router = new Router();
        window.Kalike.app = new App();
        
        // Initialize UI components
        window.Kalike.components.gradeSelector = new GradeSelector();
        window.Kalike.components.subjectMenu = new SubjectMenu();
        window.Kalike.components.progressTracker = new ProgressTracker();
        window.Kalike.components.achievementSystem = new AchievementSystem();
        
        // Start the application
        await window.Kalike.app.start();
        
        console.log('✅ ${PLATFORM_DISPLAY_NAME} initialized successfully');
        
        // Hide loading screen
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 300);
        }
        
    } catch (error) {
        console.error('❌ Failed to initialize ${PLATFORM_DISPLAY_NAME}:', error);
        showInitializationError(error);
    }
}

/**
 * Show initialization error to user
 */
function showInitializationError(error) {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.innerHTML = \`
            <div class="error-container">
                <div class="error-icon">⚠️</div>
                <h2>Oops! Something went wrong</h2>
                <p>We're having trouble loading ${PLATFORM_DISPLAY_NAME}. Please refresh the page and try again.</p>
                <button onclick="window.location.reload()" class="retry-btn">Refresh Page</button>
                <details style="margin-top: 1rem; text-align: left; max-width: 400px;">
                    <summary>Technical Details</summary>
                    <pre style="font-size: 0.8rem; background: rgba(255,255,255,0.1); padding: 1rem; border-radius: 8px; margin-top: 0.5rem;">\${error.message}</pre>
                </details>
            </div>
        \`;
    }
}

/**
 * Handle unhandled errors
 */
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    // Could send to error tracking service here
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    event.preventDefault();
});

/**
 * Initialize when DOM is ready
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePlatform);
} else {
    initializePlatform();
}

/**
 * Service Worker registration (future PWA support)
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}`,

    'scripts/core/app.js': `/**
 * ${PLATFORM_DISPLAY_NAME} - Core Application Class
 * Main application controller and coordinator
 */

export class App {
    constructor() {
        this.initialized = false;
        this.currentGrade = null;
        this.currentSubject = null;
        this.currentChapter = null;
        
        // Bind methods
        this.handleGradeSelection = this.handleGradeSelection.bind(this);
        this.handleSubjectSelection = this.handleSubjectSelection.bind(this);
        this.handleChapterSelection = this.handleChapterSelection.bind(this);
    }

    /**
     * Start the application
     */
    async start() {
        console.log('🎓 Starting ${PLATFORM_DISPLAY_NAME} App...');
        
        try {
            // Initialize router
            await this.initializeRouter();
            
            // Load user preferences
            await this.loadUserPreferences();
            
            // Setup event listeners
            this.setupEventListeners();
            
            // Initialize UI
            this.initializeUI();
            
            // Check for saved state
            this.restoreSession();
            
            this.initialized = true;
            console.log('✅ App started successfully');
            
        } catch (error) {
            console.error('❌ Failed to start app:', error);
            throw error;
        }
    }

    /**
     * Initialize router
     */
    async initializeRouter() {
        const router = window.LearnForge.router;
        
        // Define routes
        router.addRoute('/', this.showGradeSelection.bind(this));
        router.addRoute('/grade/:grade', this.showSubjectSelection.bind(this));
        router.addRoute('/grade/:grade/:subject', this.showChapterList.bind(this));
        router.addRoute('/grade/:grade/:subject/:chapter', this.showChapter.bind(this));
        
        // Start routing
        router.start();
    }

    /**
     * Load user preferences from storage
     */
    async loadUserPreferences() {
        const userManager = window.LearnForge.user;
        const preferences = await userManager.getPreferences();
        
        if (preferences.grade) {
            this.currentGrade = preferences.grade;
        }
        if (preferences.subject) {
            this.currentSubject = preferences.subject;
        }
    }

    /**
     * Setup global event listeners
     */
    setupEventListeners() {
        // Grade selection
        document.addEventListener('grade-selected', this.handleGradeSelection);
        
        // Subject selection
        document.addEventListener('subject-selected', this.handleSubjectSelection);
        
        // Chapter selection
        document.addEventListener('chapter-selected', this.handleChapterSelection);
        
        // Progress updates
        document.addEventListener('progress-updated', (event) => {
            window.LearnForge.components.progressTracker.updateProgress(event.detail);
        });
        
        // Achievement unlocked
        document.addEventListener('achievement-unlocked', (event) => {
            window.LearnForge.components.achievementSystem.showAchievement(event.detail);
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', this.handleKeyboardShortcuts.bind(this));
    }

    /**
     * Initialize UI components
     */
    initializeUI() {
        // Show appropriate screen based on current state
        if (!this.currentGrade) {
            this.showGradeSelection();
        } else if (!this.currentSubject) {
            this.showSubjectSelection(this.currentGrade);
        } else {
            this.showChapterList(this.currentGrade, this.currentSubject);
        }
    }

    /**
     * Show grade selection screen
     */
    showGradeSelection() {
        console.log('📚 Showing grade selection');
        
        // Hide other screens
        this.hideAllScreens();
        
        // Show grade selection
        const gradeSelection = document.getElementById('grade-selection');
        if (gradeSelection) {
            gradeSelection.classList.remove('hidden');
        }
        
        // Update URL
        window.LearnForge.router.navigateTo('/');
    }

    /**
     * Show subject selection for grade
     */
    showSubjectSelection(grade) {
        console.log(\`📖 Showing subjects for grade \${grade}\`);
        
        this.currentGrade = grade;
        
        // Save preference
        window.LearnForge.user.savePreference('grade', grade);
        
        // Hide other screens
        this.hideAllScreens();
        
        // Load and show subjects
        window.LearnForge.components.subjectMenu.loadSubjects(grade);
        
        const subjectSelection = document.getElementById('subject-selection');
        if (subjectSelection) {
            subjectSelection.classList.remove('hidden');
        }
        
        // Update URL
        window.LearnForge.router.navigateTo(\`/grade/\${grade}\`);
    }

    /**
     * Show chapter list for subject
     */
    showChapterList(grade, subject) {
        console.log(\`📝 Showing chapters for grade \${grade}, subject \${subject}\`);
        
        this.currentGrade = grade;
        this.currentSubject = subject;
        
        // Save preferences
        window.LearnForge.user.savePreference('grade', grade);
        window.LearnForge.user.savePreference('subject', subject);
        
        // Hide other screens
        this.hideAllScreens();
        
        // Load chapter content area
        this.loadChapterInterface(grade, subject);
        
        // Update URL
        window.LearnForge.router.navigateTo(\`/grade/\${grade}/\${subject}\`);
    }

    /**
     * Show specific chapter
     */
    async showChapter(grade, subject, chapter) {
        console.log(\`📄 Showing chapter \${chapter} for grade \${grade}, subject \${subject}\`);
        
        this.currentGrade = grade;
        this.currentSubject = subject;
        this.currentChapter = chapter;
        
        try {
            // Load chapter content
            const chapterModule = await import(\`../content/grades/grade-\${grade}/subjects/\${subject}/chapters/\${chapter}.js\`);
            const chapterData = chapterModule.default || chapterModule.chapterData;
            
            // Render chapter
            this.renderChapter(chapterData);
            
            // Update URL
            window.LearnForge.router.navigateTo(\`/grade/\${grade}/\${subject}/\${chapter}\`);
            
        } catch (error) {
            console.error('Failed to load chapter:', error);
            this.showError('Failed to load chapter content');
        }
    }

    /**
     * Load chapter interface (sidebar + content area)
     */
    async loadChapterInterface(grade, subject) {
        try {
            // Load subject configuration
            const subjectConfig = await import(\`../content/grades/grade-\${grade}/subjects/\${subject}/subject-config.js\`);
            
            // Hide other screens
            this.hideAllScreens();
            
            // Show chapter content area
            const chapterContent = document.getElementById('chapter-content');
            if (chapterContent) {
                chapterContent.classList.remove('hidden');
                
                // Load chapter navigation
                window.LearnForge.components.chapterSidebar = await this.createChapterSidebar(subjectConfig.default);
            }
            
        } catch (error) {
            console.error('Failed to load chapter interface:', error);
            this.showError('Failed to load subject content');
        }
    }

    /**
     * Handle grade selection
     */
    handleGradeSelection(event) {
        const { grade } = event.detail;
        this.showSubjectSelection(grade);
    }

    /**
     * Handle subject selection
     */
    handleSubjectSelection(event) {
        const { subject } = event.detail;
        this.showChapterList(this.currentGrade, subject);
    }

    /**
     * Handle chapter selection
     */
    handleChapterSelection(event) {
        const { chapter } = event.detail;
        this.showChapter(this.currentGrade, this.currentSubject, chapter);
    }

    /**
     * Handle keyboard shortcuts
     */
    handleKeyboardShortcuts(event) {
        // Escape key - go back
        if (event.key === 'Escape') {
            this.goBack();
        }
        
        // Help key - show help
        if (event.key === 'F1') {
            event.preventDefault();
            this.showHelp();
        }
    }

    /**
     * Hide all main content screens
     */
    hideAllScreens() {
        const screens = [
            'grade-selection',
            'subject-selection', 
            'chapter-content'
        ];
        
        screens.forEach(screenId => {
            const screen = document.getElementById(screenId);
            if (screen) {
                screen.classList.add('hidden');
            }
        });
    }

    /**
     * Go back to previous screen
     */
    goBack() {
        if (this.currentChapter) {
            this.showChapterList(this.currentGrade, this.currentSubject);
            this.currentChapter = null;
        } else if (this.currentSubject) {
            this.showSubjectSelection(this.currentGrade);
            this.currentSubject = null;
        } else if (this.currentGrade) {
            this.showGradeSelection();
            this.currentGrade = null;
        }
    }

    /**
     * Show help dialog
     */
    showHelp() {
        // Implementation for help system
        console.log('Help requested');
    }

    /**
     * Show error message
     */
    showError(message) {
        // Implementation for error display
        console.error('App Error:', message);
    }

    /**
     * Restore previous session
     */
    restoreSession() {
        // Check URL for current state
        const path = window.location.pathname;
        window.LearnForge.router.handleRoute(path);
    }

    /**
     * Render chapter content
     */
    renderChapter(chapterData) {
        const contentArea = document.querySelector('#chapter-content .content-body');
        if (contentArea && chapterData) {
            // Implementation depends on chapter data structure
            contentArea.innerHTML = this.generateChapterHTML(chapterData);
            
            // Initialize any interactive elements
            this.initializeChapterInteractions();
        }
    }

    /**
     * Generate chapter HTML from data
     */
    generateChapterHTML(chapterData) {
        // This would be implemented based on your chapter data structure
        return \`
            <div class="chapter-container">
                <header class="chapter-header">
                    <h1>\${chapterData.title}</h1>
                    <p>\${chapterData.subtitle}</p>
                </header>
                <div class="chapter-sections">
                    \${chapterData.sections.map(section => \`
                        <section class="chapter-section">
                            <h2>\${section.title}</h2>
                            <div class="section-content">\${section.content}</div>
                        </section>
                    \`).join('')}
                </div>
            </div>
        \`;
    }

    /**
     * Initialize chapter interactions
     */
    initializeChapterInteractions() {
        // Initialize demos, quizzes, etc.
        console.log('Initializing chapter interactions');
    }

    /**
     * Create chapter sidebar navigation
     */
    async createChapterSidebar(subjectConfig) {
        // Implementation for chapter navigation sidebar
        return null;
    }
}`,

    // Sample chapter content
    'content/grades/grade-5/subjects/science/chapters/animal-senses.js': `/**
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
            content: \`
                <p>Did you know that many animals have much better senses than humans? Some animals can see colors we can't see, hear sounds we can't hear, and smell things from miles away!</p>
                <p>Let's explore the amazing world of animal senses and discover how different creatures use their super-powered senses to survive and thrive.</p>
            \`
        },
        
        {
            id: 'eagle-vision-demo',
            title: 'Eagle Eyes: Super Vision',
            type: 'interactive-demo',
            demoType: 'eagle-vision',
            content: \`
                <p>Eagles have some of the best eyesight in the animal kingdom. They can see things that are 6-8 times farther away than what humans can see clearly!</p>
                <div class="demo-placeholder" data-demo="eagle-vision">
                    <h4>🦅 Interactive Demo: Eagle Vision</h4>
                    <p>Experience what an eagle sees compared to human vision</p>
                    <button class="demo-btn" data-action="start-eagle-demo">Start Eagle Vision Demo</button>
                </div>
            \`
        },
        
        {
            id: 'ant-communication-demo', 
            title: 'Ant Highways: Chemical Communication',
            type: 'interactive-demo',
            demoType: 'ant-trail',
            content: \`
                <p>Ants create invisible highways using special chemicals called pheromones. Watch how one ant can lead hundreds of others to food!</p>
                <div class="demo-placeholder" data-demo="ant-trail">
                    <h4>🐜 Interactive Demo: Ant Scent Trail</h4>
                    <p>See how ants use chemical trails to communicate</p>
                    <button class="demo-btn" data-action="start-ant-demo">Start Ant Trail Demo</button>
                </div>
            \`
        },
        
        {
            id: 'animal-hearing',
            title: 'Super Hearing Champions', 
            type: 'content',
            content: \`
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
            \`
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
                    question: 'How much better is an eagle\'s vision compared to humans?',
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

export default chapterData;`,

    // Package.json scripts continuation
    'tools/content-generators/chapter-generator.js': `#!/usr/bin/env node

/**
 * ${PLATFORM_DISPLAY_NAME} - Chapter Generator
 * Generates new chapter templates
 */

const fs = require('fs');
const path = require('path');

function generateChapter(grade, subject, title, chapterType = 'standard') {
    const chapterId = title.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const chapterPath = \`content/grades/grade-\${grade}/subjects/\${subject}/chapters/\${chapterId}.js\`;
    
    // Ensure directory exists
    const chapterDir = path.dirname(chapterPath);
    if (!fs.existsSync(chapterDir)) {
        fs.mkdirSync(chapterDir, { recursive: true });
    }
    
    const template = getChapterTemplate(chapterId, title, subject, chapterType);
    
    fs.writeFileSync(chapterPath, template);
    console.log(\`✅ Generated chapter: \${chapterPath}\`);
}

function getChapterTemplate(id, title, subject, type) {
    return \`/**
 * Grade \${process.env.GRADE || '5'} \${subject.charAt(0).toUpperCase() + subject.slice(1)} - Chapter: \${title}
 * Generated on \${new Date().toISOString()}
 */

export const chapterData = {
    id: '\${id}',
    title: '\${title}',
    subtitle: 'Chapter subtitle goes here',
    
    metadata: {
        estimatedTime: '15-20 minutes',
        difficulty: 'beginner',
        activities: 1,
        achievements: [],
        standards: []
    },

    hero: {
        title: '\${title}',
        subtitle: 'Learning objectives for this chapter',
        backgroundImage: 'assets/subjects/\${subject}/images/\${id}-hero.jpg'
    },

    sections: [
        {
            id: 'introduction',
            title: 'Introduction',
            type: 'content',
            content: \\\`
                <p>Chapter introduction goes here.</p>
            \\\`
        },
        
        {
            id: 'main-content',
            title: 'Main Content',
            type: 'content', 
            content: \\\`
                <p>Main chapter content goes here.</p>
            \\\`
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
\`;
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

module.exports = { generateChapter };`
};

// Create directories
console.log('📁 Creating directory structure...');

function createDirectory(dirPath) {
    try {
        fs.mkdirSync(path.join(PLATFORM_NAME, dirPath), { recursive: true });
        console.log(`✅ Created: ${dirPath}/`);
    } catch (error) {
        if (error.code !== 'EEXIST') {
            console.error(`❌ Failed to create ${dirPath}:`, error.message);
        }
    }
}

function createFile(filePath, content = '') {
    try {
        const fullPath = path.join(PLATFORM_NAME, filePath);
        const dir = path.dirname(fullPath);
        
        // Ensure directory exists
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        
        fs.writeFileSync(fullPath, content);
        console.log(`✅ Created: ${filePath}`);
    } catch (error) {
        console.error(`❌ Failed to create ${filePath}:`, error.message);
    }
}

// Main execution
function generatePlatform() {
    console.log(`🚀 Generating ${PLATFORM_DISPLAY_NAME} platform structure...`);
    console.log(`📂 Platform name: ${PLATFORM_NAME}`);
    console.log('');

    // Create root directory
    if (!fs.existsSync(PLATFORM_NAME)) {
        fs.mkdirSync(PLATFORM_NAME);
    }

    // Create all directories
    DIRECTORY_STRUCTURE.forEach(createDirectory);

    console.log('\n📄 Creating initial files...');

    // Create files from templates
    Object.entries(FILE_TEMPLATES).forEach(([filePath, content]) => {
        createFile(filePath, content);
    });

    // Create additional essential files
    createFile('LICENSE', getLicenseText());
    createFile('CONTRIBUTING.md', getContributingText());
    createFile('.editorconfig', getEditorConfigText());
    
    // Create some example assets
    createFile('assets/branding/logos/.gitkeep', '# Logo files go here');
    createFile('assets/subjects/science/images/animals/.gitkeep', '# Animal images go here');
    createFile('assets/ui/icons/.gitkeep', '# UI icons go here');

    console.log(`\n🎉 ${PLATFORM_DISPLAY_NAME} platform generated successfully!`);
    console.log(`\n📋 Next steps:`);
    console.log(`   1. cd ${PLATFORM_NAME}`);
    console.log(`   2. npm install`);
    console.log(`   3. npm run dev`);
    console.log(`   4. Open http://localhost:3000`);
    console.log(`\n📚 Documentation:`);
    console.log(`   - README.md: Getting started guide`);
    console.log(`   - docs/platform/architecture.md: System overview`);
    console.log(`   - docs/development/: Developer guides`);
    console.log(`\n🛠️  Development tools:`);
    console.log(`   - npm run generate-chapter: Create new chapters`);
    console.log(`   - npm run validate: Validate content structure`);
    console.log(`   - npm run build: Optimize for production`);
}

function getLicenseText() {
    return `MIT License

Copyright (c) ${new Date().getFullYear()} ${PLATFORM_DISPLAY_NAME}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;
}

function getContributingText() {
    return `# Contributing to ${PLATFORM_DISPLAY_NAME}

Thank you for your interest in contributing to ${PLATFORM_DISPLAY_NAME}! We welcome contributions from educators, developers, and content creators.

## Ways to Contribute

### 🎓 Educational Content
- Create new chapters and lessons
- Review existing content for accuracy
- Suggest improvements to learning activities
- Add assessments and quizzes

### 💻 Technical Development
- Fix bugs and improve performance
- Add new interactive features
- Enhance accessibility
- Improve mobile responsiveness

### 🎨 Design and UX
- Improve visual design
- Create educational illustrations
- Enhance user experience
- Design new interactive elements

## Getting Started

1. **Fork the repository**
   \`\`\`bash
   git clone https://github.com/your-username/${PLATFORM_NAME}.git
   cd ${PLATFORM_NAME}
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Start development server**
   \`\`\`bash
   npm run dev
   \`\`\`

## Content Creation Guidelines

### Adding New Chapters
Use the chapter generator for consistent structure:
\`\`\`bash
npm run generate-chapter -- --grade=5 --subject=science --title="Your Chapter Title"
\`\`\`

### Content Standards
- **Age-appropriate**: Content must match grade level
- **Accurate**: All scientific/mathematical content must be factually correct
- **Inclusive**: Use inclusive language and diverse examples
- **Interactive**: Include at least one interactive element per chapter

### Code Standards
- **ES6+ JavaScript**: Use modern JavaScript features
- **Modular CSS**: Follow BEM methodology for CSS classes
- **Accessible**: Follow WCAG 2.1 guidelines
- **Responsive**: Test on mobile, tablet, and desktop

## Submission Process

1. **Create a feature branch**
   \`\`\`bash
   git checkout -b feature/your-feature-name
   \`\`\`

2. **Make your changes**
   - Write clear, descriptive commit messages
   - Test your changes thoroughly
   - Update documentation if needed

3. **Run validation**
   \`\`\`bash
   npm run validate
   npm test
   \`\`\`

4. **Submit a Pull Request**
   - Describe what changes you made
   - Include screenshots for UI changes
   - Reference any related issues

## Review Process

All contributions go through a review process:
- **Educational Review**: Content accuracy and age-appropriateness
- **Technical Review**: Code quality and performance
- **Accessibility Review**: WCAG compliance check

## Questions?

- Open an issue for bugs or feature requests
- Start a discussion for general questions
- Email us at contribute@${PLATFORM_NAME}.com

Thank you for helping make learning more engaging and accessible!`;
}

function getEditorConfigText() {
    return `# EditorConfig is awesome: https://EditorConfig.org

# top-most EditorConfig file
root = true

[*]
indent_style = space
indent_size = 4
end_of_line = lf
charset = utf-8
trim_trailing_whitespace = true
insert_final_newline = true

[*.{js,jsx,ts,tsx}]
indent_size = 4

[*.{css,scss,less}]
indent_size = 4

[*.{html,xml}]
indent_size = 4

[*.{json,yml,yaml}]
indent_size = 2

[*.md]
trim_trailing_whitespace = false

[Makefile]
indent_style = tab`;
}

// Execute if run directly
if (require.main === module) {
    generatePlatform();
} else {
    module.exports = { generatePlatform, PLATFORM_NAME, PLATFORM_DISPLAY_NAME };
}