import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import apiClient from "../utils/api";

const gambarlogin = new URL("../asset/gambarlogin.png", import.meta.url).href;

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await apiClient.post("/login", {
        email,
        password,
      });

      navigate("/home");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* === Bagian kiri === */}
      <div className="login-left">
        <div className="welcome-section">
          <img
            src={new URL("../asset/logo.png", import.meta.url).href}
            alt="logo aplikasi"
            className="login-logo"
          />
          <div className="welcome-text-inline">
            <span className="welcome">Welcome</span>
            <span className="back">Back!</span>
          </div>
        </div>

        <img src={gambarlogin} alt="gambarlogin" className="gambarlogin" />
      </div>

      {/* === Bagian kanan === */}
      <div className="login-right">
        <div className="login-box">
          <h2>Hello! Welcome back.</h2>
          <p>Login with the data you entered during Registration.</p>

          {error && <p className="error-message">{error}</p>}

          <form onSubmit={handleLogin}>
            <label>
              Email Address<span className="required">*</span>
            </label>
            <input
              type="email"
              placeholder="fatima001@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>
              Password<span className="required">*</span>
            </label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder=""
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div className="forgot-password">
              <Link to="/lupaPassword">Forgot Password?</Link>
            </div>

            <button type="submit" className="login-button" disabled={loading}>
              {loading ? "Logging in..." : "Login Now"}
            </button>
          </form>

          <p className="register-text">
            Don’t have an Account? <Link to="/register">register</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
