# Career Guidance Web App

A modern, interactive web application built with **Vite + React** that helps users discover their ideal career paths through an intelligent quiz system. The app features beautiful UI with glassmorphism effects, smooth animations, and a comprehensive career recommendation engine.

## 🌟 Features

✨ **User Authentication**
- Simple email/password registration and login
- Frontend-only authentication using localStorage
- Password validation and error handling

🎯 **Interactive Career Quiz**
- 10 engaging, multiple-choice questions
- Real-time progress tracking
- Smooth question transitions with animations
- Next/Previous navigation

💼 **Smart Career Recommendations**
- AI-powered scoring system
- 4 career categories: Technology, Design, Business, Healthcare
- Personalized career matches with match scores
- Detailed career descriptions and required skills

🎨 **Modern UI/UX**
- Glassmorphism design patterns
- Beautiful gradient backgrounds
- Responsive design (mobile, tablet, desktop)
- Smooth animations with Framer Motion

🌓 **Dark Mode**
- Toggle between light and dark themes
- Persistent theme preference
- Smooth transitions

## 📁 Project Structure

```
career-guidance-app/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation bar with theme toggle
│   │   ├── QuestionCard.jsx        # Quiz question component
│   │   ├── ResultCard.jsx          # Career result display component
│   │   └── ProtectedRoute.jsx      # Protected route wrapper
│   ├── pages/
│   │   ├── HomePage.jsx            # Landing page
│   │   ├── LoginPage.jsx           # User login
│   │   ├── RegisterPage.jsx        # User registration
│   │   ├── DashboardPage.jsx       # Main dashboard
│   │   ├── QuizPage.jsx            # Career quiz
│   │   └── ResultsPage.jsx         # Quiz results & recommendations
│   ├── context/
│   │   ├── ThemeContext.jsx        # Dark mode context
│   │   └── AuthContext.jsx         # Authentication context
│   ├── App.jsx                     # Main app component with routing
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles
├── public/
├── index.html                      # HTML template
├── package.json                    # Project dependencies
├── vite.config.js                  # Vite configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── postcss.config.js               # PostCSS configuration
├── .eslintrc.cjs                   # ESLint configuration
└── README.md                       # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd career-guidance-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - The app will hot-reload on any changes

## 📦 Dependencies

### Core
- **React** (18.2.0) - UI library
- **React Router** (6.20.0) - Client-side routing
- **Vite** (5.0.8) - Build tool and dev server

### Styling
- **Tailwind CSS** (3.3.6) - Utility-first CSS framework
- **PostCSS** (8.4.32) - CSS processing

### Animations
- **Framer Motion** (10.16.16) - Animation library

### Icons
- **Lucide React** (0.292.0) - Icon library

## 🎮 Usage

### 1. Landing Page
- View project features and benefits
- Sign up or sign in links

### 2. Registration
- Create a new account with name, email, and password
- Password must be at least 6 characters
- Email validation included

### 3. Login
- Sign in with registered email and password
- Redirects to dashboard on success

### 4. Dashboard
- Welcome message with personalized greeting
- Start career quiz button
- Information about the quiz process
- Career categories overview

### 5. Career Quiz
- Answer 10 thought-provoking questions
- Progress bar shows completion percentage
- Each answer contributes to category scores
- Next/Previous navigation
- Automatic advance to results after final answer

### 6. Results Page
- Recommended career title and description
- Category-specific information
- Required skills list
- Match percentage score
- Score breakdown for all categories
- Options to retake quiz or return to dashboard

## 🔐 Authentication Details

### User Data Storage
- Users are stored in `localStorage` under the key `users`
- Current session stored under `user` key
- Passwords stored in plain text (⚠️ For demo only - use proper authentication in production)

### Sample Test Account
You can create a test account:
- **Email**: test@example.com
- **Password**: password123
- **Name**: Test User

## 🎓 Quiz Scoring System

The quiz uses a scoring algorithm:
- Each question has 4 options
- Each option contributes to different categories
- Categories: Technology, Design, Business, Healthcare
- Final recommendation based on highest category score
- Match percentage calculated as: (highest_score / max_possible) × 100

### Sample Questions
1. Technical skills interest
2. Work environment preference
3. Visual design appreciation
4. Data and analytics interest
5. Helping others importance
6. Problem-solving approach
7. Innovation and learning
8. Valued skills
9. Ideal project type
10. Financial success importance

## 🎨 Customization

### Changing Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your colors */ },
      gradient: { /* your gradient */ }
    }
  }
}
```

### Adding Career Categories
Edit career data in `src/pages/ResultsPage.jsx`:
```javascript
const careerData = {
  YourCategory: {
    title: 'Career Title',
    description: 'Description...',
    skills: ['Skill1', 'Skill2', ...]
  }
}
```

### Modifying Quiz Questions
Update `questions` array in `src/pages/QuizPage.jsx`

## 🔧 Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder ready for deployment.

## 👀 Preview Production Build
```bash
npm run preview
```

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is in use, Vite will automatically use the next available port.

### Node Modules Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Hot Reload Not Working
- Make sure you're saving files in your editor
- Check that the dev server is running
- Try restarting the development server

## 📝 Environment Setup

### Development
```bash
npm run dev        # Start dev server
npm run lint       # Run ESLint
npm run build      # Build for production
npm run preview    # Preview production build
```

## 🎯 Best Practices Used

✅ **Component Organization** - Separated into pages and reusable components
✅ **State Management** - Used React Context API for global state
✅ **Protected Routes** - Authentication checks on protected pages
✅ **Error Handling** - Input validation and error messages
✅ **Responsive Design** - Mobile-first approach with Tailwind
✅ **Accessibility** - Semantic HTML and keyboard navigation
✅ **Performance** - Code splitting with React Router
✅ **Code Quality** - ESLint configuration included

## 🚀 Deployment

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir dist
```

### GitHub Pages
```bash
npm run build
# Upload dist folder to GitHub Pages
```

## 📄 Future Enhancements

- Backend API integration for user data persistence
- Advanced authentication (OAuth, JWT)
- User profile and history tracking
- Multiple quiz variations
- Career path roadmaps
- Skill development resources
- Social sharing features
- Admin dashboard
- Analytics and insights

## 💡 Tips

- Use the quiz multiple times to explore different career paths
- Try different combinations of answers to see different recommendations
- Share results with friends and family
- Dark mode is great for late-night career exploration!

## 📞 Support

For issues or questions, please check:
1. Browser console for error messages
2. Network tab for API issues
3. localStorage for data issues

## 📄 License

This project is created for educational and demonstration purposes.

## 🙏 Acknowledgments

- Built with **Vite** for lightning-fast development
- Styled with **Tailwind CSS** for rapid UI development
- Animated with **Framer Motion** for smooth interactions
- Icons from **Lucide React**

---

**Happy Career Exploring! 🚀**
