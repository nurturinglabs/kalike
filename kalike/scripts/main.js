/**
 * Kalike Educational Platform - Main JavaScript
 * Handles navigation and interactivity for the learning platform
 */

console.log('🎓 Loading Kalike Platform...');

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM ready, initializing Kalike...');

    // Hide loading screen
    hideLoadingScreen();

    // Setup event listeners
    setupEventListeners();

    // Show initial grade selection screen
    showScreen('grade-selection');

    console.log('✨ Kalike Platform initialized successfully!');
});

/**
 * Hide the loading screen with fade effect
 */
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 300);
    }
}

/**
 * Setup all event listeners for navigation
 */
function setupEventListeners() {
    // Grade selection cards
    const gradeCards = document.querySelectorAll('.grade-card:not(.coming-soon)');
    gradeCards.forEach(card => {
        card.addEventListener('click', function() {
            const grade = this.getAttribute('data-grade');
            selectGrade(grade);
        });
    });

    // Subject selection cards
    const subjectCards = document.querySelectorAll('.subject-card:not(.coming-soon)');
    subjectCards.forEach(card => {
        card.addEventListener('click', function() {
            const subject = this.getAttribute('data-subject');
            selectSubject(subject);
        });
    });

    // Chapter cards
    const chapterCards = document.querySelectorAll('.chapter-card:not(.coming-soon)');
    chapterCards.forEach(card => {
        card.addEventListener('click', function() {
            const chapter = this.getAttribute('data-chapter');
            openChapter(chapter);
        });
    });

    // Header navigation buttons
    const gradeSelectorBtn = document.getElementById('grade-selector-btn');
    if (gradeSelectorBtn) {
        gradeSelectorBtn.addEventListener('click', () => showScreen('grade-selection'));
    }

    const progressBtn = document.getElementById('progress-btn');
    if (progressBtn) {
        progressBtn.addEventListener('click', showProgress);
    }

    const helpBtn = document.getElementById('help-btn');
    if (helpBtn) {
        helpBtn.addEventListener('click', showHelp);
    }

    // Footer links
    setupFooterLinks();
}

/**
 * Show a specific screen and hide others
 */
function showScreen(screenId) {
    const screens = ['grade-selection', 'subject-selection', 'chapter-list', 'chapter-content'];

    screens.forEach(id => {
        const screen = document.getElementById(id);
        if (screen) {
            if (id === screenId) {
                screen.classList.remove('hidden');
                // Scroll to top when showing new screen
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                screen.classList.add('hidden');
            }
        }
    });
}

/**
 * Handle grade selection
 */
function selectGrade(grade) {
    console.log(`Grade ${grade} selected`);

    // Store selection in sessionStorage
    sessionStorage.setItem('selectedGrade', grade);

    // Show subject selection
    showScreen('subject-selection');

    // Show achievement notification
    showAchievement('Grade Selected!', `You've selected Grade ${grade}. Ready to explore?`);
}

/**
 * Handle subject selection
 */
function selectSubject(subject) {
    console.log(`Subject ${subject} selected`);

    // Store selection in sessionStorage
    sessionStorage.setItem('selectedSubject', subject);

    // Show chapter list
    showScreen('chapter-list');

    // Show achievement notification
    const subjectNames = {
        'science': '🔬 Science',
        'mathematics': '📊 Mathematics',
        'english': '📝 English',
        'social-studies': '🏛️ Social Studies'
    };

    showAchievement('Subject Selected!', `Let's explore ${subjectNames[subject] || subject}!`);
}

/**
 * Open a specific chapter
 */
function openChapter(chapter) {
    console.log(`Opening chapter: ${chapter}`);

    // Store chapter in sessionStorage
    sessionStorage.setItem('selectedChapter', chapter);

    // Show achievement notification
    showAchievement('Chapter Opening!', 'Get ready for an interactive learning experience!');

    // Navigate to chapter page
    setTimeout(() => {
        if (chapter === 'animal-senses') {
            window.location.href = 'animal-senses-tabbed.html';
        } else if (chapter === 'seeds-and-seeds') {
            window.location.href = 'seeds-and-seeds-tabbed.html';
        } else if (chapter === 'every-drop-counts') {
            window.location.href = 'every-drop-counts-tabbed.html';
        } else if (chapter === 'experiments-with-water') {
            window.location.href = 'experiments-with-water-tabbed.html';
        } else if (chapter === 'walls-tell-stories') {
            window.location.href = 'walls-tell-stories-tabbed.html';
        } else if (chapter === 'sunita-in-space') {
            window.location.href = 'sunita-in-space-tabbed.html';
        } else if (chapter === 'what-if-it-finishes') {
            window.location.href = 'what-if-it-finishes-tabbed.html';
        } else if (chapter === 'a-shelter-so-high') {
            window.location.href = 'a-shelter-so-high-tabbed.html';
        } else if (chapter === 'when-the-earth-shook') {
            window.location.href = 'when-the-earth-shook-tabbed.html';
        } else if (chapter === 'blow-hot-blow-cold') {
            window.location.href = 'blow-hot-blow-cold-tabbed.html';
        } else if (chapter === 'whose-forests') {
            window.location.href = 'whose-forests-tabbed.html';
        } else if (chapter === 'seed-farmer-story') {
            window.location.href = 'seed-farmer-story-tabbed.html';
        } else {
            // For other chapters, show coming soon message
            alert(`Chapter "${chapter}" is coming soon!\n\nWe're working on bringing more interactive content to Kalike.`);
        }
    }, 500);
}

