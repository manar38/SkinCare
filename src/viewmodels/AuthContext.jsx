import React, { createContext, useContext, useState, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../config/firebase";

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem("mockUser");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
        localStorage.removeItem("mockUser");
      } else {
        const saved = localStorage.getItem("mockUser");
        if (saved) {
          try {
            setCurrentUser(JSON.parse(saved));
          } catch {
            setCurrentUser(null);
          }
        } else {
          setCurrentUser(null);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Sign in with Email and Password
  const loginWithEmail = async (email, password) => {
    setAuthError(null);
    const cleanEmail = email.trim().toLowerCase();

    // Check built-in admin credentials support
    if (
      (cleanEmail === "admin@milecosmetics.com" || cleanEmail === "admin@milecosmo.com") &&
      password === "admin123"
    ) {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
      } catch {
        // If account doesn't exist in Firebase yet, try creating it so it exists in Firebase Auth
        try {
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          await updateProfile(userCredential.user, { displayName: "Admin" });
          return userCredential.user;
        } catch {
          // Fallback to active admin session
          const adminUser = {
            uid: "admin-master-uid",
            email: cleanEmail,
            displayName: "Store Admin",
            emailVerified: true,
          };
          localStorage.setItem("adminAuth", "true");
          sessionStorage.setItem("adminLoggedIn", "true");
          localStorage.setItem("mockUser", JSON.stringify(adminUser));
          setCurrentUser(adminUser);
          return adminUser;
        }
      }
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  // Sign up with Email, Password & Display Name
  const registerWithEmail = async (email, password, displayName) => {
    setAuthError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      if (displayName) {
        await updateProfile(userCredential.user, { displayName });
      }
      return userCredential.user;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  // Sign in with Google
  const loginWithGoogle = async () => {
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  // Logout
  const logout = async () => {
    setAuthError(null);
    localStorage.removeItem("adminAuth");
    localStorage.removeItem("mockUser");
    sessionStorage.removeItem("adminLoggedIn");
    setCurrentUser(null);
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Signout error:", err);
      setAuthError(err.message);
    }
  };

  const isAdmin = currentUser?.email === "admin@milecosmo.com" || 
                  currentUser?.email === "admin@milecosmetics.com" ||
                  currentUser?.email === "manaratia75@gmail.com" ||
                  localStorage.getItem("adminAuth") === "true";

  const value = {
    currentUser,
    loading,
    authError,
    loginWithEmail,
    registerWithEmail,
    loginWithGoogle,
    logout,
    isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

