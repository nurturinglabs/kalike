// Simple Working Kalike Platform
console.log('🎓 Loading Simple Kalike Platform...');

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM ready, initializing...');
    
    // Hide loading screen if it exists
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.style.display = 'none';
    }
    
    // Start with grade selection
    showGradeSelection();
});

function showGradeSelection() {
    console.log('Showing grade selection...');
    
    const mainContent = document.querySelector('.main-content') || document.body;
    
    mainContent.innerHTML = `
        <div style="max-width: 1200px; margin: 2rem auto; padding: 2rem; text-align: center;">
            <h1 style="font-size: 2.5rem; margin-bottom: 1rem; color: #1a202c;">Select Your Grade Level</h1>
            <p style="font-size: 1.2rem; color: #4a5568; margin-bottom: 3rem;">Choose your grade to start learning with interactive content!</p>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; margin-top: 2rem;">
                <div class="grade-card" onclick="selectGrade(5)" style="
                    background: white;
                    border: 2px solid #e2e8f0;
                    border-radius: 1rem;
                    padding: 2rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                ">
                    <div style="font-size: 3rem; font-weight: 800; color: #4299e1; margin-bottom: 1rem;">5th</div>
                    <div style="font-size: 1.25rem; color: #4a5568; margin-bottom: 0.5rem;">Grade</div>
                    <div style="font-size: 0.9rem; color: #38a169; font-weight: 600;">✅ 22 Science Chapters Ready</div>
                </div>
                
                <div style="
                    background: #f7fafc;
                    border: 2px solid #e2e8f0;
                    border-radius: 1rem;
                    padding: 2rem;
                    opacity: 0.6;
                ">
                    <div style="font-size: 3rem; font-weight: 800; color: #a0aec0; margin-bottom: 1rem;">6th</div>
                    <div style="font-size: 1.25rem; color: #4a5568; margin-bottom: 0.5rem;">Grade</div>
                    <div style="font-size: 0.9rem; color: #a0aec0;">Coming Soon</div>
                </div>
                
                <div style="
                    background: #f7fafc;
                    border: 2px solid #e2e8f0;
                    border-radius: 1rem;
                    padding: 2rem;
                    opacity: 0.6;
                ">
                    <div style="font-size: 3rem; font-weight: 800; color: #a0aec0; margin-bottom: 1rem;">7th</div>
                    <div style="font-size: 1.25rem; color: #4a5568; margin-bottom: 0.5rem;">Grade</div>
                    <div style="font-size: 0.9rem; color: #a0aec0;">Coming Soon</div>
                </div>
                
                <div style="
                    background: #f7fafc;
                    border: 2px solid #e2e8f0;
                    border-radius: 1rem;
                    padding: 2rem;
                    opacity: 0.6;
                ">
                    <div style="font-size: 3rem; font-weight: 800; color: #a0aec0; margin-bottom: 1rem;">8th</div>
                    <div style="font-size: 1.25rem; color: #4a5568; margin-bottom: 0.5rem;">Grade</div>
                    <div style="font-size: 0.9rem; color: #a0aec0;">Coming Soon</div>
                </div>
            </div>
        </div>
    `;
    
    // Add hover effects
    const gradeCards = document.querySelectorAll('.grade-card');
    gradeCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
            this.style.borderColor = '#4299e1';
            this.style.boxShadow = '0 8px 25px rgba(66, 153, 225, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.borderColor = '#e2e8f0';
            this.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        });
    });
}

function selectGrade(grade) {
    console.log(`Grade ${grade} selected`);
    
    if (grade === 5) {
        showSubjectSelection();
    } else {
        alert('This grade is coming soon!');
    }
}

