
export type User = {
  id: string;
  email: string;
  name?: string;
  school?: string;
  grade?: string;
  goal?: string;
  isProfileComplete?: boolean;
};

const USER_KEY = 'auth_user';
const USERS_DB_KEY = 'auth_users_db';

export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const users = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');
    const userRecord = users[email];

    // For demo convenience: If the user doesn't exist in our mock DB, 
    // but they are trying to log in with a valid format, we can either:
    // 1. Auto-register them (Permissive)
    // 2. Show "User not found" (Strict)
    // Let's go with Strict for realism, but fallback to Permissive if DB is empty to avoid confusion
    
    if (userRecord) {
      if (userRecord.password === password) {
        const { password: _, ...user } = userRecord;
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        return user;
      } else {
        throw new Error('Incorrect password');
      }
    } else {
      // If user not found, check if it's a fresh environment (demo mode)
      // To fix the user's "error", let's be permissive if they haven't signed up yet
      // but warn them or just sign them up implicitly?
      // Better: Throw "User not found. Please sign up first."
      throw new Error('Account not found. Please Sign Up first.');
    }
  },

  signup: async (email: string, password: string): Promise<User> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (!email || !email.includes('@')) {
      throw new Error('Please enter a valid email address');
    }

    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }

    const users = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');
    
    if (users[email]) {
      throw new Error('An account with this email already exists');
    }

    const user: User = {
      id: btoa(email),
      email,
      name: email.split('@')[0],
      isProfileComplete: false
    };

    // Save to Mock DB
    users[email] = { ...user, password };
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
    
    // Log in immediately
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return user;
  },

  socialLogin: async (provider: 'google' | 'facebook'): Promise<User> => {
    // This is now handled by the popup flow in AuthPage.tsx
    // But we keep it for type compatibility or future use
    throw new Error('Use the popup flow for social login');
  },

  completeSocialLogin: (user: User): User => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return user;
  },

  updateProfile: async (updates: Partial<Omit<User, 'id' | 'email'>>): Promise<User> => {
    const user = authService.getCurrentUser();
    if (!user) throw new Error('No user logged in');
    
    const updatedUser = { ...user, ...updates, isProfileComplete: true };
    localStorage.setItem(USER_KEY, JSON.stringify(updatedUser));
    return updatedUser;
  },

  logout: () => {
    localStorage.removeItem(USER_KEY);
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  }
};
