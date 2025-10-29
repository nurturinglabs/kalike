/**
 * Kalike - Core Application Class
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
        console.log('🎓 Starting Kalike App...');
        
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
        console.log(`📖 Showing subjects for grade ${grade}`);
        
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
        window.LearnForge.router.navigateTo(`/grade/${grade}`);
    }

    /**
     * Show chapter list for subject
     */
    showChapterList(grade, subject) {
        console.log(`📝 Showing chapters for grade ${grade}, subject ${subject}`);
        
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
        window.LearnForge.router.navigateTo(`/grade/${grade}/${subject}`);
    }

    /**
     * Show specific chapter
     */
    async showChapter(grade, subject, chapter) {
        console.log(`📄 Showing chapter ${chapter} for grade ${grade}, subject ${subject}`);
        
        this.currentGrade = grade;
        this.currentSubject = subject;
        this.currentChapter = chapter;
        
        try {
            // Load chapter content
            const chapterModule = await import(`../content/grades/grade-${grade}/subjects/${subject}/chapters/${chapter}.js`);
            const chapterData = chapterModule.default || chapterModule.chapterData;
            
            // Render chapter
            this.renderChapter(chapterData);
            
            // Update URL
            window.LearnForge.router.navigateTo(`/grade/${grade}/${subject}/${chapter}`);
            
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
            const subjectConfig = await import(`../content/grades/grade-${grade}/subjects/${subject}/subject-config.js`);
            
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
        return `
            <div class="chapter-container">
                <header class="chapter-header">
                    <h1>${chapterData.title}</h1>
                    <p>${chapterData.subtitle}</p>
                </header>
                <div class="chapter-sections">
                    ${chapterData.sections.map(section => `
                        <section class="chapter-section">
                            <h2>${section.title}</h2>
                            <div class="section-content">${section.content}</div>
                        </section>
                    `).join('')}
                </div>
            </div>
        `;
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
}