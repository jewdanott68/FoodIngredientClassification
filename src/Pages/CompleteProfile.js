import React, { useState } from "react";
import axios from "axios";
import "../Style/Auth.css";

function CompleteProfile() {
  const [gender, setGender] = useState("");
  const [birthday, setBirthday] = useState("");

  const API_URL = "http://localhost:8000";

  /* =========================
     🔒 จำกัดอายุขั้นต่ำ 13 ปี
  ========================= */
  const today = new Date();

  // วันล่าสุดที่เลือกได้ = วันนี้ - 13 ปี
  const maxDate = new Date(
    today.getFullYear() - 13,
    today.getMonth(),
    today.getDate()
  )
    .toISOString()
    .split("T")[0];

  // กำหนดวันเก่าสุด (เช่น อายุไม่เกิน 120 ปี)
  const minDate = new Date(
    today.getFullYear() - 120,
    today.getMonth(),
    today.getDate()
  )
    .toISOString()
    .split("T")[0];

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const user_id = localStorage.getItem("user_id");

    if (!token || !user_id) {
      alert("ไม่พบข้อมูลผู้ใช้ กรุณาเข้าสู่ระบบใหม่");
      window.location.href = "/login";
      return;
    }

    try {
      await axios.post(
        `${API_URL}/auth/complete-profile`,
        {
          user_id: Number(user_id),
          gender: gender,
          birthday: birthday
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("บันทึกข้อมูลเรียบร้อย!");
      window.location.href = "/";

    } catch (error) {
      console.error(error);
      alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
    }
  };

  return (
    <div className="auth-container">
      <h2>กรอกข้อมูลเพิ่มเติม</h2>

      <form className="auth-form" onSubmit={handleSubmit}>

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
          required
        />

        <button className="btn-register-full">บันทึกข้อมูล</button>
      </form>
    </div>
  );
}

export default CompleteProfile;
