import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../Style/History.css";

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true); // ⭐ เพิ่ม

  // popup
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const API_URL = "http://127.0.0.1:8000";
  const userId = localStorage.getItem("user_id");
  const navigate = useNavigate();

  // 📌 โหลดประวัติ
  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    axios
      .get(`${API_URL}/analysis/history/${userId}`)
      .then((res) => {
        // ⭐ แก้จุดสำคัญตรงนี้
        const data = Array.isArray(res.data)
          ? res.data
          : res.data.history || [];

        const sorted = [...data].sort((a, b) => a.id - b.id);
        setHistory(sorted);
      })
      .catch((err) => {
        console.error("History API Error:", err);
        setHistory([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [userId]);

  // 🗑️ ลบ
  const handleDelete = async () => {
    try {
      await axios.delete(`${API_URL}/analysis/history/${deleteId}`);
      setHistory((prev) => prev.filter((item) => item.id !== deleteId));
    } catch (error) {
      alert("เกิดข้อผิดพลาดในการลบข้อมูล");
    } finally {
      setShowConfirm(false);
      setDeleteId(null);
    }
  };

  // ⭐ loading state
  if (loading) {
    return <p className="history-loading">⏳ กำลังโหลดประวัติการใช้งาน...</p>;
  }

  return (
    <div className="history-container">
      <h2 className="history-title">ประวัติการใช้งาน</h2>

      <div className="history-list">
        {[...history].reverse().map((item, index) => {
          const analysisNumber = history.length - index;

          return (
            <div className="history-card-h" key={item.id}>
              <div className="history-img-box">
                <img
                  src={item.image_url}
                  alt="analyzed food"
                  className="history-img"
                />
              </div>

              <div className="history-info">
                <h3 className="history-item-title">
                  การวิเคราะห์ครั้งที่ {analysisNumber}
                </h3>

                <p className="history-date">
                  <img
                    src="/imageCard/calendar.png"
                    alt="calendar icon"
                    className="calendar-icon-img"
                  />
                  <strong> วันที่:</strong> {item.date}
                </p>

                <div className="history-btn-group">
                  <button
                    className="detail-btn"
                    onClick={() => navigate(`/analysis/${item.id}`)}
                  >
                    รายละเอียดเพิ่มเติม
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => {
                      setDeleteId(item.id);
                      setShowConfirm(true);
                    }}
                  >
                    ลบ
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {history.length === 0 && (
          <p className="no-history">ยังไม่มีประวัติการใช้งาน</p>
        )}
      </div>

      {/* Popup ยืนยันการลบ */}
      {showConfirm && (
        <div className="confirm-overlay">
          <div className="confirm-modal">
            <h3>ยืนยันการลบ</h3>
            <p>ต้องการลบประวัตินี้ใช่หรือไม่?</p>

            <div className="confirm-btn-group">
              <button
                className="confirm-cancel"
                onClick={() => setShowConfirm(false)}
              >
                ยกเลิก
              </button>

              <button
                className="confirm-delete"
                onClick={handleDelete}
              >
                ลบ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default History;
