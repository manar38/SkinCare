import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../viewmodels/AuthContext";
import { X, Mail, Lock, User, AlertCircle, CheckCircle, Eye, EyeOff } from "lucide-react";

const AuthModal = ({ isOpen, onClose }) => {
  const { loginWithEmail, registerWithEmail, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  const errorTimerRef = useRef(null);
  const successTimerRef = useRef(null);

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
      if (successTimerRef.current) clearTimeout(successTimerRef.current);
    };
  }, []);

  const clearTimers = () => {
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    if (successTimerRef.current) clearTimeout(successTimerRef.current);
  };

  const handleClose = () => {
    clearTimers();
    setError(null);
    setSuccessMsg("");
    onClose();
  };

  const handleEmailChange = (val) => {
    setEmail(val);
    if (error) {
      clearTimers();
      setError(null);
    }
  };

  const handlePasswordChange = (val) => {
    setPassword(val);
    if (error) {
      clearTimers();
      setError(null);
    }
  };

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearTimers();
    setError(null);
    setLoading(true);

    try {
      if (isRegister) {
        await registerWithEmail(email, password, name);
        setSuccessMsg("Account created successfully!");
        successTimerRef.current = setTimeout(() => {
          handleClose();
        }, 1000);
      } else {
        const res = await loginWithEmail(email, password);
        const isStaffAccount = res?.role === "admin" || res?.role === "sub_admin";
        setSuccessMsg(
          isStaffAccount ? "Welcome! Redirecting to dashboard..." : "Logged in successfully!"
        );
        successTimerRef.current = setTimeout(() => {
          handleClose();
          if (isStaffAccount) {
            navigate("/admin");
          }
        }, 800);
      }
    } catch (err) {
      console.error("Auth Error:", err);
      if (!isRegister) {
        // Friendly login error: show message indicating either email or password is wrong
        const isCredentialError =
          !err.code ||
          err.code === "auth/invalid-credential" ||
          err.code === "auth/invalid-email" ||
          err.code === "auth/user-not-found" ||
          err.code === "auth/wrong-password" ||
          err.code === "auth/missing-password";

        const errorMessage = isCredentialError
          ? "Invalid email or password. Either your email or password might be incorrect."
          : err.code === "auth/too-many-requests"
          ? "Too many failed attempts. Please try again later."
          : "Invalid email or password. Please verify your credentials.";

        setError(errorMessage);

        // Auto-dismiss the error alert popup after 3 seconds
        clearTimers();
        errorTimerRef.current = setTimeout(() => {
          setError(null);
        }, 3000);
      } else {
        // Registration errors
        setError(
          err.code === "auth/email-already-in-use"
            ? "This email is already in use."
            : err.code === "auth/weak-password"
            ? "Password should be at least 6 characters."
            : err.code === "auth/invalid-email"
            ? "Please enter a valid email address."
            : err.message
        );
        clearTimers();
        errorTimerRef.current = setTimeout(() => {
          setError(null);
        }, 3500);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    clearTimers();
    setError(null);
    setLoading(true);
    try {
      await loginWithGoogle();
      setSuccessMsg("Logged in with Google!");
      successTimerRef.current = setTimeout(() => {
        handleClose();
      }, 1000);
    } catch (err) {
      console.error("Google Auth Error:", err);
      if (err.code !== "auth/popup-closed-by-user") {
        setError(err.message || "Failed to sign in with Google.");
        clearTimers();
        errorTimerRef.current = setTimeout(() => {
          setError(null);
        }, 3000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(40, 7, 12, 0.6)",
        backdropFilter: "blur(4px)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
      onClick={handleClose}
    >
      <div
        className="card animate-fade-in"
        style={{
          width: "100%",
          maxWidth: "440px",
          backgroundColor: "var(--beige-50)",
          borderRadius: "var(--radius-lg)",
          padding: "2rem",
          boxShadow: "var(--shadow-lg)",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          style={{
            position: "absolute",
            top: "1.25rem",
            right: "1.25rem",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "var(--text-muted)",
          }}
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
          <span style={{ fontSize: "0.8rem", color: "var(--burgundy-700)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px" }}>
            Mile Cosmo
          </span>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginTop: "0.25rem", color: "var(--text-dark)" }}>
            {isRegister ? "Create an Account" : "Welcome Back"}
          </h2>
          <p style={{ fontSize: "0.875rem", color: "var(--text-body)", marginTop: "0.25rem" }}>
            {isRegister
              ? "Join Mile Cosmo for special offers & easy tracking"
              : "Sign in to manage orders, wishlist & account"}
          </p>
        </div>

        {/* Feedback Alerts */}
        {error && (
          <div
            className="animate-fade-in"
            style={{
              backgroundColor: "var(--burgundy-50)",
              border: "1px solid var(--burgundy-200)",
              color: "var(--burgundy-900)",
              padding: "0.85rem 1rem",
              borderRadius: "10px",
              fontSize: "0.875rem",
              marginBottom: "1rem",
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "0.75rem",
              boxShadow: "var(--shadow-sm)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", flex: 1 }}>
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: "2px", color: "var(--burgundy-700)" }} />
              <div>
                <span style={{ fontWeight: "600", display: "block", color: "var(--burgundy-900)", fontSize: "0.875rem" }}>
                  {isRegister ? "Registration Notice" : "Invalid email or password"}
                </span>
                <span style={{ fontSize: "0.825rem", color: "var(--burgundy-800)", lineHeight: "1.4", display: "block", marginTop: "2px" }}>
                  {error}
                </span>
                {!isRegister && (
                  <span style={{ fontSize: "0.775rem", color: "var(--burgundy-700)", marginTop: "4px", display: "block", fontWeight: "500" }}>
                    قد يكون البريد الإلكتروني أو كلمة المرور غير صحيحة
                  </span>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                clearTimers();
                setError(null);
              }}
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: "var(--burgundy-900)",
                padding: "2px",
                display: "flex",
                alignItems: "center",
                opacity: 0.7,
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.7")}
              aria-label="Dismiss error"
            >
              <X size={15} />
            </button>
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                height: "3px",
                backgroundColor: "var(--burgundy-600)",
                animation: "errorProgress 3s linear forwards",
              }}
            />
          </div>
        )}

        {successMsg && (
          <div
            style={{
              backgroundColor: "var(--beige-200)",
              border: "1px solid var(--beige-400)",
              color: "var(--burgundy-900)",
              padding: "0.75rem 1rem",
              borderRadius: "8px",
              fontSize: "0.875rem",
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <CheckCircle size={18} color="var(--burgundy-800)" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Google Sign-in Button */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="btn btn-outline"
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.75rem",
            padding: "0.75rem",
            borderRadius: "8px",
            marginBottom: "1.25rem",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 15.65 5 12c0-3.65 3.36-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
          </svg>
          <span>Continue with Google</span>
        </button>

        <div style={{ display: "flex", alignItems: "center", margin: "1rem 0", color: "var(--text-muted)", fontSize: "0.8rem" }}>
          <div style={{ flex: 1, height: "1px", backgroundColor: "var(--border)" }} />
          <span style={{ padding: "0 0.75rem" }}>or with email</span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "var(--border)" }} />
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {isRegister && (
            <div className="input-group">
              <label style={{ fontSize: "0.85rem", fontWeight: "500" }}>Your Name</label>
              <div style={{ position: "relative" }}>
                <User size={16} style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: "2.5rem" }}
                />
              </div>
            </div>
          )}

          <div className="input-group">
            <label style={{ fontSize: "0.85rem", fontWeight: "500" }}>Email Address</label>
            <div style={{ position: "relative" }}>
              <Mail size={16} style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => handleEmailChange(e.target.value)}
                className="input-field"
                style={{ paddingLeft: "2.5rem" }}
              />
            </div>
          </div>

          <div className="input-group">
            <label style={{ fontSize: "0.85rem", fontWeight: "500" }}>Password</label>
            <div style={{ position: "relative" }}>
              <Lock size={16} style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                placeholder="••••••••"
                value={password}
                onChange={(e) => handlePasswordChange(e.target.value)}
                className="input-field"
                style={{ paddingLeft: "2.5rem", paddingRight: "2.75rem" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "0.75rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: showPassword ? "var(--primary-dark)" : "var(--text-muted)",
                  padding: "0.25rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  lineHeight: 1,
                  transition: "color 0.2s",
                }}
                aria-label={showPassword ? "Hide password" : "Show password"}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{
              width: "100%",
              padding: "0.85rem",
              marginTop: "0.5rem",
              borderRadius: "8px",
              fontWeight: "600",
            }}
          >
            {loading ? "Processing..." : isRegister ? "Create Account" : "Sign In"}
          </button>
        </form>

        {/* Toggle Register / Login */}
        <div style={{ textAlign: "center", marginTop: "1.25rem", fontSize: "0.875rem", color: "var(--text-body)" }}>
          {isRegister ? (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  clearTimers();
                  setIsRegister(false);
                  setError(null);
                }}
                style={{ color: "var(--primary-dark)", fontWeight: "600", background: "none", border: "none", cursor: "pointer" }}
              >
                Sign In
              </button>
            </>
          ) : (
            <>
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  clearTimers();
                  setIsRegister(true);
                  setError(null);
                }}
                style={{ color: "var(--primary-dark)", fontWeight: "600", background: "none", border: "none", cursor: "pointer" }}
              >
                Create one
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;