/**
 * Go back to grades screen
 */
function goBackToGrades() {
    showScreen('grade-selection');
    sessionStorage.removeItem('selectedGrade');
}

/**
 * Go back to subjects screen
 */
function goBackToSubjects() {
    showScreen('subject-selection');
    sessionStorage.removeItem('selectedSubject');
}

/**
 * Show progress modal
 */
function showProgress() {
    const grade = sessionStorage.getItem('selectedGrade') || 'Not selected';
    const subject = sessionStorage.getItem('selectedSubject') || 'Not selected';

    showModal('My Progress', `
        <div style="padding: 1rem;">
            <h4 style="margin-bottom: 1rem; color: #4299e1;">Learning Journey</h4>
            <div style="background: #f7fafc; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;">
                <p><strong>Current Grade:</strong> ${grade === '5' ? 'Grade 5' : grade}</p>
                <p><strong>Current Subject:</strong> ${subject === 'science' ? '🔬 Science' : subject}</p>
            </div>
            <div style="background: #e6fffa; padding: 1rem; border-radius: 0.5rem; border-left: 4px solid #38a169;">
                <p><strong>🏆 Achievement:</strong> You've started your learning journey with Kalike!</p>
                <p style="margin-top: 0.5rem; font-size: 0.875rem; color: #4a5568;">Keep exploring to unlock more achievements and track your progress through each chapter.</p>
            </div>
        </div>
    `);
}

/**
 * Show help modal
 */
function showHelp() {
    showModal('Help & Guide', `
        <div style="padding: 1rem;">
            <h4 style="margin-bottom: 1rem; color: #4299e1;">How to Use Kalike</h4>

            <div style="margin-bottom: 1.5rem;">
                <h5 style="color: #38a169; margin-bottom: 0.5rem;">📚 Getting Started</h5>
                <ol style="padding-left: 1.5rem; line-height: 1.6;">
                    <li>Select your grade level from the main screen</li>
                    <li>Choose a subject you want to explore</li>
                    <li>Pick a chapter to start learning</li>
                    <li>Engage with interactive demos and activities</li>
                </ol>
            </div>

            <div style="margin-bottom: 1.5rem;">
                <h5 style="color: #ed8936; margin-bottom: 0.5rem;">🎮 Interactive Features</h5>
                <ul style="padding-left: 1.5rem; line-height: 1.6;">
                    <li>Click on demos to interact with them</li>
                    <li>Take quizzes to test your knowledge</li>
                    <li>Earn achievements as you progress</li>
                </ul>
            </div>

            <div style="background: #f0fff4; padding: 1rem; border-radius: 0.5rem;">
                <p style="margin: 0; color: #22543d;"><strong>💡 Tip:</strong> Use the navigation buttons at the top to jump between sections anytime!</p>
            </div>
        </div>
    `);
}

/**
 * Show About modal
 */
function showAbout() {
    showModal('About Kalike', `
        <div style="padding: 1rem;">
            <h4 style="margin-bottom: 1rem; color: #4299e1;">🎓 Kalike Educational Platform</h4>
            <p style="margin-bottom: 1rem; line-height: 1.6;">
                Kalike is an interactive, web-based educational platform designed to transform traditional
                textbook learning into engaging, hands-on experiences for students from Kindergarten through 12th grade.
            </p>

            <h5 style="color: #38a169; margin-bottom: 0.5rem;">Our Mission</h5>
            <p style="margin-bottom: 1rem; line-height: 1.6;">
                Making learning interactive, engaging, and accessible for every student through innovative
                educational technology and evidence-based pedagogy.
            </p>

            <div style="background: #f7fafc; padding: 1rem; border-radius: 0.5rem;">
                <p style="margin: 0; font-size: 0.875rem; color: #4a5568;">
                    <strong>Currently Available:</strong> Grade 5 Science with 22 interactive chapters<br>
                    <strong>Coming Soon:</strong> More grades and subjects!
                </p>
            </div>
        </div>
    `);
}

