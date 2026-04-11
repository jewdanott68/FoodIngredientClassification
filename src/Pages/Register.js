import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // ต้อง npm install react-icons ก่อนนะคะ
import '../Style/Auth.css';

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [birthday, setBirthday] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // State สำหรับควบคุมการมองเห็นรหัสผ่าน
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const API_URL = "http://127.0.0.1:8000"; // ปรับเป็น IP เครื่องคุณหากทดสอบผ่านวงแลน

  const [minDate, setMinDate] = useState("");
  const [maxDate, setMaxDate] = useState("");

  useEffect(() => {
    const today = new Date();

    const maxYear = today.getFullYear() - 13;
    const minYear = today.getFullYear() - 100;

    const max = new Date(maxYear, 11, 31); // 31 ธ.ค.
    const min = new Date(minYear, 0, 1);   // 1 ม.ค.

    setMaxDate(max.toISOString().split("T")[0]);
    setMinDate(min.toISOString().split("T")[0]);
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();

    // เช็กรหัสผ่านตรงกันไหม
    if (password !== confirmPassword) {
      alert("รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน");
      return;
    }

    try {
      await axios.post(`${API_URL}/auth/register`, {
        full_name: fullName,
        email: email,
        password: password,
        confirm_password: confirmPassword,
        gender: gender,
        birthday: birthday,
      });

      alert("ลงทะเบียนสำเร็จ!");
      window.location.href = "/login";

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.detail || "เกิดข้อผิดพลาดในการลงทะเบียน");
    }
  };

  return (
    <div className="auth-container">
      <h2>ลงทะเบียน</h2>

      <form className="auth-form" onSubmit={handleRegister}>

        <label>ชื่อ</label>
        <input
          type="text"
          placeholder="ชื่อ"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="example@mail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>เพศ</label>
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          required
        >
          <option value="">เลือกเพศ</option>
          <option value="male">ชาย</option>
          <option value="female">หญิง</option>
          <option value="other">อื่น ๆ</option>
        </select>

        <label>วันเกิด</label>
        <input
          type="date"
          value={birthday}
          min={minDate}
          max={maxDate}
          onChange={(e) => setBirthday(e.target.value)}
          onBlur={(e) => {
            const value = e.target.value;

            // 1) ต้องมีค่า
            if (!value) return;

            // 2) ตรวจรูปแบบ YYYY-MM-DD (ตามมาตรฐาน date input)
            const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
            if (!match) {
              alert("กรุณากรอกวันเกิดในรูปแบบ YYYY-MM-DD");
              setBirthday("");
              return;
            }

            const [, year, month, day] = match.map(Number);

            // 3) ตรวจช่วงปี (13–100 ปี)
            const currentYear = new Date().getFullYear();
            if (year > currentYear - 13 || year < currentYear - 100) {
              alert("ปีเกิดไม่ถูกต้อง");
              setBirthday("");
              return;
            }

            // 4) ตรวจว่าเป็นวันที่จริง
            const date = new Date(value);
            if (
              isNaN(date.getTime()) ||
              date.getFullYear() !== year ||
              date.getMonth() + 1 !== month ||
              date.getDate() !== day
            ) {
              alert("วันที่ไม่ถูกต้อง");
              setBirthday("");
            }
          }}
          required
        />



        <label>รหัสผ่าน (8-16 ตัว, มีพิมพ์ใหญ่ พิมพ์เล็ก และตัวเลข)</label>
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="ตั้งรหัสผ่านของคุณ"
            value={password}
            minLength="8"
            maxLength="16"
            pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$" // เงื่อนไขพิมพ์เล็ก พิมพ์ใหญ่ และตัวเลข
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <label>ยืนยันรหัสผ่าน</label>
        <div className="password-wrapper">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="กรอกรหัสผ่านอีกครั้ง"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <span className="eye-icon" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button className="btn-register-full">ลงทะเบียน</button>
      </form>

      <p className="auth-switch">
        มีบัญชีอยู่แล้ว? <a href="/login">เข้าสู่ระบบ</a>
      </p>
    </div>
  );
}

export default Register;