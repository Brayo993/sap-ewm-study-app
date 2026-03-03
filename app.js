// SAP EWM Study App - Main Application Logic

// State Management
let appState = {
    currentView: 'homeView',
    currentModule: null,
    currentFlashcard: 0,
    flashcardFlipped: false,
    quizAnswers: [],
    quizSubmitted: false,
    completedModules: new Set(),
    theme: 'light'
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    initializeTheme();
    renderModules();
    renderFlashcards();
    renderQuiz();
    updateProgress();
});

// State Persistence
function saveState() {
    localStorage.setItem('sapEwmStudyApp', JSON.stringify({
        completedModules: Array.from(appState.completedModules),
        theme: appState.theme
    }));
}

function loadState() {
    const saved = localStorage.getItem('sapEwmStudyApp');
    if (saved) {
        const data = JSON.parse(saved);
        appState.completedModules = new Set(data.completedModules || []);
        appState.theme = data.theme || 'light';
    }
}

// Theme Management
function initializeTheme() {
    document.documentElement.setAttribute('data-theme', appState.theme);
    updateThemeIcon();

    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
}

function toggleTheme() {
    appState.theme = appState.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', appState.theme);
    updateThemeIcon();
    saveState();
}

function updateThemeIcon() {
    const icon = document.querySelector('.theme-icon');
    icon.textContent = appState.theme === 'light' ? '🌙' : '☀️';
}

