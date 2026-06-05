import { auth } from '../firebase/config';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  updateEmail,
  updateProfile
} from 'firebase/auth';

// Admin Emails
const ADMIN_EMAILS = ['v.karthick406@gmail.com', 'v.karthick406@gamil.com', 'binishasharan13@gmail.com'];

export const registerUser = async (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const loginUser = async (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const logoutUser = async () => {
  return signOut(auth);
};

export const resetPassword = async (email) => {
  return sendPasswordResetEmail(auth, email);
};

export const loginWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
};

export const updateUserEmail = async (email) => {
  if (auth.currentUser) {
    return updateEmail(auth.currentUser, email);
  }
  throw new Error("No user logged in");
};

export const updateUserDisplayName = async (name) => {
  if (auth.currentUser) {
    return updateProfile(auth.currentUser, { displayName: name });
  }
  throw new Error("No user logged in");
};

export const isAdmin = (email) => {
  return email && ADMIN_EMAILS.includes(email.toLowerCase());
};