/**
 * Show Privacy modal
 */
function showPrivacy() {
    showModal('Privacy Policy', `
        <div style="padding: 1rem;">
            <p style="margin-bottom: 1rem; line-height: 1.6;">
                Kalike is committed to protecting student privacy. This platform stores learning progress
                locally in your browser and does not collect or transmit personal information to external servers.
            </p>
            <div style="background: #e6fffa; padding: 1rem; border-radius: 0.5rem; border-left: 4px solid #38a169;">
                <p style="margin: 0; color: #234e52;">
                    <strong>🔒 Your data stays on your device.</strong> We use browser storage to remember
                    your progress and preferences.
                </p>
            </div>
        </div>
    `);
}

/**
 * Show Terms modal
 */
function showTerms() {
    showModal('Terms of Use', `
        <div style="padding: 1rem;">
            <p style="margin-bottom: 1rem; line-height: 1.6;">
                By using Kalike, you agree to use this educational platform responsibly and for learning purposes.
            </p>
            <h5 style="color: #4299e1; margin-bottom: 0.5rem;">Acceptable Use</h5>
            <ul style="padding-left: 1.5rem; line-height: 1.6; margin-bottom: 1rem;">
                <li>Use the platform for educational purposes</li>
                <li>Respect the interactive demos and activities</li>
                <li>Share knowledge and help others learn</li>
            </ul>
            <div style="background: #fef3c7; padding: 1rem; border-radius: 0.5rem;">
                <p style="margin: 0; color: #744210;">
                    <strong>📜 Educational License:</strong> Content is provided under MIT License for educational use.
                </p>
            </div>
        </div>
    `);
}

/**
 * Show Support modal
 */
function showSupport() {
    showModal('Support', `
        <div style="padding: 1rem;">
            <h4 style="margin-bottom: 1rem; color: #4299e1;">Need Help?</h4>
            <p style="margin-bottom: 1rem; line-height: 1.6;">
                We're here to help you get the most out of Kalike!
            </p>

            <div style="margin-bottom: 1rem;">
                <h5 style="color: #38a169; margin-bottom: 0.5rem;">📧 Contact</h5>
                <p style="margin-bottom: 0.5rem;">Email: support@kalike.edu</p>
            </div>

            <div style="margin-bottom: 1rem;">
                <h5 style="color: #ed8936; margin-bottom: 0.5rem;">💬 Common Questions</h5>
                <ul style="padding-left: 1.5rem; line-height: 1.6;">
                    <li>How do I track my progress? Click "My Progress" in the header</li>
                    <li>Can I switch grades? Yes! Click "Select Grade" anytime</li>
                    <li>Is my data saved? Yes, locally in your browser</li>
                </ul>
            </div>
        </div>
    `);
}

/**
 * Setup footer links
 */
function setupFooterLinks() {
    // This is a simple mapping - the HTML already has onclick handlers
    window.showAbout = showAbout;
    window.showPrivacy = showPrivacy;
    window.showTerms = showTerms;
    window.showSupport = showSupport;

    // Also expose navigation functions globally for onclick handlers in HTML
    window.goBackToGrades = goBackToGrades;
    window.goBackToSubjects = goBackToSubjects;
}

/**
 * Show a modal dialog
 */
function showModal(title, content) {
    const modal = document.getElementById('modal-container');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    if (modal && modalTitle && modalBody) {
        modalTitle.textContent = title;
        modalBody.innerHTML = content;
        modal.classList.add('show');
    }
}

/**
 * Close modal dialog
 */
function closeModal() {
    const modal = document.getElementById('modal-container');
    if (modal) {
        modal.classList.remove('show');
    }
}

// Expose closeModal globally for onclick handler
window.closeModal = closeModal;

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('modal-container');
    if (event.target === modal) {
        closeModal();
    }
});

/**
 * Show achievement notification
 */
function showAchievement(title, message) {
    const notification = document.getElementById('achievement-notification');
    if (!notification) return;

    const iconElement = notification.querySelector('.achievement-icon');
    const titleElement = notification.querySelector('.achievement-text h4');
    const messageElement = notification.querySelector('.achievement-text p');

    if (titleElement) titleElement.textContent = title;
    if (messageElement) messageElement.textContent = message;

    // Show notification
    notification.classList.add('show');

    // Auto-hide after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

// ESC key to close modal
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

console.log('📚 Kalike Platform scripts loaded successfully!');
