// authentication context that manages user state and auth operations
import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

const AuthContext = createContext();

// custom hook to access authentication context
export const useAuth = () => {
  return useContext(AuthContext);
};

// provides authentication context to the entire app
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // listens for authentication state changes and updates user data
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // fetch additional user data from firestore
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const userData = userDoc.exists() ? userDoc.data() : {};
        setCurrentUser({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || userData.displayName || user.email.split('@')[0],
          ...userData
        });
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // handles user login with email and password
  const login = async (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // creates new user account and saves profile to firestore
  const register = async (email, password) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;
    
    // set display name from email prefix
    await updateProfile(user, {
      displayName: email.split('@')[0]
    });

    // save user profile to firestore database
    await setDoc(doc(db, 'users', user.uid), {
      email: user.email,
      displayName: user.displayName,
      createdAt: new Date().toISOString()
    });

    return result;
  };

  // handles google oauth login
  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    
    // create user profile if first time login
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    if (!userDoc.exists()) {
      await setDoc(doc(db, 'users', user.uid), {
        email: user.email,
        displayName: user.displayName,
        createdAt: new Date().toISOString()
      });
    }
    
    return result;
  };

  // signs out current user
  const logout = () => {
    return signOut(auth);
  };

  // context value with all auth methods and current user
  const value = {
    currentUser,
    login,
    register,
    loginWithGoogle,
    logout
  };

  // only render children when auth state is determined
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};