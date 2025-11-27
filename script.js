// Course data
const courses = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        category: "Programming",
        description: "Learn the basics of JavaScript programming language including variables, functions, and control structures.",
        duration: "4 weeks",
        lessons: 12,
        progress: 25,
        lessonsList: [
            "Introduction to JavaScript",
            "Variables and Data Types",
            "Operators and Expressions",
            "Control Structures",
            "Functions",
            "Arrays",
            "Objects",
            "DOM Manipulation",
            "Events",
            "ES6 Features",
            "Async Programming",
            "Final Project"
        ],
        completed: false
    },
    {
        id: 2,
        title: "Web Design Principles",
        category: "Design",
        description: "Master the principles of modern web design including layout, typography, and color theory.",
        duration: "3 weeks",
        lessons: 8,
        progress: 50,
        lessonsList: [
            "Design Fundamentals",
            "Color Theory",
            "Typography",
            "Layout Principles",
            "Responsive Design",
            "UI/UX Basics",
            "Design Tools",
            "Portfolio Project"
        ],
        completed: false
    },
    {
        id: 3,
        title: "Python for Beginners",
        category: "Programming",
        description: "Start your programming journey with Python. Learn syntax, data structures, and build your first applications.",
        duration: "5 weeks",
        lessons: 15,
        progress: 0,
        lessonsList: [
            "Python Setup",
            "Basic Syntax",
            "Data Types",
            "Control Flow",
            "Functions",
            "Lists and Tuples",
            "Dictionaries",
            "File Handling",
            "Error Handling",
            "OOP Basics",
            "Modules",
            "Working with APIs",
            "Web Scraping",
            "Data Analysis",
            "Final Project"
        ],
        completed: false
    },
    {
        id: 4,
        title: "Digital Marketing Basics",
        category: "Marketing",
        description: "Learn essential digital marketing strategies including SEO, social media, and email marketing.",
        duration: "2 weeks",
        lessons: 6,
        progress: 100,
        lessonsList: [
            "Marketing Fundamentals",
            "SEO Basics",
            "Social Media Marketing",
            "Email Marketing",
            "Content Strategy",
            "Analytics and Metrics"
        ],
        completed: true
    }
];

// DOM Elements
const coursesContainer = document.getElementById('courses-container');
const courseModal = document.getElementById('course-modal');
const courseDetail = document.getElementById('course-detail');
const closeBtn = document.querySelector('.close-btn');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadCourses();
    setupEventListeners();
});

// Load courses into the grid
function loadCourses() {
    coursesContainer.innerHTML = '';
    
    courses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesContainer.appendChild(courseCard);
    });
}

// Create course card HTML
function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
        <div class="course-header">
            <div>
                <h3 class="course-title">${course.title}</h3>
                <span class="course-category">${course.category}</span>
            </div>
        </div>
        <p class="course-description">${course.description}</p>
        <div class="course-meta">
            <span>${course.duration}</span>
            <span>${course.lessons} lessons</span>
        </div>
        <div class="course-progress">
            <div class="progress-bar" style="width: ${course.progress}%"></div>
        </div>
        <button class="btn btn-primary view-course-btn" data-id="${course.id}">
            ${course.completed ? 'View Certificate' : 'View Course'}
        </button>
    `;
    
    return card;
}

// Setup event listeners
function setupEventListeners() {
    // Close modal when clicking X
    closeBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    courseModal.addEventListener('click', function(e) {
        if (e.target === courseModal) {
            closeModal();
        }
    });
    
    // View course button clicks (delegated)
    coursesContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('view-course-btn')) {
            const courseId = parseInt(e.target.getAttribute('data-id'));
            openCourseModal(courseId);
        }
    });
}

// Open course modal
function openCourseModal(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    courseDetail.innerHTML = createCourseDetailHTML(course);
    courseModal.style.display = 'block';
}

// Close modal
function closeModal() {
    courseModal.style.display = 'none';
}

// Create course detail HTML
function createCourseDetailHTML(course) {
    const completedLessons = Math.floor((course.progress / 100) * course.lessonsList.length);
    
    return `
        <div class="course-detail-header">
            <h2>${course.title}</h2>
            <span class="course-category">${course.category}</span>
            <p class="course-description">${course.description}</p>
            <div class="course-meta">
                <span><strong>Duration:</strong> ${course.duration}</span>
                <span><strong>Progress:</strong> ${course.progress}%</span>
                <span><strong>Lessons:</strong> ${course.lessons}</span>
            </div>
        </div>
        
        <div class="lessons-list">
            <h3>Course Content</h3>
            ${course.lessonsList.map((lesson, index) => `
                <div class="lesson-item ${index < completedLessons ? 'completed' : ''}">
                    <span>${index + 1}. ${lesson}</span>
                    ${index < completedLessons ? '<span>✅ Completed</span>' : ''}
                </div>
            `).join('')}
        </div>
        
        <div class="completion-section">
            ${!course.completed ? `
                <button class="btn btn-complete complete-course-btn" data-id="${course.id}">
                    Mark Course as Completed
                </button>
            ` : `
                <div class="completion-message">
                    <h3>🎉 Course Completed!</h3>
                    <p>You've successfully completed this course on ${new Date().toLocaleDateString()}</p>
                    <button class="btn btn-secondary" onclick="closeModal()">Close</button>
                </div>
            `}
        </div>
    `;
}

// Mark course as completed (added to global scope for HTML onclick)
window.completeCourse = function(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (course) {
        course.completed = true;
        course.progress = 100;
        
        // Update the UI
        loadCourses();
        closeModal();
        
        // Show success message
        alert(`Congratulations! You've completed "${course.title}"`);
    }
};

// Add event listener for complete course button (delegated)
courseDetail.addEventListener('click', function(e) {
    if (e.target.classList.contains('complete-course-btn')) {
        const courseId = parseInt(e.target.getAttribute('data-id'));
        completeCourse(courseId);
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});