// View Management
function showView(viewId) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });

    // Show selected view
    document.getElementById(viewId).classList.add('active');
    appState.currentView = viewId;

    // Update progress when returning to home
    if (viewId === 'homeView') {
        updateProgress();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Modules
function renderModules() {
    const modulesList = document.getElementById('modulesList');
    modulesList.innerHTML = studyData.modules.map(module => `
        <div class="module-card ${appState.completedModules.has(module.id) ? 'completed' : ''}" 
             onclick="showModuleDetail(${module.id})">
            <div class="module-header">
                <div class="module-title-group">
                    <span class="module-level ${module.level}">${module.level}</span>
                    <h3 class="module-title">${module.title}</h3>
                    <div class="module-time">⏱️ ${module.time}</div>
                </div>
                <div class="module-status">
                    ${appState.completedModules.has(module.id) ? '✅' : '📖'}
                </div>
            </div>
            <p class="module-summary">${module.summary}</p>
        </div>
    `).join('');
}

function showModuleDetail(moduleId) {
    const module = studyData.modules.find(m => m.id === moduleId);
    if (!module) return;

    appState.currentModule = moduleId;

    const content = document.getElementById('moduleDetailContent');
    content.innerHTML = `
        <div class="module-detail">
            <div class="module-detail-header">
                <span class="module-level ${module.level}">${module.level}</span>
                <h2 class="module-detail-title">${module.title}</h2>
                <div class="module-meta">
                    <div class="meta-item">⏱️ ${module.time}</div>
                    <div class="meta-item">🎯 ${module.level.charAt(0).toUpperCase() + module.level.slice(1)} Level</div>
                </div>
            </div>
            
            <!-- Tab Navigation -->
            <div class="module-tabs">
                <button class="module-tab active" onclick="switchModuleTab('content', ${moduleId})">
                    📖 Content
                </button>
                <button class="module-tab" onclick="switchModuleTab('avatar', ${moduleId})">
                    🎙️ Avatar Voice Guide
                </button>
                <button class="module-tab" onclick="switchModuleTab('floor3d', ${moduleId})">
                    🏭 3D Warehouse Floor
                </button>
            </div>
            
            <!-- Tab Content -->
            <div id="moduleTabContent">
                ${renderContentTab(module)}
            </div>
            
            <button class="complete-btn ${appState.completedModules.has(moduleId) ? 'completed' : ''}" 
                    onclick="toggleModuleComplete(${moduleId})">
                ${appState.completedModules.has(moduleId) ? '✅ Completed' : 'Mark as Complete'}
            </button>
        </div>
    `;

    showView('moduleDetailView');
}

function switchModuleTab(tabName, moduleId) {
    const module = studyData.modules.find(m => m.id === moduleId);
    if (!module) return;

    // Update tab buttons
    document.querySelectorAll('.module-tab').forEach(tab => tab.classList.remove('active'));
    event.currentTarget.classList.add('active');

    // Update tab content
    const tabContent = document.getElementById('moduleTabContent');
    switch (tabName) {
        case 'content':
            tabContent.innerHTML = renderContentTab(module);
            break;
        case 'avatar':
            tabContent.innerHTML = renderAvatarTab(module);
            break;
        case 'floor3d':
            tabContent.innerHTML = renderFloor3DTab(module);
            break;
    }
}

function renderContentTab(module) {
    return `
        <div class="section">
            <h3 class="section-title">
                <span class="section-icon">🎯</span>
                Learning Objective
            </h3>
            <div class="section-content">${module.objective}</div>
        </div>
        
        <div class="section">
            <h3 class="section-title">
                <span class="section-icon">📝</span>
                Summary
            </h3>
            <div class="section-content">${module.summary}</div>
        </div>
        
        <div class="section">
            <h3 class="section-title">
                <span class="section-icon">💡</span>
                In Simple Terms
            </h3>
            <div class="example-box">
                <div class="section-content">${module.simpleTerms}</div>
            </div>
        </div>
        
        <div class="section">
            <h3 class="section-title">
                <span class="section-icon">🌍</span>
                Real-World Example
            </h3>
            <div class="example-box">
                <div class="example-label">Example:</div>
                <div class="section-content">${module.realWorldExample}</div>
            </div>
        </div>
        
        <div class="section">
            <h3 class="section-title">
                <span class="section-icon">✨</span>
                Key Takeaways
            </h3>
            <div class="key-takeaways">
                <ul>
                    ${module.keyTakeaways.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        </div>
        
        <div class="section">
            <h3 class="section-title">
                <span class="section-icon">⚡</span>
                Quick Facts
            </h3>
            <div class="quick-facts">
                <ul>
                    ${module.quickFacts.map(fact => `<li>${fact}</li>`).join('')}
                </ul>
            </div>
        </div>
        
        ${module.studyTips ? `
            <div class="section">
                <h3 class="section-title">
                    <span class="section-icon">📚</span>
                    Study Tips
                </h3>
                <div class="quick-facts">
                    <ul>
                        ${module.studyTips.map(tip => `<li>${tip}</li>`).join('')}
                    </ul>
                </div>
            </div>
        ` : ''}
    `;
}

function renderAvatarTab(module) {
    const avatar = module.avatarVoiceGuide;
    if (!avatar) return '<p>Avatar Voice Guide not available for this module.</p>';

    return `
        <div class="avatar-guide">
            <div class="avatar-intro">
                <div class="avatar-icon">🎙️</div>
                <div class="avatar-speech-bubble">
                    <p>${avatar.intro}</p>
                </div>
            </div>
            
            <div class="avatar-script">
                ${avatar.script.map((section, index) => `
                    <div class="script-section">
                        <div class="script-header">
                            <span class="script-number">${index + 1}</span>
                            <h4 class="script-title">${section.section}</h4>
                        </div>
                        <div class="script-content">
                            <div class="avatar-mini">🗣️</div>
                            <div class="script-text">${section.content}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderFloor3DTab(module) {
    const floor = module.warehouseFloor3D;
    if (!floor) return '<p>3D Warehouse Floor visualization not available for this module.</p>';

    return `
        <div class="floor-3d">
            <div class="floor-header">
                <div class="floor-icon">🏭</div>
                <h3 class="floor-title">${floor.title}</h3>
            </div>
            
            <div class="animation-frames">
                ${floor.frames.map((frame, index) => `
                    <div class="frame-card">
                        <div class="frame-number">
                            <span class="frame-badge">Frame ${frame.frameNumber}</span>
                            <span class="frame-duration">⏱️ ${frame.duration}</span>
                        </div>
                        
                        <div class="frame-content">
                            <div class="frame-section">
                                <div class="frame-label">🎬 Scene Description</div>
                                <p class="frame-text">${frame.scene}</p>
                            </div>
                            
                            <div class="frame-section">
                                <div class="frame-label">🧑 Avatar Action</div>
                                <p class="frame-text">${frame.avatarAction}</p>
                            </div>
                            
                            <div class="frame-dialogue">
                                <div class="dialogue-icon">💬</div>
                                <p class="dialogue-text">"${frame.dialogue}"</p>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function toggleModuleComplete(moduleId) {
    if (appState.completedModules.has(moduleId)) {
        appState.completedModules.delete(moduleId);
    } else {
        appState.completedModules.add(moduleId);
    }
    saveState();
    renderModules();
    showModuleDetail(moduleId);
    updateProgress();
}

// Flashcards
function renderFlashcards() {
    updateFlashcard();
}

function updateFlashcard() {
    const flashcard = studyData.flashcards[appState.currentFlashcard];
    document.getElementById('flashcardQuestion').textContent = flashcard.question;
    document.getElementById('flashcardAnswer').textContent = flashcard.answer;
    document.getElementById('flashcardCounter').textContent =
        `${appState.currentFlashcard + 1} / ${studyData.flashcards.length}`;

    // Reset flip state
    document.getElementById('flashcard').classList.remove('flipped');
    appState.flashcardFlipped = false;
}

function flipCard() {
    const flashcard = document.getElementById('flashcard');
    flashcard.classList.toggle('flipped');
    appState.flashcardFlipped = !appState.flashcardFlipped;
}

function nextFlashcard() {
    appState.currentFlashcard = (appState.currentFlashcard + 1) % studyData.flashcards.length;
    updateFlashcard();
}

function previousFlashcard() {
    appState.currentFlashcard = (appState.currentFlashcard - 1 + studyData.flashcards.length) % studyData.flashcards.length;
    updateFlashcard();
}

// Quiz
function renderQuiz() {
    const quizContent = document.getElementById('quizContent');
    quizContent.innerHTML = `
        <div class="quiz-container">
            ${studyData.quizQuestions.map((q, index) => `
                <div class="quiz-question">
                    <div class="question-number">Question ${index + 1} of ${studyData.quizQuestions.length}</div>
                    <div class="question-text">${q.question}</div>
                    <div class="quiz-options">
                        ${q.options.map((option, optIndex) => `
                            <div class="quiz-option" 
                                 data-question="${index}" 
                                 data-option="${optIndex}"
                                 onclick="selectOption(${index}, ${optIndex})">
                                <div class="option-letter">${String.fromCharCode(65 + optIndex)}</div>
                                <div class="option-text">${option}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('')}
            <div class="quiz-submit">
                <button class="btn btn-primary" onclick="submitQuiz()">Submit Quiz</button>
            </div>
            <div id="quizResult"></div>
        </div>
    `;
}

function selectOption(questionIndex, optionIndex) {
    if (appState.quizSubmitted) return;

    // Remove previous selection for this question
    document.querySelectorAll(`[data-question="${questionIndex}"]`).forEach(opt => {
        opt.classList.remove('selected');
    });

    // Add selection to clicked option
    event.currentTarget.classList.add('selected');

    // Store answer
    appState.quizAnswers[questionIndex] = optionIndex;
}

function submitQuiz() {
    if (appState.quizSubmitted) return;

    // Check if all questions are answered
    if (appState.quizAnswers.length !== studyData.quizQuestions.length) {
        alert('Please answer all questions before submitting.');
        return;
    }

    appState.quizSubmitted = true;

    // Calculate score
    let correct = 0;
    studyData.quizQuestions.forEach((q, index) => {
        const userAnswer = appState.quizAnswers[index];
        const isCorrect = userAnswer === q.correctAnswer;

        if (isCorrect) correct++;

        // Highlight correct/incorrect answers
        const options = document.querySelectorAll(`[data-question="${index}"]`);
        options.forEach((opt, optIndex) => {
            if (optIndex === q.correctAnswer) {
                opt.classList.add('correct');
            } else if (optIndex === userAnswer && !isCorrect) {
                opt.classList.add('incorrect');
            }
            opt.style.pointerEvents = 'none';
        });
    });

    const percentage = Math.round((correct / studyData.quizQuestions.length) * 100);

    // Show result
    const resultDiv = document.getElementById('quizResult');
    resultDiv.innerHTML = `
        <div class="quiz-result">
            <div class="result-score">${percentage}%</div>
            <div class="result-message">
                You got ${correct} out of ${studyData.quizQuestions.length} questions correct!
            </div>
            <div class="result-message">
                ${percentage >= 80 ? '🎉 Excellent work!' :
            percentage >= 60 ? '👍 Good job! Review the modules for better understanding.' :
                '📚 Keep studying! Review the modules and try again.'}
            </div>
            <button class="btn btn-primary" onclick="resetQuiz()">Try Again</button>
        </div>
    `;

    // Scroll to result
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function resetQuiz() {
    appState.quizAnswers = [];
    appState.quizSubmitted = false;
    renderQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Progress Tracking
function updateProgress() {
    const totalModules = studyData.modules.length;
    const completedCount = appState.completedModules.size;
    const percentage = Math.round((completedCount / totalModules) * 100);

    // Update home view progress
    document.getElementById('overallProgress').style.width = `${percentage}%`;
    document.getElementById('progressText').textContent = `${percentage}% Complete`;

    // Update progress view
    renderProgressDetails();
}

function renderProgressDetails() {
    const progressDetails = document.getElementById('progressDetails');
    const totalModules = studyData.modules.length;
    const completedCount = appState.completedModules.size;
    const percentage = Math.round((completedCount / totalModules) * 100);

    progressDetails.innerHTML = `
        <div class="progress-stats">
            <div class="stat-card">
                <div class="stat-value">${completedCount}</div>
                <div class="stat-label">Modules Completed</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${totalModules - completedCount}</div>
                <div class="stat-label">Modules Remaining</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${percentage}%</div>
                <div class="stat-label">Overall Progress</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${studyData.flashcards.length}</div>
                <div class="stat-label">Flashcards Available</div>
            </div>
        </div>
        
        <h3 style="margin: 2rem 0 1rem; font-size: 1.5rem; color: var(--color-text-primary);">Module Progress</h3>
        <div class="module-progress-list">
            ${studyData.modules.map(module => `
                <div class="module-progress-item">
                    <div class="module-progress-header">
                        <div class="module-progress-name">${module.title}</div>
                        <div class="module-progress-status">
                            ${appState.completedModules.has(module.id) ? '✅' : '⏳'}
                        </div>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${appState.completedModules.has(module.id) ? '100' : '0'}%"></div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}
