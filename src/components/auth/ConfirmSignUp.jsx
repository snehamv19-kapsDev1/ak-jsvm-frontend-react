import React, { useState } from "react";
// import { Auth } from "aws-amplify";
import { Amplify } from 'aws-amplify';

import { toast } from "react-toastify";

const ConfirmSignUp = () => {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleConfirmSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await Auth.confirmSignUp(email, code);
      toast.success("Email confirmed successfully! You can now log in.");
    } catch (err) {
      setError(err.message || "Failed to confirm email.");
      toast.error(err.message || "Confirmation failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="confirm-signup-container">
      <form onSubmit={handleConfirmSignUp}>
        <h2>Confirm Sign Up</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Confirmation Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Confirming..." : "Confirm"}
        </button>
      </form>
    </div>
  );
};

export default ConfirmSignUp;