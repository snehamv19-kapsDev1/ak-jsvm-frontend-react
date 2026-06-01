import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

// Amplify Auth v6 APIs
import {
  signIn,
  signOut,
  signUp,
  confirmSignUp,
  getCurrentUser,
  fetchUserAttributes,
} from "aws-amplify/auth";

// =====================================================
// AUTH CONTEXT CREATION
// =====================================================
const AuthContext = createContext();

// =====================================================
// AUTH PROVIDER COMPONENT
// Wrap your entire app with this provider
// =====================================================
export const AuthProvider = ({ children }) => {

  // Stores logged-in user (email + username)
  const [user, setUser] = useState(null);

  // Global loading state (used during session restore)
  const [loading, setLoading] = useState(true);

  // =====================================================
  // ON APP LOAD → CHECK IF USER IS ALREADY LOGGED IN
  // =====================================================
  useEffect(() => {
    checkUserSession();
  }, []);

  // Restore session from Cognito (refresh page support)
  async function checkUserSession() {

    try {

      const currentUser = await getCurrentUser();

      const attributes = await fetchUserAttributes();

      setUser({
        username: currentUser.username,
        email: attributes.email,
      });

    } catch (err) {

      // No active session found
      setUser(null);

      console.log("No authenticated user");

    } finally {

      setLoading(false);
    }
  }

  // =====================================================
  // LOGIN FUNCTION
  // =====================================================
  async function login(email, password) {

    try {

      const result = await signIn({
        username: email,
        password,
      });

      // If login is successful
      if (result.isSignedIn) {

        const currentUser = await getCurrentUser();

        const attributes = await fetchUserAttributes();

        setUser({
          username: currentUser.username,
          email: attributes.email,
        });

        return { success: true };
      }

      // Login not completed (MFA, OTP, etc.)
      return {
        success: false,
        nextStep: result.nextStep,
      };

    } catch (err) {

      console.error("Login error:", err);

      return {
        success: false,
        error: err.message,
      };
    }
  }

  // =====================================================
  // SIGNUP FUNCTION
  // =====================================================
  async function register(email, password) {

    try {

      const result = await signUp({
        username: email,
        password,

        options: {
          userAttributes: {
            email,
          },
        },
      });

      return {
        success: true,
        nextStep: result.nextStep,
      };

    } catch (err) {

      console.error("Signup error:", err);

      return {
        success: false,
        error: err.message,
      };
    }
  }

  // =====================================================
  // OTP / EMAIL VERIFICATION
  // =====================================================
  async function verifyOtp(email, code) {

    try {

      await confirmSignUp({
        username: email,
        confirmationCode: code,
      });

      return { success: true };

    } catch (err) {

      console.error("OTP verify error:", err);

      return {
        success: false,
        error: err.message,
      };
    }
  }

  // =====================================================
  // LOGOUT FUNCTION
  // =====================================================
  async function logout() {

    try {

      await signOut();

      setUser(null);

      console.log("Logged out successfully");

    } catch (err) {

      console.error("Logout error:", err);
    }
  }

  // =====================================================
  // CONTEXT VALUE (AVAILABLE TO ALL COMPONENTS)
  // =====================================================
  const value = {
    user,
    loading,

    login,
    logout,

    register,
    verifyOtp,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// =====================================================
// CUSTOM HOOK FOR EASY ACCESS
// useAuth() instead of useContext(AuthContext)
// =====================================================
export const useAuth = () => {
  return useContext(AuthContext);
};