function showSubjectSelection() {
    console.log('Showing subjects for Grade 5');
    
    const mainContent = document.querySelector('.main-content') || document.body;
    
    mainContent.innerHTML = `
        <div style="max-width: 1200px; margin: 2rem auto; padding: 2rem;">
            <div style="margin-bottom: 2rem; font-size: 0.9rem; color: #4a5568;">
                <button onclick="showGradeSelection()" style="background: none; border: none; color: #4299e1; cursor: pointer; text-decoration: underline;">Grades</button>
                <span style="margin: 0 0.5rem; color: #a0aec0;">></span>
                <span>Grade 5</span>
            </div>
            
            <h1 style="font-size: 2rem; margin-bottom: 2rem; color: #1a202c;">Grade 5 Subjects</h1>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
                <div onclick="selectSubject('science')" style="
                    background: white;
                    border: 2px solid #e2e8f0;
                    border-radius: 1rem;
                    padding: 2rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                " onmouseover="this.style.transform='translateY(-2px)'; this.style.borderColor='#4299e1'" 
                   onmouseout="this.style.transform='translateY(0)'; this.style.borderColor='#e2e8f0'">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">🔬</div>
                    <div style="font-size: 1.5rem; font-weight: 600; color: #1a202c; margin-bottom: 1rem;">Science</div>
                    <div style="color: #4a5568; margin-bottom: 1rem;">Interactive experiments and discoveries</div>
                    <div style="font-size: 0.9rem; color: #38a169; font-weight: 600;">22 chapters available</div>
                </div>
                
                <div style="
                    background: #f7fafc;
                    border: 2px solid #e2e8f0;
                    border-radius: 1rem;
                    padding: 2rem;
                    opacity: 0.6;
                ">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">📚</div>
                    <div style="font-size: 1.5rem; font-weight: 600; color: #1a202c; margin-bottom: 1rem;">English</div>
                    <div style="color: #4a5568; margin-bottom: 1rem;">Reading, writing, and literature</div>
                    <div style="font-size: 0.9rem; color: #a0aec0;">Coming soon</div>
                </div>
                
                <div style="
                    background: #f7fafc;
                    border: 2px solid #e2e8f0;
                    border-radius: 1rem;
                    padding: 2rem;
                    opacity: 0.6;
                ">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">🧮</div>
                    <div style="font-size: 1.5rem; font-weight: 600; color: #1a202c; margin-bottom: 1rem;">Mathematics</div>
                    <div style="color: #4a5568; margin-bottom: 1rem;">Numbers, equations, and problem solving</div>
                    <div style="font-size: 0.9rem; color: #a0aec0;">Coming soon</div>
                </div>
                
                <div style="
                    background: #f7fafc;
                    border: 2px solid #e2e8f0;
                    border-radius: 1rem;
                    padding: 2rem;
                    opacity: 0.6;
                ">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">🌍</div>
                    <div style="font-size: 1.5rem; font-weight: 600; color: #1a202c; margin-bottom: 1rem;">Social Studies</div>
                    <div style="color: #4a5568; margin-bottom: 1rem;">History, geography, and culture</div>
                    <div style="font-size: 0.9rem; color: #a0aec0;">Coming soon</div>
                </div>
            </div>
        </div>
    `;
}

function selectSubject(subject) {
    console.log(`Subject ${subject} selected`);
    
    if (subject === 'science') {
        showScienceInterface();
    } else {
        alert('This subject is coming soon!');
    }
}

