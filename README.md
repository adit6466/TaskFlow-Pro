# TaskFlow Pro - Smart Task Management System

![TaskFlow Pro](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

A modern, responsive, and feature-rich task management web application built with vanilla HTML, CSS, and JavaScript. TaskFlow Pro helps users organize their daily tasks, track progress, and boost productivity with an intuitive and beautiful interface.

## 🌟 Features

### Core Functionality
- ✅ **Complete Task Management** - Create, Read, Update, Delete (CRUD) operations
- 📊 **Dashboard Overview** - Real-time statistics and progress tracking
- 🎯 **Priority Levels** - High, Medium, Low priority assignments
- 📁 **Category Organization** - Personal, Study, Work, Fitness, and Custom categories
- 🔍 **Advanced Search** - Real-time search across all tasks
- 🎨 **Filter & Sort** - Filter by status, priority, category, and sort by various criteria
- 💾 **Local Storage** - Persistent data storage with automatic save
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop devices

### User Interface
- 🎭 **Dark/Light Mode** - Toggle between themes with smooth transitions
- ✨ **Glassmorphism Design** - Modern frosted glass effect UI
- 🌈 **Gradient Backgrounds** - Beautiful animated gradient backgrounds
- 🎬 **Smooth Animations** - Polished transitions and micro-interactions
- 📈 **Progress Visualization** - Animated progress bars and counters
- 🎨 **Color-Coded Tasks** - Visual priority and category indicators

### Advanced Features
- 🖱️ **Drag & Drop** - Reorder tasks with intuitive drag and drop
- 📊 **Analytics Dashboard** - Detailed productivity insights and charts
- 🔔 **Toast Notifications** - User-friendly feedback messages
- ⌨️ **Keyboard Shortcuts** - Quick actions for power users
- 📅 **Due Date Tracking** - Set and track task deadlines
- 🎯 **Completion Tracking** - Monitor daily and overall progress
- 🔥 **Streak Counter** - Track consecutive days of productivity

## 🚀 Live Demo

Open `index.html` in your browser to see TaskFlow Pro in action!

## 📁 Project Structure

```
TaskFlow-Pro/
│
├── index.html              # Main HTML file
├── css/
│   └── style.css          # Complete styling with animations
├── js/
│   └── script.js          # Core JavaScript functionality
├── assets/
│   ├── images/            # Image assets (optional)
│   └── icons/             # Icon assets (optional)
└── README.md              # Project documentation
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with:
  - CSS Variables for theming
  - Flexbox & Grid layouts
  - Animations & Transitions
  - Glassmorphism effects
  - Media queries for responsiveness
- **JavaScript (ES6+)** - Vanilla JavaScript with:
  - DOM manipulation
  - Event handling
  - Local Storage API
  - Drag and Drop API
  - Modern ES6+ features

## 📦 Installation

1. **Clone or Download** the repository:
   ```bash
   git clone https://github.com/yourusername/taskflow-pro.git
   ```

2. **Navigate** to the project directory:
   ```bash
   cd taskflow-pro
   ```

3. **Open** `index.html` in your browser:
   - Double-click the file, or
   - Right-click and select "Open with" your preferred browser, or
   - Use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx http-server
     ```

4. **Start managing tasks!** 🎉

## 💡 Usage Guide

### Creating a Task
1. Click the **"+ New Task"** button
2. Fill in the task details:
   - Title (required)
   - Description (optional)
   - Category
   - Priority level
   - Due date
3. Click **"Save Task"**

### Managing Tasks
- **Complete**: Click the checkmark icon to mark as complete
- **Edit**: Click the edit icon to modify task details
- **Delete**: Click the trash icon to remove the task
- **Reorder**: Drag and drop tasks to change their order

### Filtering & Searching
- Use the **search bar** to find tasks by title or description
- Filter by **status** (All, Pending, Completed)
- Filter by **priority** (All, High, Medium, Low)
- Filter by **category** using the sidebar
- Sort tasks by date, priority, or due date

### Navigation
- **Dashboard**: Overview of all tasks and statistics
- **All Tasks**: Complete task list with filters
- **Analytics**: Detailed productivity insights

### Keyboard Shortcuts
- `Ctrl/Cmd + N` - Create new task
- `Ctrl/Cmd + K` - Focus search bar
- `Escape` - Close modal

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #ec4899;
    --success-color: #10b981;
    /* ... more variables */
}
```

### Adding Categories
1. Update the HTML in `index.html` (sidebar category list)
2. Add the category option in the task form
3. Update the `getCategoryIcon()` function in `js/script.js`

### Modifying Animations
Adjust animation properties in `css/style.css`:

```css
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
```

## 📊 Features Breakdown

### Dashboard
- Total tasks counter
- Completed tasks counter
- Pending tasks counter
- Completion rate percentage
- Animated progress bar
- Recent tasks preview

### Task Management
- Create tasks with full details
- Edit existing tasks
- Delete tasks with confirmation
- Mark tasks as complete/incomplete
- Drag and drop reordering
- Priority-based color coding

### Analytics
- Tasks by category breakdown
- Tasks by priority distribution
- Productivity streak counter
- Total completed tasks
- Today's completed tasks
- Average completion rate

### Responsive Design
- **Mobile** (< 768px): Collapsible sidebar, stacked layout
- **Tablet** (768px - 1024px): Optimized grid layouts
- **Desktop** (> 1024px): Full sidebar, multi-column grids

## 🔧 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 📱 Mobile Support

TaskFlow Pro is fully responsive and works seamlessly on:
- 📱 Smartphones (iOS & Android)
- 📱 Tablets (iPad, Android tablets)
- 💻 Laptops & Desktops

## 🎯 Performance

- **Fast Loading**: Optimized CSS and JavaScript
- **Smooth Animations**: Hardware-accelerated transitions
- **Efficient Storage**: Compressed JSON in localStorage
- **No Dependencies**: Pure vanilla JavaScript (no frameworks)

## 🔐 Data Privacy

- All data is stored **locally** in your browser
- No server communication
- No data collection or tracking
- Complete privacy and control

## 🚀 Future Enhancements

Potential features for future versions:
- [ ] Cloud sync with Firebase/Supabase
- [ ] Pomodoro timer integration
- [ ] Calendar view
- [ ] Task templates
- [ ] Recurring tasks
- [ ] Task sharing and collaboration
- [ ] Export to PDF/CSV
- [ ] Weather widget
- [ ] AI-powered task suggestions
- [ ] Voice input for tasks
- [ ] Progressive Web App (PWA) support
- [ ] Multi-language support

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Code Structure

### HTML Structure
- Semantic HTML5 elements
- Accessible ARIA labels
- SEO-friendly meta tags
- Organized sections

### CSS Architecture
- CSS Variables for theming
- Mobile-first approach
- BEM-like naming convention
- Modular component styles

### JavaScript Organization
- Modular function structure
- Event-driven architecture
- Clean separation of concerns
- Comprehensive comments

## 🐛 Known Issues

None at the moment! Report issues on GitHub.

## 📄 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2026 TaskFlow Pro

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
SOFTWARE.
```

## 👨‍💻 Developer

Created with ❤️ by [Your Name]

## 🙏 Acknowledgments

- Font Awesome for icons
- Google Fonts for Poppins font family
- Inspiration from modern task management apps

## 📞 Support

For support, questions, or feedback:
- Open an issue on GitHub
- Email: support@taskflowpro.com (example)
- Twitter: @taskflowpro (example)

## ⭐ Show Your Support

If you find this project helpful, please give it a ⭐ on GitHub!

---

**Built with vanilla HTML, CSS, and JavaScript - No frameworks, just pure web development! 🚀**

---

## 📸 Screenshots

### Dashboard View
![Dashboard](screenshots/dashboard.png)

### Task Management
![Tasks](screenshots/tasks.png)

### Analytics
![Analytics](screenshots/analytics.png)

### Dark Mode
![Dark Mode](screenshots/dark-mode.png)

### Mobile View
![Mobile](screenshots/mobile.png)

---

**Happy Task Managing! 📝✨**