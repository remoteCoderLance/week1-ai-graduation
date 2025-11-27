LearnHub - E-Learning Platform Prototype 🎓
A clean, responsive mini e-learning platform built with HTML, CSS, and JavaScript that demonstrates course management with progress tracking.

🚀 Features
Course Catalog: Grid layout displaying available courses

Course Details Modal: Detailed view with lessons list and progress

Progress Tracking: Visual progress bars and completion status

Completion System: Mark courses as completed with certificate recognition

Responsive Design: Works seamlessly on desktop and mobile devices

Hover Effects: Smooth animations and interactive elements

Sample Data: Includes 4 demo courses with full lesson content

📁 Project Structure

learnhub/
├── index.html          # Main HTML file
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript functionality and data
└── README.md           # This file

🛠️ Technologies Used
HTML5: Semantic structure and accessibility

CSS3: Modern styling with Flexbox/Grid, gradients, and animations

JavaScript ES6+: Dynamic content, modal management, and data handling

🎯 Core Functionality
Course Management
Display courses in an attractive grid layout

Show course categories, duration, and lesson counts

Visual progress indicators

Completion status tracking

Interactive Elements
Modal System: Click any course to view detailed information

Progress Tracking: Real-time progress updates

Completion Workflow: Mark courses as completed with feedback

Hover Effects: Enhanced user experience with smooth transitions

Sample Courses Included
JavaScript Fundamentals (Programming) - 12 lessons

Web Design Principles (Design) - 8 lessons

Python for Beginners (Programming) - 15 lessons

Digital Marketing Basics (Marketing) - 6 lessons

🎨 Design Features
Modern UI: Clean, professional appearance with gradient accents

Color Scheme: Purple gradient theme with complementary colors

Typography: Segoe UI font stack for optimal readability

Responsive Grid: Adaptive layout for all screen sizes

Smooth Animations: CSS transitions for interactive elements

🚀 Quick Start
Download the files:

index.html

styles.css

script.js

Open in browser:

# Simply open index.html in your preferred browser
open index.html

Start exploring:

Browse courses on the home page

Click "View Course" to see details

Mark courses as completed

Track your learning progress

💡 How to Customize
Adding New Courses
Edit the courses array in script.js:

javascript

const newCourse = {
    id: 5,
    title: "Your Course Title",
    category: "Category",
    description: "Course description",
    duration: "X weeks",
    lessons: 10,
    progress: 0,
    lessonsList: ["Lesson 1", "Lesson 2", ...],
    completed: false
};

Modifying Styling
Colors: Update CSS variables in styles.css

Layout: Adjust grid settings in .courses-grid

Animations: Modify transition properties throughout

Extending Functionality
Add user authentication

Implement backend data persistence

Include video lesson support

Add quiz/assessment features

🎯 Browser Compatibility
✅ Chrome 60+

✅ Firefox 55+

✅ Safari 12+

✅ Edge 79+

📱 Responsive Breakpoints
Desktop: 1200px+ (Full grid layout)

Tablet: 768px - 1199px (Adaptive columns)

Mobile: < 768px (Single column layout)

🔧 Future Enhancements
User accounts and progress persistence

Video lesson integration

Quiz and assessment system

Course search and filtering

Social features (reviews, ratings)

Admin panel for course management

Payment integration for premium courses

📄 License
This project is open source and available under the MIT License.

🤝 Contributing
Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

Built with pure HTML, CSS, and JavaScript - No frameworks required! 🎉