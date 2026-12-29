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
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null); // 'admin' | 'sub_admin' | 'customer' | null
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);
        try {
          const tokenResult = await user.getIdTokenResult();
          const r = tokenResult.claims.role;
          setUserRole(r === "admin" || r === "sub_admin" ? r : "customer");
        } catch {
          setUserRole("customer");
        }
      } else {
        setCurrentUser(null);
        setUserRole(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Sign in with Email and Password
  const loginWithEmail = async (email, password) => {
    setAuthError(null);
    const cleanEmail = email.trim().toLowerCase();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, cleanEmail, password);
      const tokenResult = await userCredential.user.getIdTokenResult(true);
      const r = tokenResult.claims.role;
      const resolvedRole = r === "admin" || r === "sub_admin" ? r : "customer";
      setUserRole(resolvedRole);
      return { user: userCredential.user, role: resolvedRole };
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

  const isAdmin = userRole === "admin";
  const isStaff = userRole === "admin" || userRole === "sub_admin";

  const value = {
    currentUser,
    userRole,
    loading,
    authError,
    loginWithEmail,
    registerWithEmail,
    loginWithGoogle,
    logout,
    isAdmin,
    isStaff,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