function showScienceInterface() {
    console.log('Showing Science interface');
    
    const mainContent = document.querySelector('.main-content') || document.body;
    
    mainContent.innerHTML = `
        <div style="max-width: 1400px; margin: 1rem auto; padding: 1rem;">
            <div style="margin-bottom: 1.5rem; font-size: 0.9rem; color: #4a5568;">
                <button onclick="showGradeSelection()" style="background: none; border: none; color: #4299e1; cursor: pointer; text-decoration: underline;">Grades</button>
                <span style="margin: 0 0.5rem; color: #a0aec0;">></span>
                <button onclick="showSubjectSelection()" style="background: none; border: none; color: #4299e1; cursor: pointer; text-decoration: underline;">Grade 5</button>
                <span style="margin: 0 0.5rem; color: #a0aec0;">></span>
                <span>Science</span>
            </div>
            
            <div style="display: grid; grid-template-columns: 350px 1fr; gap: 1.5rem; min-height: calc(100vh - 200px);">
                <!-- Left Sidebar -->
                <div style="background: white; border-radius: 1rem; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden; position: sticky; top: 1rem; max-height: calc(100vh - 120px);">
                    <div style="background: linear-gradient(135deg, #4299e1, #3182ce); color: white; padding: 1.5rem;">
                        <h3 style="margin: 0; font-size: 1.1rem;">🔬 Science - Grade 5</h3>
                    </div>
                    
                    <div style="padding: 1rem; max-height: 600px; overflow-y: auto;">
                        <!-- Chapter 1 - Super Senses (Active) -->
                        <div onclick="openChapter('super-senses')" style="
                            margin-bottom: 1rem;
                            border-radius: 0.5rem;
                            cursor: pointer;
                            background: linear-gradient(135deg, #63b3ed, #4299e1);
                            color: white;
                        ">
                            <div style="display: flex; align-items: center; padding: 0.75rem; gap: 0.5rem;">
                                <span style="background: white; color: #4299e1; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 600; flex-shrink: 0;">1</span>
                                <span style="font-size: 1.25rem; flex-shrink: 0;">👁️</span>
                                <span style="flex: 1; font-weight: 500; font-size: 0.875rem;">Super Senses</span>
                                <span style="background: white; color: #38a169; font-size: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-weight: 500;">🎮</span>
                            </div>
                            
                            <!-- Sections -->
                            <div style="padding: 0 0.75rem 0.75rem;">
                                <div onclick="scrollToSection('intro')" style="padding: 0.5rem 0.75rem; margin: 0.25rem 0; border-radius: 0.375rem; font-size: 0.8rem; cursor: pointer; transition: all 0.2s ease;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">
                                    🌟 Introduction
                                </div>
                                <div onclick="scrollToSection('ants')" style="padding: 0.5rem 0.75rem; margin: 0.25rem 0; border-radius: 0.375rem; font-size: 0.8rem; cursor: pointer; transition: all 0.2s ease;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">
                                    🐜 Ant Communication
                                </div>
                                <div onclick="scrollToSection('vision')" style="padding: 0.5rem 0.75rem; margin: 0.25rem 0; border-radius: 0.375rem; font-size: 0.8rem; cursor: pointer; transition: all 0.2s ease;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">
                                    👁️ Super Vision
                                </div>
                                <div onclick="scrollToSection('hearing')" style="padding: 0.5rem 0.75rem; margin: 0.25rem 0; border-radius: 0.375rem; font-size: 0.8rem; cursor: pointer; transition: all 0.2s ease;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">
                                    👂 Amazing Hearing
                                </div>
                                <div onclick="scrollToSection('conservation')" style="padding: 0.5rem 0.75rem; margin: 0.25rem 0; border-radius: 0.375rem; font-size: 0.8rem; cursor: pointer; transition: all 0.2s ease;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">
                                    🌍 Conservation
                                </div>
                                <div onclick="scrollToSection('quiz')" style="padding: 0.5rem 0.75rem; margin: 0.25rem 0; border-radius: 0.375rem; font-size: 0.8rem; cursor: pointer; transition: all 0.2s ease;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">
                                    🧠 Knowledge Test
                                </div>
                            </div>
                        </div>
                        
                        <!-- Other Chapters (Coming Soon) -->
                        <div style="opacity: 0.6; margin-bottom: 0.75rem; padding: 0.75rem; border-radius: 0.5rem;">
                            <div style="display: flex; align-items: center; gap: 0.5rem; color: #4a5568;">
                                <span style="background: #a0aec0; color: white; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; flex-shrink: 0;">2</span>
                                <span style="font-size: 1.25rem;">🐍</span>
                                <span style="flex: 1; font-size: 0.875rem;">A Snake Charmer's Story</span>
                                <span style="background: #e2e8f0; color: #4a5568; font-size: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 0.25rem;">Soon</span>
                            </div>
                        </div>
                        
                        <div style="opacity: 0.6; margin-bottom: 0.75rem; padding: 0.75rem; border-radius: 0.5rem;">
                            <div style="display: flex; align-items: center; gap: 0.5rem; color: #4a5568;">
                                <span style="background: #a0aec0; color: white; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; flex-shrink: 0;">3</span>
                                <span style="font-size: 1.25rem;">🍽️</span>
                                <span style="flex: 1; font-size: 0.875rem;">From Tasting to Digesting</span>
                                <span style="background: #e2e8f0; color: #4a5568; font-size: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 0.25rem;">Soon</span>
                            </div>
                        </div>
                        
                        <div style="opacity: 0.6; margin-bottom: 0.75rem; padding: 0.75rem; border-radius: 0.5rem;">
                            <div style="display: flex; align-items: center; gap: 0.5rem; color: #4a5568;">
                                <span style="background: #a0aec0; color: white; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; flex-shrink: 0;">4</span>
                                <span style="font-size: 1.25rem;">🥭</span>
                                <span style="flex: 1; font-size: 0.875rem;">Mangoes Round the Year</span>
                                <span style="background: #e2e8f0; color: #4a5568; font-size: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 0.25rem;">Soon</span>
                            </div>
                        </div>
                        
                        <div style="text-align: center; padding: 1rem; color: #a0aec0; font-size: 0.8rem;">
                            + 18 more chapters coming soon!
                        </div>
                    </div>
                </div>
                
                <!-- Right Content Area -->
                <div id="contentArea" style="background: white; border-radius: 1rem; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden;">
                    <div style="display: flex; align-items: center; justify-content: center; min-height: 500px; padding: 2rem; text-align: center;">
                        <div>
                            <h2 style="font-size: 2.5rem; color: #1a202c; margin-bottom: 1rem;">Welcome to Science!</h2>
                            <p style="font-size: 1.125rem; color: #4a5568; margin-bottom: 2rem;">Select a chapter from the sidebar to begin your interactive learning journey.</p>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1.5rem; max-width: 500px; margin: 0 auto;">
                                <div style="text-align: center;">
                                    <div style="font-size: 2rem; font-weight: 700; color: #4299e1;">22</div>
                                    <div style="font-size: 0.875rem; color: #a0aec0;">Chapters</div>
                                </div>
                                <div style="text-align: center;">
                                    <div style="font-size: 2rem; font-weight: 700; color: #4299e1;">6</div>
                                    <div style="font-size: 0.875rem; color: #a0aec0;">Interactive Elements</div>
                                </div>
                                <div style="text-align: center;">
                                    <div style="font-size: 2rem; font-weight: 700; color: #4299e1;">25-30</div>
                                    <div style="font-size: 0.875rem; color: #a0aec0;">Minutes per Chapter</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function openChapter(chapterId) {
    console.log(`Opening chapter: ${chapterId}`);
    
    if (chapterId === 'super-senses') {
        loadSuperSensesChapter();
    } else {
        alert('This chapter is coming soon!');
    }
}

function loadSuperSensesChapter() {
    console.log('Loading Super Senses chapter...');
    
    const contentArea = document.getElementById('contentArea');
    if (!contentArea) return;
    
    contentArea.innerHTML = `
        <div style="padding: 2rem; max-width: 900px;">
            <!-- Chapter Header -->
            <div style="border-bottom: 1px solid #e2e8f0; padding-bottom: 1.5rem; margin-bottom: 2rem;">
                <h1 style="font-size: 2.5rem; color: #1a202c; margin-bottom: 0.5rem;">Super Senses</h1>
                <p style="font-size: 1.25rem; color: #4a5568; margin-bottom: 1rem;">Discover how animals use their amazing senses to survive and thrive</p>
                
                <div style="display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem;">
                    <span style="background: #edf2f7; color: #4a5568; padding: 0.5rem 0.75rem; border-radius: 0.375rem; font-size: 0.875rem;">⏱️ 25-30 minutes</span>
                    <span style="background: #edf2f7; color: #4a5568; padding: 0.5rem 0.75rem; border-radius: 0.375rem; font-size: 0.875rem;">🎯 8 Activities</span>
                    <span style="background: #edf2f7; color: #4a5568; padding: 0.5rem 0.75rem; border-radius: 0.375rem; font-size: 0.875rem;">🏆 Achievements Available</span>
                </div>
                
                <div style="max-width: 400px;">
                    <div style="width: 100%; height: 8px; background: #e2e8f0; border-radius: 0.25rem; overflow: hidden; margin-bottom: 0.5rem;">
                        <div id="chapterProgress" style="height: 100%; background: linear-gradient(90deg, #4299e1, #38a169); width: 5%; transition: width 0.5s ease;"></div>
                    </div>
                    <span id="progressText" style="font-size: 0.875rem; color: #4a5568; font-weight: 500;">5% Complete</span>
                </div>
            </div>
            
            <!-- Section 1: Introduction -->
            <section id="intro" style="margin-bottom: 3rem;">
                <div style="margin-bottom: 1.5rem;">
                    <h2 style="display: flex; align-items: center; gap: 0.75rem; font-size: 1.875rem; color: #1a202c;">
                        <span style="background: #4299e1; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.125rem; font-weight: 600;">1</span>
                        Amazing Animal Experiences
                    </h2>
                </div>
                
                <p style="font-size: 1.1rem; color: #4a5568; line-height: 1.6; margin-bottom: 2rem; font-style: italic;">
                    Have you ever wondered why animals seem to know things we don't? Let's explore real situations that show how animals have "super powers" compared to humans!
                </p>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin: 1.5rem 0;">
                    <div style="background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%); padding: 1.5rem; border-radius: 0.75rem; border: 2px solid #e2e8f0; text-align: center; transition: all 0.3s ease;" onmouseover="this.style.transform='translateY(-4px)'; this.style.borderColor='#4299e1'" onmouseout="this.style.transform='translateY(0)'; this.style.borderColor='#e2e8f0'">
                        <div style="font-size: 3rem; margin-bottom: 1rem;">🐕</div>
                        <h4 style="color: #1a202c; margin-bottom: 0.75rem; font-size: 1.25rem;">The Sleeping Dog Mystery</h4>
                        <p style="color: #4a5568; line-height: 1.6; margin-bottom: 0.75rem;">As you walked softly past a sleeping dog, its ears shot up instantly. Even in deep sleep, the dog heard your quiet footsteps from far away!</p>
                        <div style="background: #38a169; color: white; padding: 0.75rem; border-radius: 0.5rem; font-size: 0.875rem; font-weight: 600;">Dogs can hear sounds 4 times fainter than humans can detect!</div>
                    </div>
                    
                    <div style="background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%); padding: 1.5rem; border-radius: 0.75rem; border: 2px solid #e2e8f0; text-align: center; transition: all 0.3s ease;" onmouseover="this.style.transform='translateY(-4px)'; this.style.borderColor='#4299e1'" onmouseout="this.style.transform='translateY(0)'; this.style.borderColor='#e2e8f0'">
                        <div style="font-size: 3rem; margin-bottom: 1rem;">🦅</div>
                        <h4 style="color: #1a202c; margin-bottom: 0.75rem; font-size: 1.25rem;">The Eagle's Sharp Eyes</h4>
                        <p style="color: #4a5568; line-height: 1.6; margin-bottom: 0.75rem;">While eating in the playground, an eagle swooped down and snatched your roti. It spotted this small piece of food from hundreds of meters up in the sky!</p>
                        <div style="background: #38a169; color: white; padding: 0.75rem; border-radius: 0.5rem; font-size: 0.875rem; font-weight: 600;">Eagles can see a mouse from 3 kilometers away!</div>
                    </div>
                    
                    <div style="background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%); padding: 1.5rem; border-radius: 0.75rem; border: 2px solid #e2e8f0; text-align: center; transition: all 0.3s ease;" onmouseover="this.style.transform='translateY(-4px)'; this.style.borderColor='#4299e1'" onmouseout="this.style.transform='translateY(0)'; this.style.borderColor='#e2e8f0'">
                        <div style="font-size: 3rem; margin-bottom: 1rem;">🐜</div>
                        <h4 style="color: #1a202c; margin-bottom: 0.75rem; font-size: 1.25rem;">The Sweet Discovery</h4>
                        <p style="color: #4a5568; line-height: 1.6; margin-bottom: 0.75rem;">You dropped a tiny piece of candy. Within minutes, dozens of ants appeared from nowhere and formed a perfect line to carry it away!</p>
                        <div style="background: #38a169; color: white; padding: 0.75rem; border-radius: 0.5rem; font-size: 0.875rem; font-weight: 600;">Ants can smell food from 10 times farther than humans!</div>
                    </div>
                </div>
            </section>
            
            <!-- Section 2: Ant Communication -->
            <section id="ants" style="margin-bottom: 3rem;">
                <div style="margin-bottom: 1.5rem;">
                    <h2 style="display: flex; align-items: center; gap: 0.75rem; font-size: 1.875rem; color: #1a202c;">
                        <span style="background: #4299e1; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.125rem; font-weight: 600;">2</span>
                        The Secret Language of Ants
                    </h2>
                </div>
                
                <p style="font-size: 1rem; color: #2d3748; line-height: 1.7; margin-bottom: 1.5rem;">
                    Ants are master communicators who use invisible chemical messages called <strong>pheromones</strong>. These are like secret smells that only ants can detect and understand!
                </p>
                
                <div style="background: linear-gradient(135deg, #e6fffa 0%, #b2f5ea 100%); border: 2px solid #38a169; border-radius: 0.75rem; padding: 1.5rem; margin: 1.5rem 0;">
                    <h4 style="color: #38a169; margin-bottom: 0.75rem;">🧬 The Science</h4>
                    <p>Pheromones are chemical compounds that ants produce in special glands. Different pheromones mean different things - some say "food this way," others warn "danger!" Scientists have discovered that ants can create over 20 different chemical messages!</p>
                </div>
                
                <div style="background: #f7fafc; border-radius: 0.75rem; padding: 1.5rem; margin: 1.5rem 0; border: 2px solid #e2e8f0;">
                    <h4 style="margin-bottom: 1rem;">🎮 Interactive Ant Trail Simulation</h4>
                    
                    <div id="antDemoArea" style="position: relative; height: 150px; background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border-radius: 0.5rem; margin-bottom: 1rem; overflow: hidden;">
                        <div style="position: absolute; top: 50%; left: 20px; transform: translateY(-50%); padding: 0.5rem 0.75rem; background: white; border-radius: 0.5rem; font-weight: 600; box-shadow: 0 1px 2px rgba(0,0,0,0.05); color: #4299e1;">🏠 Ant Colony</div>
                        <div style="position: absolute; top: 50%; right: 20px; transform: translateY(-50%); padding: 0.5rem 0.75rem; background: white; border-radius: 0.5rem; font-weight: 600; box-shadow: 0 1px 2px rgba(0,0,0,0.05); color: #ed8936;">🍯 Sweet Food</div>
                        <div id="trailPath" style="position: absolute; top: 50%; left: 80px; right: 100px; height: 2px; background: transparent; transition: all 0.5s ease;"></div>
                        <div id="scoutAnt" style="position: absolute; top: 50%; left: 5%; transform: translateY(-50%); font-size: 20px; z-index: 10; transition: left 0.3s ease;">🐜</div>
                        <div id="workerAnts"></div>
                        <div id="pheromoneIndicators" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></div>
                    </div>
                    
                    <div style="display: flex; gap: 0.75rem; margin-bottom: 1rem; justify-content: center;">
                        <button id="antDemoStart" onclick="startAntDemo()" style="background: linear-gradient(135deg, #4299e1, #3182ce); color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer;">🚀 Start Ant Communication</button>
                        <button onclick="resetAntDemo()" style="background: #718096; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer;">🔄 Reset Demo</button>
                    </div>
                    
                    <div id="antExplanation" style="text-align: center; padding: 1rem; background: white; border-radius: 0.5rem; font-weight: 500; color: #2d3748;">
                        Watch how ants use chemical communication to work as a team!
                    </div>
                </div>
            </section>
            
            <!-- Section 3: Vision -->
            <section id="vision" style="margin-bottom: 3rem;">
                <div style="margin-bottom: 1.5rem;">
                    <h2 style="display: flex; align-items: center; gap: 0.75rem; font-size: 1.875rem; color: #1a202c;">
                        <span style="background: #4299e1; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.125rem; font-weight: 600;">3</span>
                        Super Vision Powers
                    </h2>
                </div>
                
                <p style="font-size: 1rem; color: #2d3748; line-height: 1.7; margin-bottom: 1.5rem;">
                    Birds have some of the most advanced vision systems in the animal kingdom. Their eyes are specially designed for their lifestyle!
                </p>
                
                <div style="background: #f7fafc; padding: 1.5rem; border-radius: 0.75rem; margin: 1.5rem 0;">
                    <div style="text-align: center; margin-bottom: 1.5rem;">
                        <label style="font-weight: 600; color: #2d3748; margin-bottom: 0.75rem; display: block;">Distance: <span id="distanceValue" style="color: #4299e1; font-weight: 700;">8 meters</span></label>
                        <input type="range" id="visionSlider" min="2" max="100" value="8" step="2" style="width: 100%; max-width: 400px; margin-top: 0.75rem;">
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1rem;">
                        <div style="background: white; border-radius: 0.5rem; padding: 1rem; text-align: center; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">
                            <h5 style="margin-bottom: 0.75rem; color: #2d3748;">👤 Human Vision</h5>
                            <div style="height: 120px; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); border-radius: 0.375rem;">
                                <div id="humanTarget" style="font-size: 2rem; transition: all 0.3s ease;">🫓</div>
                            </div>
                        </div>
                        
                        <div style="background: white; border-radius: 0.5rem; padding: 1rem; text-align: center; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">
                            <h5 style="margin-bottom: 0.75rem; color: #2d3748;">🦅 Eagle Vision</h5>
                            <div style="height: 120px; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); border-radius: 0.375rem;">
                                <div id="eagleTarget" style="font-size: 2rem; transition: all 0.3s ease;">🫓</div>
                            </div>
                        </div>
                    </div>
                    
                    <div id="visionExplanation" style="text-align: center; padding: 1rem; background: white; border-radius: 0.5rem; font-weight: 500; color: #2d3748;">
                        Compare how clearly you and an eagle can see at different distances!
                    </div>
                </div>
            </section>
            
            <!-- Quiz Section -->
            <section id="quiz" style="margin-bottom: 3rem;">
                <div style="margin-bottom: 1.5rem;">
                    <h2 style="display: flex; align-items: center; gap: 0.75rem; font-size: 1.875rem; color: #1a202c;">
                        <span style="background: #4299e1; color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.125rem; font-weight: 600;">4</span>
                        Super Senses Knowledge Challenge
                    </h2>
                </div>
                
                <p style="font-size: 1rem; color: #2d3748; margin-bottom: 1.5rem;">
                    Test your understanding of animal super senses! These questions test both facts and your understanding of concepts.
                </p>
                
                <div id="quizContainer">
                    <div id="question1" class="quiz-question active" style="background: white; padding: 1.5rem; border-radius: 0.75rem; margin-bottom: 1rem; border: 2px solid #4299e1; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <div style="font-size: 0.875rem; color: #4a5568; font-weight: 600; margin-bottom: 1rem; text-align: center;">Question 1 of 5</div>
                        <h4 style="color: #1a202c; margin-bottom: 1.5rem; line-height: 1.4;">What are pheromones and how do ants use them?</h4>
                        <div style="display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1rem;">
                            <button onclick="answerQuiz(this, false, 0)" style="display: block; width: 100%; text-align: left; padding: 1rem; border: 2px solid #e2e8f0; border-radius: 0.5rem; background: white; cursor: pointer; font-size: 0.95rem; line-height: 1.4; transition: all 0.3s ease;" onmouseover="this.style.borderColor='#4299e1'; this.style.background='#f7fafc'" onmouseout="this.style.borderColor='#e2e8f0'; this.style.background='white'">A. Sounds that ants make to call for help</button>
                            <button onclick="answerQuiz(this, true, 0)" style="display: block; width: 100%; text-align: left; padding: 1rem; border: 2px solid #e2e8f0; border-radius: 0.5rem; background: white; cursor: pointer; font-size: 0.95rem; line-height: 1.4; transition: all 0.3s ease;" onmouseover="this.style.borderColor='#4299e1'; this.style.background='#f7fafc'" onmouseout="this.style.borderColor='#e2e8f0'; this.style.background='white'">B. Chemical signals that ants leave to communicate with other ants</button>
                            <button onclick="answerQuiz(this, false, 0)" style="display: block; width: 100%; text-align: left; padding: 1rem; border: 2px solid #e2e8f0; border-radius: 0.5rem; background: white; cursor: pointer; font-size: 0.95rem; line-height: 1.4; transition: all 0.3s ease;" onmouseover="this.style.borderColor='#4299e1'; this.style.background='#f7fafc'" onmouseout="this.style.borderColor='#e2e8f0'; this.style.background='white'">C. Bright colors that ants use to scare predators</button>
                            <button onclick="answerQuiz(this, false, 0)" style="display: block; width: 100%; text-align: left; padding: 1rem; border: 2px solid #e2e8f0; border-radius: 0.5rem; background: white; cursor: pointer; font-size: 0.95rem; line-height: 1.4; transition: all 0.3s ease;" onmouseover="this.style.borderColor='#4299e1'; this.style.background='#f7fafc'" onmouseout="this.style.borderColor='#e2e8f0'; this.style.background='white'">D. Physical movements that ants use to dance</button>
                        </div>
                        <div id="feedback1" style="display: none; margin-top: 1rem; padding: 1rem; border-radius: 0.5rem; border-left: 4px solid #4299e1;"></div>
                    </div>
                </div>
                
                <div id="quizResults" style="display: none; text-align: center; background: white; padding: 2rem; border-radius: 0.75rem; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    <h3 style="color: #1a202c; margin-bottom: 1.5rem; font-size: 1.75rem;">🎉 Quiz Complete!</h3>
                    <div style="margin-bottom: 1.5rem;">
                        <div style="margin-bottom: 1rem;">
                            <span style="font-size: 1.125rem; color: #4a5568; margin-right: 0.5rem;">Your Score:</span>
                            <span id="finalScore" style="font-size: 3rem; font-weight: 800; color: #4299e1;">1/5</span>
                        </div>
                        <div id="scoreMessage" style="font-size: 1.25rem; font-weight: 600; color: #2d3748; margin-bottom: 1rem;"></div>
                    </div>
                    <button onclick="location.reload()" style="background: linear-gradient(135deg, #4299e1, #3182ce); color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer;">Try Again</button>
                </div>
            </section>
        </div>
    `;
    
    // Initialize interactivity
    initializeVisionSlider();
    updateProgress(10);
}

function scrollToSection(sectionId) {
    console.log(`Scrolling to section: ${sectionId}`);
    
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Ant Demo Functions
function startAntDemo() {
    console.log('🐜 Starting ant demo');
    
    const explanation = document.getElementById('antExplanation');
    const scoutAnt = document.getElementById('scoutAnt');
    const trailPath = document.getElementById('trailPath');
    const startBtn = document.getElementById('antDemoStart');
    const pheromoneIndicators = document.getElementById('pheromoneIndicators');
    
    if (!explanation || !scoutAnt) return;
    
    startBtn.disabled = true;
    startBtn.textContent = 'Demo Running...';
    
    // Step 1
    explanation.innerHTML = '<strong>Step 1:</strong> 🔍 Scout ant explores and discovers food source!';
    scoutAnt.style.transition = 'left 3s ease-in-out';
    scoutAnt.style.left = '75%';
    
    setTimeout(() => {
        // Step 2
        explanation.innerHTML = '<strong>Step 2:</strong> 🧪 Scout returns home, releasing pheromones!';
        trailPath.style.background = 'linear-gradient(90deg, transparent 0%, #ffeb3b 20%, #ff9800 50%, #ffeb3b 80%, transparent 100%)';
        trailPath.style.height = '6px';
        trailPath.style.boxShadow = '0 0 10px rgba(255, 193, 7, 0.5)';
        
        // Add pheromone particles
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.textContent = '💨';
                particle.style.position = 'absolute';
                particle.style.left = (15 + i * 15) + '%';
                particle.style.top = '45%';
                particle.style.fontSize = '12px';
                particle.style.opacity = '1';
                particle.style.transition = 'opacity 1s ease-in-out';
                pheromoneIndicators.appendChild(particle);
            }, i * 200);
        }
        
        scoutAnt.style.left = '5%';
        
        setTimeout(() => {
            // Step 3
            explanation.innerHTML = '<strong>Step 3:</strong> 👥 Other ants detect the trail and follow!';
            createWorkerAnts();
            
            setTimeout(() => {
                explanation.innerHTML = '<strong>Success!</strong> 🎉 Chemical communication works perfectly!';
                updateProgress(40);
            }, 3000);
        }, 3000);
    }, 3000);
}

function createWorkerAnts() {
    const workerContainer = document.getElementById('workerAnts');
    if (!workerContainer) return;
    
    for (let i = 0; i < 4; i++) {
        setTimeout(() => {
            const ant = document.createElement('div');
            ant.textContent = '🐜';
            ant.style.position = 'absolute';
            ant.style.left = '5%';
            ant.style.top = (45 + (i * 3)) + '%';
            ant.style.fontSize = '16px';
            ant.style.transition = `left ${2.5 + i * 0.2}s linear`;
            ant.style.zIndex = '10';
            
            workerContainer.appendChild(ant);
            
            setTimeout(() => {
                ant.style.left = '75%';
            }, 100);
        }, i * 600);
    }
}

function resetAntDemo() {
    const scoutAnt = document.getElementById('scoutAnt');
    const trailPath = document.getElementById('trailPath');
    const startBtn = document.getElementById('antDemoStart');
    const explanation = document.getElementById('antExplanation');
    const workerAnts = document.getElementById('workerAnts');
    const pheromoneIndicators = document.getElementById('pheromoneIndicators');
    
    if (scoutAnt) {
        scoutAnt.style.transition = 'none';
        scoutAnt.style.left = '5%';
    }
    
    if (trailPath) {
        trailPath.style.background = 'transparent';
        trailPath.style.height = '2px';
        trailPath.style.boxShadow = 'none';
    }
    
    if (startBtn) {
        startBtn.disabled = false;
        startBtn.textContent = '🚀 Start Ant Communication';
    }
    
    if (explanation) {
        explanation.textContent = 'Watch how ants use chemical communication to work as a team!';
    }
    
    if (workerAnts) workerAnts.innerHTML = '';
    if (pheromoneIndicators) pheromoneIndicators.innerHTML = '';
}

// Vision Slider Functions
function initializeVisionSlider() {
    const slider = document.getElementById('visionSlider');
    if (slider) {
        slider.addEventListener('input', updateVisionComparison);
        updateVisionComparison();
    }
}

function updateVisionComparison() {
    const slider = document.getElementById('visionSlider');
    const distanceValue = document.getElementById('distanceValue');
    const humanTarget = document.getElementById('humanTarget');
    const eagleTarget = document.getElementById('eagleTarget');
    const explanation = document.getElementById('visionExplanation');
    
    if (!slider) return;
    
    const distance = parseInt(slider.value);
    if (distanceValue) distanceValue.textContent = `${distance} meters`;
    
    const humanOpacity = Math.max(0.05, 1 - (distance / 20));
    const eagleOpacity = Math.max(0.7, 1 - (distance / 80));
    
    if (humanTarget) {
        humanTarget.style.opacity = humanOpacity;
        humanTarget.style.transform = `scale(${0.2 + humanOpacity * 0.8})`;
        humanTarget.style.filter = `blur(${(1 - humanOpacity) * 5}px)`;
    }
    
    if (eagleTarget) {
        eagleTarget.style.opacity = eagleOpacity;
        eagleTarget.style.transform = `scale(${0.4 + eagleOpacity * 0.6})`;
        eagleTarget.style.filter = `blur(${(1 - eagleOpacity) * 2}px)`;
    }
    
    if (explanation) {
        if (distance <= 8) {
            explanation.innerHTML = '🎯 <strong>Close range:</strong> Both see clearly, but eagles see much finer details!';
        } else if (distance <= 20) {
            explanation.innerHTML = '👀 <strong>Medium range:</strong> Human vision starts getting fuzzy, eagles still crystal clear!';
        } else if (distance <= 50) {
            explanation.innerHTML = '🦅 <strong>Long range:</strong> Eagles excel! Humans can barely make out shapes!';
        } else {
            explanation.innerHTML = '🌟 <strong>Extreme range:</strong> Eagles spot prey perfectly while humans see nothing!';
        }
    }
    
    updateProgress(60);
}

// Quiz Functions
let quizScore = 0;
let currentQuestion = 1;

function answerQuiz(button, isCorrect, questionIndex) {
    console.log(`Quiz answer: ${isCorrect ? 'Correct' : 'Incorrect'}`);
    
    const questionDiv = document.getElementById(`question${questionIndex + 1}`);
    const options = questionDiv.querySelectorAll('button');
    const feedback = document.getElementById(`feedback${questionIndex + 1}`);
    
    // Disable all options
    options.forEach(option => {
        option.disabled = true;
        option.style.cursor = 'not-allowed';
    });
    
    // Visual feedback
    if (isCorrect) {
        button.style.background = '#28a745';
        button.style.color = 'white';
        button.style.borderColor = '#28a745';
        quizScore++;
    } else {
        button.style.background = '#dc3545';
        button.style.color = 'white';
        button.style.borderColor = '#dc3545';
        
        // Highlight correct answer
        options.forEach(option => {
            if (option.onclick.toString().includes('true')) {
                option.style.background = '#28a745';
                option.style.color = 'white';
                option.style.borderColor = '#28a745';
            }
        });
    }
    
    // Show feedback
    const explanation = isCorrect ? 
        '✅ Excellent! Pheromones are indeed chemical signals that ants use for communication. They create invisible trails that other ants can follow to find food, warn of danger, or mark territory.' :
        '❌ Not quite. Pheromones are chemical signals, not sounds, colors, or movements. Ants release these chemicals to communicate with their colony members.';
    
    feedback.innerHTML = `
        <div style="background: ${isCorrect ? '#28a745' : '#dc3545'}; color: white; padding: 1rem; border-radius: 0.5rem;">
            <p>${explanation}</p>
        </div>
    `;
    feedback.style.display = 'block';
    
    // Show results after delay (simplified to 1 question for demo)
    setTimeout(() => {
        showQuizResults();
    }, 3000);
}

function showQuizResults() {
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('quizResults').style.display = 'block';
    
    const scoreDisplay = document.getElementById('finalScore');
    const scoreMessage = document.getElementById('scoreMessage');
    
    scoreDisplay.textContent = `${quizScore}/1`; // Simplified for demo
    
    let message = '';
    if (quizScore === 1) {
        message = '🌟 Perfect! You understand pheromone communication!';
    } else {
        message = '📚 Keep learning! Review the ant section and try again!';
    }
    
    scoreMessage.textContent = message;
    updateProgress(100);
}

function updateProgress(percentage) {
    const progressFill = document.getElementById('chapterProgress');
    const progressText = document.getElementById('progressText');
    
    if (progressFill) progressFill.style.width = `${percentage}%`;
    if (progressText) progressText.textContent = `${percentage}% Complete`;
    
    console.log(`Progress updated: ${percentage}%`);
}

// Make functions globally available
window.showGradeSelection = showGradeSelection;
window.selectGrade = selectGrade;
window.showSubjectSelection = showSubjectSelection;
window.selectSubject = selectSubject;
window.showScienceInterface = showScienceInterface;
window.openChapter = openChapter;
window.scrollToSection = scrollToSection;
window.startAntDemo = startAntDemo;
window.resetAntDemo = resetAntDemo;
window.answerQuiz = answerQuiz;

console.log('✅ Simple Kalike Platform loaded successfully!');