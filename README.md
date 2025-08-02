# NextJS Auth Starter

A production-ready authentication and user management system built with Next.js 15, NextAuth.js, MongoDB, and Tailwind CSS. Get started in minutes with email/password, Google, and GitHub authentication.

## 🚀 Quick Start

```bash
npx degit your-username/nextjs-auth-starter my-auth-app
cd my-auth-app
npm install
```

## ✨ Features

- **🔐 Complete Authentication System**
  - Email/password authentication with bcrypt hashing
  - OAuth integration (Google & GitHub)
  - Secure session management with NextAuth.js
  - Email verification and password reset workflows

- **👤 User Management**
  - User registration and profile management
  - Role-based access control
  - Protected routes and API endpoints
  - Account verification and security features

- **📧 Email Workflows**
  - Welcome emails for new users
  - Email verification for account activation
  - Password reset with secure tokens
  - Customizable email templates with Nodemailer

- **🎨 Modern UI/UX**
  - Responsive design with Tailwind CSS
  - Beautiful components with Shadcn UI
  - Dark mode support
  - Mobile-first approach

- **🛡️ Security & Best Practices**
  - CSRF protection
  - Rate limiting ready
  - Secure password hashing
  - Environment variable management
  - Input validation and sanitization

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS, Shadcn UI
- **Authentication**: NextAuth.js v5 (Auth.js)
- **Database**: MongoDB with Mongoose ODM
- **Email**: Nodemailer
- **Security**: bcrypt, CSRF protection
- **Deployment**: Vercel-ready

## 📋 Prerequisites

- Node.js 18+
- MongoDB database (local or MongoDB Atlas)
- Email service (Gmail, SendGrid, etc.)
- OAuth app credentials (optional)

## ⚙️ Environment Setup

1. **Copy environment file:**
   ```bash
   cp .env.example .env.local
   ```

2. **Configure your environment variables in `.env.local`:**

   ```env
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/nextjs-auth-starter
   # For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/database

   # NextAuth.js Configuration
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-super-secret-key-here-change-this-in-production

   # OAuth Providers (Optional)
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   GITHUB_CLIENT_ID=your-github-client-id
   GITHUB_CLIENT_SECRET=your-github-client-secret

   # Email Configuration
   EMAIL_SERVER_HOST=smtp.gmail.com
   EMAIL_SERVER_PORT=587
   EMAIL_SERVER_USER=your-email@gmail.com
   EMAIL_SERVER_PASSWORD=your-app-password
   EMAIL_FROM=your-email@gmail.com

   # Application Configuration
   APP_NAME=NextJS Auth Starter
   APP_URL=http://localhost:3000

   # Security
   BCRYPT_ROUNDS=12
   JWT_SECRET=your-jwt-secret-key-here
   ```

## 🚀 Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up your database:**
   - For local MongoDB: Make sure MongoDB is running
   - For MongoDB Atlas: Create a cluster and get your connection string

3. **Configure OAuth providers (optional):**

   **Google OAuth:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add `http://localhost:3000/api/auth/callback/google` to authorized redirect URIs

   **GitHub OAuth:**
   - Go to GitHub Settings > Developer settings > OAuth Apps
   - Create a new OAuth App
   - Set Authorization callback URL to `http://localhost:3000/api/auth/callback/github`

4. **Configure email service:**
   - For Gmail: Enable 2FA and create an App Password
   - For other providers: Update SMTP settings accordingly

## 🏃‍♂️ Running the Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start

# Linting
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── auth/          # Authentication endpoints
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Protected dashboard
│   ├── profile/           # User profile page
│   └── layout.js          # Root layout
├── components/            # React components
│   ├── auth/              # Authentication components
│   ├── layout/            # Layout components
│   ├── providers/         # Context providers
│   └── ui/                # Shadcn UI components
├── lib/                   # Utility libraries
│   ├── auth.js            # NextAuth configuration
│   ├── email.js           # Email utilities
│   ├── mongodb.js         # Database connection
│   └── utils.js           # General utilities
├── models/                # Database models
│   └── User.js            # User model
└── middleware.js          # Next.js middleware
```

## 🔐 Authentication Flow

### Email/Password Registration
1. User signs up with email and password
2. Account created with email verification token
3. Verification email sent to user
4. User clicks verification link
5. Account activated and welcome email sent

### OAuth Registration
1. User clicks OAuth provider button
2. Redirected to provider for authorization
3. Account created automatically upon successful OAuth
4. User redirected to dashboard

### Password Reset
1. User requests password reset
2. Reset token generated and emailed
3. User clicks reset link with token
4. New password set and confirmation email sent

## 🛡️ Security Features

- **Password Security**: bcrypt hashing with configurable rounds
- **Session Management**: Secure JWT tokens with NextAuth.js
- **CSRF Protection**: Built-in CSRF protection
- **Email Verification**: Required for account activation
- **Rate Limiting**: Ready for implementation
- **Input Validation**: Server-side validation for all inputs
- **Secure Headers**: Security headers configured

## 📧 Email Templates

The system includes beautiful, responsive email templates for:
- Welcome emails
- Email verification
- Password reset
- Password change confirmation

All templates are customizable and include your app branding.

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
The app is compatible with any Node.js hosting platform:
- Netlify
- Railway
- Heroku
- DigitalOcean App Platform

## 🔧 Customization

### Adding New OAuth Providers
1. Install the provider package
2. Add provider configuration in `src/lib/auth.js`
3. Add environment variables
4. Update the UI components

### Customizing Email Templates
Edit the templates in `src/lib/email.js` to match your brand.

### Adding New User Fields
1. Update the User model in `src/models/User.js`
2. Update the registration form
3. Update the profile page
4. Update API endpoints

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📚 API Documentation

### Authentication Endpoints

- `POST /api/auth/signup` - User registration
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/me` - Update user profile

### NextAuth.js Endpoints

- `GET/POST /api/auth/signin` - Sign in
- `GET/POST /api/auth/signout` - Sign out
- `GET /api/auth/session` - Get session
- `GET /api/auth/providers` - Get available providers
- `GET/POST /api/auth/callback/*` - OAuth callbacks

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [NextAuth.js](https://next-auth.js.org/) - Authentication for Next.js
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Shadcn UI](https://ui.shadcn.com/) - Beautiful UI components
- [MongoDB](https://www.mongodb.com/) - NoSQL database
- [Mongoose](https://mongoosejs.com/) - MongoDB object modeling

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Join our community discussions

---

**Happy coding! 🚀**
