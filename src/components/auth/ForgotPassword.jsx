import React, { useState } from "react";
// import { Auth } from "aws-amplify";
import { Amplify } from 'aws-amplify';

import { toast } from "react-toastify";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await Auth.forgotPassword(email);
      toast.success("Password reset code sent to your email.");
    } catch (err) {
      setError(err.message || "Failed to send reset code.");
      toast.error(err.message || "Error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-container">
      <form onSubmit={handleForgotPassword}>
        <h2>Forgot Password</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Reset Code"}
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;