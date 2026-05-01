import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userOperations } from './database';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export interface User {
  id: number;
  username: string;
  password_hash: string;
  created_at: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: Omit<User, 'password_hash'>;
  token?: string;
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
}

// Verify password
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}

// Generate JWT token
export function generateToken(user: Omit<User, 'password_hash'>): string {
  return jwt.sign(
    { id: user.id, username: user.username },
    JWT_SECRET,
    { expiresIn: '24h' }
  );
}

// Verify JWT token
export function verifyToken(token: string): any {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

// Register user
export async function registerUser(username: string, password: string): Promise<AuthResponse> {
  try {
    // Check if user already exists
    const existingUser = userOperations.findUserByUsername(username);
    if (existingUser) {
      return {
        success: false,
        message: 'Username already exists'
      };
    }

    // Validate password
    if (password.length < 8) {
      return {
        success: false,
        message: 'Password must be at least 8 characters'
      };
    }
    
    if (!/\d/.test(password)) {
      return {
        success: false,
        message: 'Password must be at least 8 characters'
      };
    }

    // Hash password and create user
    const passwordHash = await hashPassword(password);
    const result = userOperations.createUser(username, passwordHash);
    
    const newUser = userOperations.findUserByUsername(username);
    if (!newUser) {
      return {
        success: false,
        message: 'Failed to create user'
      };
    }

    const { password_hash, ...userWithoutPassword } = newUser;
    const token = generateToken(userWithoutPassword);

    return {
      success: true,
      message: 'Account created successfully',
      user: userWithoutPassword,
      token
    };
  } catch (error) {
    console.error('Registration error:', error);
    return {
      success: false,
      message: 'Internal server error'
    };
  }
}

// Login user
export async function loginUser(username: string, password: string): Promise<AuthResponse> {
  try {
    const user = userOperations.findUserByUsername(username);
    if (!user) {
      return {
        success: false,
        message: 'Invalid username or password'
      };
    }

    const isValidPassword = await verifyPassword(password, user.password_hash);
    if (!isValidPassword) {
      return {
        success: false,
        message: 'Invalid username or password'
      };
    }

    const { password_hash, ...userWithoutPassword } = user;
    const token = generateToken(userWithoutPassword);

    return {
      success: true,
      message: 'Login successful',
      user: userWithoutPassword,
      token
    };
  } catch (error) {
    console.error('Login error:', error);
    return {
      success: false,
      message: 'Internal server error'
    };
  }
}
