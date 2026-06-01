import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

// Import auth context
import { useAuth } from "../auth/AuthContext";

const Login = () => {

  // =====================================================
  // FORM STATE
  // =====================================================

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  // =====================================================
  // NAVIGATION
  // =====================================================

  const navigate = useNavigate();

  // =====================================================
  // AUTH CONTEXT
  // =====================================================

  // login() comes from AuthContext.jsx
  // This function internally:
  // - calls Cognito signIn()
  // - fetches user attributes
  // - updates React auth state
  // - stores user email in context
  const { login } = useAuth();

  // =====================================================
  // HANDLE LOGIN
  // =====================================================

  const handleLogin = async (e) => {

    e.preventDefault();

    setLoading(true);

    setError("");

    try {

      console.log("Attempting login:", email);

      // Call centralized login function
      const result = await login(email, password);

      console.log("LOGIN RESULT:", result);

      // Successful login
      if (result.success) {

        toast.success("Logged in successfully!");

        // Redirect to homepage
        navigate("/");

      } else {

        setError(result.error || "Login failed");

        toast.error(result.error || "Login failed");
      }

    } catch (err) {

      console.error("LOGIN ERROR:", err);

      setError(err.message || "Failed to log in.");

      toast.error(err.message || "Login failed.");

    } finally {

      setLoading(false);
    }
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="login-container">

      <form onSubmit={handleLogin}>

        <h2>Login</h2>

        {/* Error Message */}
        {error && (
          <p style={{ color: "red" }}>
            {error}
          </p>
        )}

        {/* Email */}
        <input
          type="email"
          placeholder="Email"

          value={email}

          onChange={(e) =>
            setEmail(e.target.value)
          }

          required
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"

          value={password}

          onChange={(e) =>
            setPassword(e.target.value)
          }

          required
        />

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </button>

        {/* Forgot Password */}
        <p>
          Forgot your password?
          {" "}
          <a href="/forgot-password">
            Reset it
          </a>
        </p>

        {/* Signup */}
        <p>
          Don't have an account?
          {" "}
          <a href="/signup">
            Sign up
          </a>
        </p>

      </form>
    </div>
  );
};

export default Login;