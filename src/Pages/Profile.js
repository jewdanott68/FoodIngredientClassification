import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Style/Profile.css";
import "../Style/History.css";

const API_URL = "http://127.0.0.1:8000";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  // ⭐ popup state
  const [showSuccess, setShowSuccess] = useState(false);

  const token = localStorage.getItem("token");

  // =====================
  // LOAD PROFILE
  // =====================
  const fetchProfile = () => {
    axios
      .get(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setUser(res.data);
        setFormData(res.data);
        setLoading(false);
      })
      .catch(() => {
        alert("กรุณาเข้าสู่ระบบใหม่อีกครั้งค่ะ");
        localStorage.clear();
        window.location.href = "/login";
      });
  };

  useEffect(() => {
    if (!token) {
      window.location.href = "/login";
      return;
    }
    fetchProfile();
  }, [token]);

  // =====================
  // FORM CHANGE
  // =====================
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // =====================
  // SAVE PROFILE
  // =====================
  const handleSave = () => {
    axios
      .put(`${API_URL}/auth/profile`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        fetchProfile();
        setShowSuccess(true);

        // ⏱️ แสดง popup แล้วกลับโหมดปกติ
        setTimeout(() => {
          setShowSuccess(false);
          setIsEditing(false);
        }, 1500);
      })
      .catch(() => {
        alert("บันทึกข้อมูลไม่สำเร็จค่ะ");
      });
  };

  // =====================
  // UPLOAD IMAGE
  // =====================
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const uploadData = new FormData();
    uploadData.append("file", file);

    try {
      await axios.post(`${API_URL}/auth/profile-image`, uploadData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      fetchProfile();
    } catch (err) {
      alert("อัปโหลดรูปไม่สำเร็จค่ะ");
    }
  };

  const renderGender = (gender) => {
    if (gender === "male") return "ชาย";
    if (gender === "female") return "หญิง";
    if (gender === "other") return "อื่น ๆ";
    return "-";
  };

  if (loading) {
    return (
      <div className="profile-container">
        <h2>กำลังโหลดข้อมูล...</h2>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <h2>โปรไฟล์ของฉัน</h2>

      <div className="profile-card">
        {/* LEFT */}
        <div className="profile-left">
          <div className="avatar-wrapper">
            <img
              src={
                user?.profile_image
                  ? `${API_URL}${user.profile_image}`
                  : "/default-avatar.png"
              }
              alt="profile"
              className="profile-avatar-img"
            />

            <label className="avatar-edit-icon">
              ✏️
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageChange}
              />
            </label>
          </div>
        </div>

        {/* RIGHT */}
        <div className="profile-right">
          {isEditing && (
            <div className="edit-hint">แก้ไขข้อมูลส่วนตัว</div>
          )}

          <div className="profile-item">
            <span>อีเมล</span>
            <p>{user.email}</p>
          </div>

          <div className="profile-item">
            <span>ชื่อ</span>
            {isEditing ? (
              <input
                className="edit-input"
                name="full_name"
                value={formData.full_name || ""}
                onChange={handleChange}
              />
            ) : (
              <p>{user.full_name || "-"}</p>
            )}
          </div>

          <div className="profile-item">
            <span>เพศ</span>
            <p>{renderGender(user.gender)}</p>
          </div>

          <div className="profile-item">
            <span>วันเกิด</span>
            {isEditing ? (
              <input
                className="edit-input"
                type="date"
                name="birthday"
                value={formData.birthday || ""}
                onChange={handleChange}
              />
            ) : (
              <p>{user.birthday || "-"}</p>
            )}
          </div>

          {isEditing ? (
            <button className="edit-profile-btn" onClick={handleSave}>
              บันทึก
            </button>
          ) : (
            <button
              className="edit-profile-btn"
              onClick={() => setIsEditing(true)}
            >
              แก้ไขโปรไฟล์
            </button>
          )}
        </div>
      </div>

      {/* ===== Popup สำเร็จ ===== */}
      {showSuccess && (
        <div className="confirm-overlay">
          <div className="confirm-modal">
            <h3>บันทึกเรียบร้อยแล้ว 🎉</h3>
            <p>ข้อมูลโปรไฟล์ถูกอัปเดตเรียบร้อย</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
