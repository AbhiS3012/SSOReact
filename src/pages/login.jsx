import { useState } from "react";
import { login } from "../services/apiService";
import ReCaptcha from "../components/ReCaptcha";

export default function Login() {
  const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
  const [captchaToken, setCaptchaToken] = useState("");
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!captchaToken) {
      alert("Please complete the CAPTCHA");
      return;
    }

    try {
      const data = await login(formData, captchaToken);
      console.log("Login response:", data);
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  return (
    <div className="container mt-5">
      <div
        className="form-container mx-auto p-4 bg-white rounded shadow"
        style={{ maxWidth: "400px" }}
      >
        <form onSubmit={handleLoginSubmit}>
          <h2 className="text-center mb-3">Login</h2>

          <div className="mb-3">
            <label htmlFor="login-username" className="d-flex form-label">
              Username
            </label>
            <input
              type="text"
              name="username"
              className="form-control"
              id="login-username"
              placeholder="Enter Username"
              value={formData.username || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="login-password" className="d-flex form-label">
              Password
            </label>
            <input
              type="password"
              name="password"
              className="form-control"
              id="login-password"
              placeholder="Enter Password"
              value={formData.password || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className="d-flex justify-content-center mb-3">
            <ReCaptcha
              siteKey={RECAPTCHA_SITE_KEY}
              onChange={setCaptchaToken}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
