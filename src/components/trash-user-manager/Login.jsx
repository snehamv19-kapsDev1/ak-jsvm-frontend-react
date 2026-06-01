// // import React, { useState } from "react";
// // import { useAuth } from "../auth/AuthContext"; // AuthProvider hook
// // import { useNavigate, Link } from "react-router-dom";
// // import { toast } from "react-toastify";
// // import "./Login.css"; // Import CSS for styling

// // const Login = () => {
// //   const { login, user } = useAuth();
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const navigate = useNavigate();

// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     try {
// //       await login(email, password);
// //       toast.success("Logged in successfully!");
// //       navigate("/userDashboard");
// //     } catch (err) {
// //       console.log("err " , err?.response?.data?.message);
// //       toast.error(err?.response?.data?.message || "Login failed");

// //     } finally {
// //       setLoading(false);
// //     }
// //   };

//   // if (user) {
//   //   navigate("/userDashboard");
//   //   return null;
//   // }

//   /* START - CHANGES FOR COGNITO INTEGRATION  */
//   import React, { useState } from "react";
//   import { useNavigate } from "react-router-dom";
//   import { Auth } from "aws-amplify";
  
//   const Login = () => {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");
//     const navigate = useNavigate();
  
//     const handleLogin = async (e) => {
//       e.preventDefault();
//       setLoading(true);
//       setError("");
  
//       try {
//         // AWS Cognito Sign-In
//         const user = await Auth.signIn(email, password);
//         console.log("Login successful:", user);
  
//         // Navigate to user dashboard after successful login
//         navigate("/userDashboard");
//       } catch (err) {
//         console.error("Error logging in:", err);
//         setError(err.message || "Failed to log in. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };
  
//   /* END - CHANGES FOR COGNITO INTEGRATION  */

//   return (
//     <div className="login-container">
//       <form className="login-form" onSubmit={handleLogin}>
//         <h2>Welcome Back!</h2>
//         <p>Please login to continue</p>

//         <div className="input-group">
//           <label>Email</label>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//         </div>

//         <div className="input-group">
//           <label>Password</label>
//           <input
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>

//         <button type="submit" className="login-btn" disabled={loading}>
//           {loading ? "Logging in..." : "Login"}
//         </button>

//         <p className="signup-text">
//           Not registered?{" "}
//           <Link to="/register" className="link">
//             Register Now
//           </Link>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Login;
