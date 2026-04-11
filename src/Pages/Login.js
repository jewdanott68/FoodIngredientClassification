import React, { useState } from "react";
import axios from "axios";
import '../Style/Auth.css';
import { GoogleLogin } from "@react-oauth/google";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // 1. นำเข้าไอคอน

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // 2. เพิ่ม State สำหรับเปิด-ปิดตา
  const [showPassword, setShowPassword] = useState(false);

  const API_URL = "http://localhost:8000";

  const goToCompleteProfile = () => {
    window.location.href = "/complete-profile";
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/auth/login`, {
        email,
        password
      });

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("user_id", res.data.user_id);

      if (!res.data.has_profile) {
        goToCompleteProfile();
        return;
      }
      window.location.href = "/";
    } catch (error) {
      alert("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    }
  };

  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const token = credentialResponse.credential;
      const res = await axios.post(`${API_URL}/auth/google-login`, {
        token: token
      });

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("user_id", res.data.user_id);

      if (!res.data.has_profile) {
        goToCompleteProfile();
        return;
      }
      window.location.href = "/";
    } catch (err) {
      alert("เข้าสู่ระบบด้วย Google ไม่สำเร็จ");
      console.log(err);
    }
  };

  return (
    <div className="auth-container">
      <h2>เข้าสู่ระบบ</h2>

      <form className="auth-form" onSubmit={handleLogin}>
        <label>Email</label>
        <input
          type="email"
          placeholder="กรอกอีเมล"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>รหัสผ่าน</label>
        {/* 3. หุ้มด้วย password-wrapper และใส่ไอคอนตาเหมือนหน้า Register */}
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"} // สลับ type ตาม state
            placeholder="กรอกรหัสผ่าน"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button className="btn-register-full">เข้าสู่ระบบ</button>
      </form>

      <div style={{ marginTop: "20px", display: "flex", justifyContent: "center" }}>
        <GoogleLogin
          onSuccess={handleGoogleLogin}
          onError={() => alert("Google Login Error")}
        />
      </div>

      <p className="auth-switch">
        ยังไม่มีบัญชี? <a href="/register">ลงทะเบียน</a>
      </p>
    </div>
  );
}

export default Login;