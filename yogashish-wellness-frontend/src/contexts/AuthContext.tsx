// // import { createContext, useContext, useEffect, useState } from 'react';
// // import { User } from '../types/User';

// // type AuthContextType = {
// //   user: User | null;
// //   isAuthenticated: boolean;
// //   login: (email: string, password: string) => Promise<void>;
// //   signup: (name: string, email: string, password: string) => Promise<void>;
// //   logout: () => void;
// // };

// // const AuthContext = createContext<AuthContextType | null>(null);

// // export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
// //   const [user, setUser] = useState<User | null>(null);

// //   useEffect(() => {
// //     const storedUser = localStorage.getItem('user');
// //     if (storedUser) setUser(JSON.parse(storedUser));
// //   }, []);

// //   const login = async (email: string, password: string) => {
// //     const res = await fetch('http://localhost:5000/api/auth/login', {
// //       method: 'POST',
// //       headers: { 'Content-Type': 'application/json' },
// //       body: JSON.stringify({ email, password })
// //     });

// //     if (!res.ok) throw new Error('Login failed');

// //     const data = await res.json();
// //     localStorage.setItem('token', data.token);
// //     localStorage.setItem('user', JSON.stringify(data.user));
// //     setUser(data.user);
// //   };

// //   const signup = async (name: string, email: string, password: string) => {
// //     const res = await fetch('http://localhost:5000/api/auth/signup', {
// //       method: 'POST',
// //       headers: { 'Content-Type': 'application/json' },
// //       body: JSON.stringify({ name, email, password })
// //     });

// //     if (!res.ok) throw new Error('Signup failed');
// //   };

// //   const logout = () => {
// //     localStorage.removeItem('token');
// //     localStorage.removeItem('user');
// //     setUser(null);
// //   };

// //   return (
// //     <AuthContext.Provider
// //       value={{
// //         user,
// //         isAuthenticated: !!user,
// //         login,
// //         signup,
// //         logout
// //       }}
// //     >
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };

// // export const useAuth = () => {
// //   const context = useContext(AuthContext);
// //   if (!context) {
// //     throw new Error('useAuth must be used within AuthProvider');
// //   }
// //   return context;
// // };










// import { createContext, useContext, useEffect, useState } from 'react';

// export type User = {
//   id: string;
//   name: string;
//   email: string;
//   role: 'admin' | 'instructor' | 'student';
// };

// type AuthContextType = {
//   user: User | null;
//   isAuthenticated: boolean;
//   login: (email: string, password: string) => Promise<void>;
//   signup: (name: string, email: string, password: string) => Promise<void>;
//   logout: () => void;
// };

// const AuthContext = createContext<AuthContextType | null>(null);

// // Hardcoded static users for demo
// const staticUsers: User[] = [
//   { id: '1', name: 'Admin User', email: 'admin@namaste.com', role: 'admin' },
//   { id: '2', name: 'Instructor User', email: 'instructor@namaste.com', role: 'instructor' },
//   { id: '3', name: 'Student User', email: 'student@namaste.com', role: 'student' },
// ];

// export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);

//   useEffect(() => {
//     const storedUser = localStorage.getItem('user');
//     if (storedUser) setUser(JSON.parse(storedUser));
//   }, []);

//   const login = async (email: string, password: string) => {
//     // Simulate login delay
//     await new Promise((res) => setTimeout(res, 500));

//     // Find user in static data
//     const foundUser = staticUsers.find(u => u.email === email);
//     if (!foundUser) throw new Error('Invalid email or password');

//     // Store in localStorage to simulate session
//     localStorage.setItem('user', JSON.stringify(foundUser));
//     setUser(foundUser);
//   };

//   const signup = async (name: string, email: string, password: string) => {
//     await new Promise((res) => setTimeout(res, 500));

//     // Check if email exists
//     const exists = staticUsers.some(u => u.email === email);
//     if (exists) throw new Error('Email already exists');

//     const newUser: User = {
//       id: (staticUsers.length + 1).toString(),
//       name,
//       email,
//       role: 'student', // default role for signup
//     };

//     staticUsers.push(newUser);
//     localStorage.setItem('user', JSON.stringify(newUser));
//     setUser(newUser);
//   };

//   const logout = () => {
//     localStorage.removeItem('user');
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         isAuthenticated: !!user,
//         login,
//         signup,
//         logout,
//       }}
//     > 
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error('useAuth must be used within AuthProvider');
//   return context;
// };





import { createContext, useContext, useEffect, useState } from 'react';

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'pending_instructor' | 'instructor' | 'admin';
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (
    name: string,
    email: string,
    password: string,
    applyAsInstructor: boolean
  ) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = async (email: string, password: string) => {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) throw new Error('Login failed');

    const data = await res.json();
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const signup = async (
    name: string,
    email: string,
    password: string,
    applyAsInstructor: boolean
  ) => {
    const res = await fetch('http://localhost:5000/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, applyAsInstructor }),
    });

    if (!res.ok) throw new Error('Signup failed');
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, login, signup, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
