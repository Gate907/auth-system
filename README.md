# Authentication System

A full-stack web application featuring secure user authentication with JWT tokens, built with React.js frontend and Node.js backend.

## 🚀 Features

- **User Registration** - Sign up with name, email, and password
- **Secure Login** - JWT-based authentication system
- **Protected Routes** - Access control for authenticated users
- **Profile Management** - View and update user profile
- **Session Persistence** - Stay logged in across browser sessions
- **Form Validation** - Real-time client-side validation
- **Error Handling** - Comprehensive error messages and states
- **Responsive Design** - Mobile-friendly interface

## 🛠️ Technologies Used

### Frontend
- **React.js** - UI library with hooks and context
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Context API** - Global state management
- **CSS3** - Responsive styling

### Backend
- **Node.js** - Runtime environment
- **Fastify** - Web framework
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
auth-system/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── SignUp.js
│   │   │   ├── Profile.js
│   │   │   └── ProtectedRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── services/
│   │   │   └── api.js
│   │   └── App.js
│   └── package.json
└── backend/
    ├── routes/
    ├── middleware/
    └── server.js
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd auth-system
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Environment Setup**
   Create `.env` file in backend directory:
   ```
   JWT_SECRET=your-jwt-secret-key
   PORT=5000
   ```

### Running the Application

1. **Start Backend Server**
   ```bash
   cd backend
   npm start
   # Server runs on http://localhost:5000
   ```

2. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm start
   # App runs on http://localhost:3000
   ```

## 📚 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | User registration |
| POST | `/api/login` | User login |
| GET | `/api/profile` | Get user profile |
| PUT | `/api/profile` | Update user profile |

## 🔐 Security Features

- **Password Hashing** - Secure password storage with bcrypt
- **JWT Tokens** - Stateless authentication
- **Protected Routes** - Authorization checks
- **Input Validation** - Server and client-side validation
- **CORS Configuration** - Secure cross-origin requests

## 🎯 Key Components

### AuthContext
- Global authentication state management
- User login/logout functionality
- Token management
- Error handling

### Protected Routes
- Route-level access control
- Automatic redirects for unauthenticated users
- Session validation

### Form Components
- Real-time validation
- Error state management
- Loading indicators
- User feedback

## 📱 User Interface

- **Clean Design** - Modern and intuitive interface
- **Responsive Layout** - Works on desktop and mobile
- **Loading States** - Visual feedback during operations
- **Error Messages** - Clear validation and error reporting
- **Navigation** - Seamless routing between pages

## 🧪 Testing

```bash
# Run frontend tests
cd frontend
npm test

# Run backend tests
cd backend
npm test
```

## 🚀 Deployment

### Frontend
- Deploy to Netlify, Vercel, or similar platform
- Build production version: `npm run build`

### Backend
- Deploy to Heroku, Railway, or similar platform
- Set environment variables in production

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -am 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

## 🙏 Acknowledgments

- React.js documentation and community
- JWT.io for token debugging
- Stack Overflow community for problem solving

---

⭐ **If you found this project helpful, please give it a star!**
