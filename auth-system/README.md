# CS365 Authentication System

A modern authentication system built with Next.js, featuring glassmorphic UI design and complete backend functionality.

## Features

### Frontend
- **Glassmorphic Design**: Modern UI with blur effects and transparency
- **Animated 3D Background**: Floating shapes with smooth animations
- **Responsive Layout**: Works on all device sizes
- **Real-time Validation**: Form validation with instant feedback
- **Toast Notifications**: Glass-styled success/error messages
- **Password Visibility Toggle**: Show/hide password functionality
- **Loading States**: Smooth loading animations

### Backend
- **SQLite Database**: Lightweight and efficient data storage
- **Secure Authentication**: bcrypt password hashing
- **JWT Tokens**: Secure session management
- **API Routes**: RESTful endpoints for auth operations
- **Input Validation**: Server-side validation and sanitization

## Tech Stack

- **Frontend**: Next.js 16, React 18, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, SQLite, bcrypt, JWT
- **UI Components**: Lucide React icons, CSS animations
- **Database**: SQLite with better-sqlite3 driver

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/KittiphonKamnuan/cs365-last.git
cd cs365-last
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3001](http://localhost:3001) in your browser.

## API Endpoints

### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "string",
  "password": "string"
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "string",
  "password": "string"
}
```

## Password Requirements

- Minimum 8 characters
- Must contain at least 1 number
- Stored securely with bcrypt hashing

## Database Schema

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Security Features

- **Password Hashing**: bcrypt with 10 salt rounds
- **JWT Authentication**: 24-hour token expiration
- **Input Validation**: Client and server-side validation
- **Error Handling**: Secure error responses
- **SQL Injection Prevention**: Parameterized queries

## Project Structure

```
src/
├── app/
│   ├── api/auth/          # API routes
│   │   ├── register/
│   │   └── login/
│   └── page.tsx           # Main authentication page
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── auth-form.tsx      # Authentication form
│   ├── floating-shapes.tsx # Animated background
│   └── glass-toast.tsx    # Toast notifications
└── lib/
    ├── auth.ts            # Authentication logic
    ├── database.ts        # Database operations
    └── utils.ts           # Utility functions
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Environment Variables

Create a `.env.local` file for production:

```env
JWT_SECRET=your-super-secret-jwt-key
```

## Deployment

This project can be deployed on Vercel, Netlify, or any platform supporting Next.js.

## License

MIT License - feel free to use this project for learning or development.
