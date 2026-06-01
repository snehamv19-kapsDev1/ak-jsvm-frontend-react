import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { confirmSignUp, resendSignUpCode } from "aws-amplify/auth";

import { toast } from "react-toastify";

const VerifyOtp = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Email passed from signup page
  const email = location.state?.email || "";

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const result = await confirmSignUp({
        username: email,
        confirmationCode: code,
      });

      console.log("Verification success:", result);

      toast.success("Email verified successfully!");

      navigate("/login");
    } catch (err) {
      console.error(err);

      toast.error(err.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      await resendSignUpCode({
        username: email,
      });

      toast.success("OTP resent successfully!");
    } catch (err) {
      console.error(err);

      toast.error(err.message || "Failed to resend OTP");
    }
  };

  return (
    <div className="verify-container">
      <form onSubmit={handleVerify}>
        <h2>Email Verification</h2>

        <p>
          Enter the OTP sent to:
          <br />
          <strong>{email}</strong>
        </p>

        <input
          type="text"
          placeholder="Enter OTP"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        <button
          type="button"
          onClick={handleResendOtp}
          style={{ marginTop: "10px" }}
        >
          Resend OTP
        </button>
      </form>
    </div>
  );
};

export default VerifyOtp;