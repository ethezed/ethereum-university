// Mobile navigation toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all course cards and feature items
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.course-card, .feature-item, .content-grid');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Interactive blockchain animation
document.addEventListener('DOMContentLoaded', () => {
    const blocks = document.querySelectorAll('.block');
    const connections = document.querySelectorAll('.connection');
    
    // Add click interaction to blocks
    blocks.forEach((block, index) => {
        block.addEventListener('click', () => {
            // Add pulse effect
            block.style.animation = 'none';
            block.offsetHeight; // Trigger reflow
            block.style.animation = 'pulse 0.5s ease-in-out, float 3s ease-in-out infinite';
            
            // Animate connections
            connections.forEach(connection => {
                connection.style.background = '#10b981';
                setTimeout(() => {
                    connection.style.background = '#3b82f6';
                }, 500);
            });
        });
        
        // Add hover effect
        block.addEventListener('mouseenter', () => {
            block.style.transform = 'translateY(-10px) scale(1.1)';
        });
        
        block.addEventListener('mouseleave', () => {
            block.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Progress tracking for learning modules
class ProgressTracker {
    constructor() {
        this.progress = JSON.parse(localStorage.getItem('learningProgress')) || {};
    }
    
    markComplete(module, lesson) {
        if (!this.progress[module]) {
            this.progress[module] = [];
        }
        if (!this.progress[module].includes(lesson)) {
            this.progress[module].push(lesson);
            this.saveProgress();
        }
    }
    
    isComplete(module, lesson) {
        return this.progress[module] && this.progress[module].includes(lesson);
    }
    
    getModuleProgress(module) {
        const lessons = this.getModuleLessons(module);
        const completed = this.progress[module] ? this.progress[module].length : 0;
        return Math.round((completed / lessons.length) * 100);
    }
    
    getModuleLessons(module) {
        const lessonCounts = {
            'blockchain': ['basics', 'consensus', 'mining', 'smart-contracts'],
            'nft': ['introduction', 'standards', 'marketplaces', 'use-cases'],
            'dao': ['governance', 'voting', 'treasury', 'examples'],
            'defi': ['amm', 'lending', 'yield-farming', 'risks'],
            'layer2': ['scaling', 'optimistic', 'zk-rollups', 'networks']
        };
        return lessonCounts[module] || [];
    }
    
    saveProgress() {
        localStorage.setItem('learningProgress', JSON.stringify(this.progress));
    }
}

// Initialize progress tracker
const progressTracker = new ProgressTracker();

// Quiz functionality
class Quiz {
    constructor(questions) {
        this.questions = questions;
        this.currentQuestion = 0;
        this.score = 0;
        this.answers = [];
    }
    
    renderQuestion() {
        const question = this.questions[this.currentQuestion];
        return `
            <div class="quiz-question">
                <h3>Question ${this.currentQuestion + 1} of ${this.questions.length}</h3>
                <p>${question.question}</p>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <label class="quiz-option">
                            <input type="radio" name="answer" value="${index}">
                            <span>${option}</span>
                        </label>
                    `).join('')}
                </div>
                <button class="btn btn-primary quiz-next" onclick="quiz.nextQuestion()">
                    ${this.currentQuestion === this.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                </button>
            </div>
        `;
    }
    
    nextQuestion() {
        const selected = document.querySelector('input[name="answer"]:checked');
        if (!selected) {
            alert('Please select an answer');
            return;
        }
        
        const answer = parseInt(selected.value);
        this.answers.push(answer);
        
        if (answer === this.questions[this.currentQuestion].correct) {
            this.score++;
        }
        
        this.currentQuestion++;
        
        if (this.currentQuestion < this.questions.length) {
            document.getElementById('quiz-container').innerHTML = this.renderQuestion();
        } else {
            this.showResults();
        }
    }
    
    showResults() {
        const percentage = Math.round((this.score / this.questions.length) * 100);
        const passed = percentage >= 70;
        
        document.getElementById('quiz-container').innerHTML = `
            <div class="quiz-results">
                <h3>Quiz Complete!</h3>
                <div class="score-circle">
                    <span class="score">${percentage}%</span>
                </div>
                <p>You scored ${this.score} out of ${this.questions.length} questions correctly.</p>
                <div class="result-message ${passed ? 'passed' : 'failed'}">
                    ${passed ? '🎉 Congratulations! You passed!' : '📚 Keep studying and try again!'}
                </div>
                <button class="btn btn-primary" onclick="location.reload()">Retake Quiz</button>
            </div>
        `;
        
        if (passed) {
            // Mark lesson as complete
            const module = window.location.pathname.split('/').pop().replace('.html', '');
            progressTracker.markComplete(module, 'quiz');
        }
    }
}

// Utility functions
function createProgressBar(percentage) {
    return `
        <div class="progress-bar">
            <div class="progress-fill" style="width: ${percentage}%"></div>
            <span class="progress-text">${percentage}% Complete</span>
        </div>
    `;
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Theme toggle functionality
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Initialize theme
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
});
