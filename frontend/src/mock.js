// Mock authentication functions

export const mockSignUp = async (email, password) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Basic validation
  if (!email || !password) {
    throw new Error('Email and password are required');
  }
  
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }
  
  // Mock successful sign up
  const user = {
    id: Math.random().toString(36).substr(2, 9),
    email: email,
    createdAt: new Date().toISOString()
  };
  
  // Store in localStorage (mock database)
  const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
  
  // Check if user already exists
  if (users.some(u => u.email === email)) {
    throw new Error('User with this email already exists');
  }
  
  users.push(user);
  localStorage.setItem('mockUsers', JSON.stringify(users));
  localStorage.setItem('currentUser', JSON.stringify(user));
  
  return {
    success: true,
    user: user
  };
};

export const mockGoogleSignUp = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const user = {
    id: Math.random().toString(36).substr(2, 9),
    email: 'user@gmail.com',
    provider: 'google',
    createdAt: new Date().toISOString()
  };
  
  localStorage.setItem('currentUser', JSON.stringify(user));
  
  return {
    success: true,
    user: user
  };
};

export const mockFacebookSignUp = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const user = {
    id: Math.random().toString(36).substr(2, 9),
    email: 'user@facebook.com',
    provider: 'facebook',
    createdAt: new Date().toISOString()
  };
  
  localStorage.setItem('currentUser', JSON.stringify(user));
  
  return {
    success: true,
    user: user
  };
};

export const mockLogin = async (email, password) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Basic validation
  if (!email || !password) {
    throw new Error('Email and password are required');
  }
  
  // Check if user exists
  const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
  const user = users.find(u => u.email === email);
  
  if (!user) {
    throw new Error('User not found. Please sign up first.');
  }
  
  // Mock successful login (in real app, would verify password)
  localStorage.setItem('currentUser', JSON.stringify(user));
  
  return {
    success: true,
    user: user
  };
};

export const mockLogout = () => {
  localStorage.removeItem('currentUser');
  return { success: true };
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};