import React, { useState, useRef } from "react";
import "../Style/Analyze.css";
import { translate } from "./translate";

const Analyze = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [facingMode, setFacingMode] = useState("environment");
  const [analysisResult, setAnalysisResult] = useState(null);
  const [videoDevicesCount, setVideoDevicesCount] = useState(0);
  const [expandedIndexes, setExpandedIndexes] = useState([]);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  /* 🔵 เพิ่ม state สำหรับประเภทอาหาร */
  const [foodType, setFoodType] = useState("");

  // 🔥 Loading state
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const userId = localStorage.getItem("user_id");
  const API_URL = "http://127.0.0.1:8000";

  const nutrientLabelMap = {
    protein: "โปรตีน",
    fat: "ไขมัน",
    carbohydrate: "คาร์โบไฮเดรต",
    fiber: "ใยอาหาร",
    sugar: "น้ำตาล",

    vitamin_a: "วิตามินเอ",
    vitamin_c: "วิตามินซี",

    sodium: "โซเดียม",
    calcium: "แคลเซียม",
    iron: "ธาตุเหล็ก",
    cholesterol: "คอเลสเตอรอล"
  };

  const nutrientUnitMap = {
    protein: "กรัม",
    fat: "กรัม",
    carbohydrate: "กรัม",
    fiber: "กรัม",
    sugar: "กรัม",

    vitamin_a: "ไมโครกรัม",
    vitamin_c: "มิลลิกรัม",

    sodium: "มิลลิกรัม",
    calcium: "มิลลิกรัม",
    iron: "มิลลิกรัม",
    cholesterol: "มิลลิกรัม"
  };

  const filterNutrientsByGroup = (groups = [], nutrients = {}) => {

    const groupText = groups.join(" ");

    if (groupText.includes("โปรตีน")) {
      return ["protein", "fat", "cholesterol"];
    }

    if (groupText.includes("คาร์โบไฮเดรต")) {
      return ["carbohydrate", "fiber", "sugar"];
    }

    if (groupText.includes("ผัก")) {
      return ["fiber", "vitamin_a", "vitamin_c"];
    }

    if (groupText.includes("ผลไม้")) {
      return ["sugar", "fiber", "vitamin_c"];
    }

    if (groupText.includes("ไขมัน")) {
      return ["fat"];
    }

    return Object.keys(nutrients);
  };

  const getUniqueIngredients = (items = []) => {
    const map = new Map();
    items.forEach(item => {
      if (item?.ingredient && !map.has(item.ingredient)) {
        map.set(item.ingredient, item);
      }
    });
    return Array.from(map.values());
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode }
      });
      setIsCameraOn(true);

      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoInputs = devices.filter(d => d.kind === "videoinput");
      setVideoDevicesCount(videoInputs.length);

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      }, 100);
    } catch (error) {
      alert("ไม่สามารถเข้าถึงกล้องได้: " + error.message);
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(t => t.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraOn(false);
  };

  const switchCamera = () => {
    setFacingMode(prev => (prev === "user" ? "environment" : "user"));
    stopCamera();
    setTimeout(startCamera, 300);
  };

  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);

    const dataUrl = canvas.toDataURL("image/jpeg");
    setSelectedImage(dataUrl);
    setSelectedFile(null);
    stopCamera();
  };

  const handleFileChange = e => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedFile(file);
    setSelectedImage(URL.createObjectURL(file));
  };

  const showPopup = (message) => {
    setAlertMessage(message);
    setShowAlertModal(true);
  };

  const handleUpload = async () => {
    // 1) ต้องมีรูปก่อน
    if (!selectedImage && !selectedFile) {
      showPopup("กรุณาเลือกรูปหรือถ่ายภาพก่อนค่ะ");
      return;
    }

    // 2) ต้องเลือกประเภทอาหารก่อน
    if (!foodType) {
      showPopup("กรุณาเลือกประเภทอาหารก่อนวิเคราะห์");
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    const formData = new FormData();
    formData.append("food_type", foodType);

    if (selectedFile) {
      formData.append("file", selectedFile);
    } else if (selectedImage.startsWith("data:image")) {
      const res = await fetch(selectedImage);
      const blob = await res.blob();
      formData.append("file", blob, "camera.jpg");
    } else {
      showPopup("รูปภาพไม่ถูกต้อง");
      setIsAnalyzing(false);
      return;
    }

    try {
      const endpoint = userId
        ? `${API_URL}/analysis/upload/${userId}`
        : `${API_URL}/analysis/upload`;

      const response = await fetch(endpoint, {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("❌ API Error:", data);
        showPopup(data.detail || "เกิดข้อผิดพลาดในการวิเคราะห์ภาพ");
        return;
      }

      // ✅ แสดงผลวิเคราะห์
      setAnalysisResult(data);

      // =========================
      // ✅ บันทึกประวัติ (คงไว้)
      // =========================
      if (userId) {
        try {
          await fetch(`${API_URL}/analysis/history/${userId}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              image_url: data.image_url || "",
              result: data,
            }),
          });
        } catch (err) {
          console.warn("ไม่สามารถบันทึกประวัติได้:", err);
        }
      }

    } catch (error) {
      console.error("❌ Upload Error:", error);
      showPopup("เกิดข้อผิดพลาดในการวิเคราะห์ภาพ");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="analyze-container">
      <h1 className="analyze-title">วิเคราะห์อาหารของคุณ</h1>
      <p className="analyze-description">
        เพื่อให้ได้ผลลัพธ์แม่นยำ อัปโหลดหรือถ่ายรูปอาหารแบบชัด ๆ นะคะ 😊📸
      </p>

      {/* 🔵 เพิ่ม dropdown เลือกประเภทอาหาร */}
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <label style={{ marginRight: "10px", fontWeight: "bold" }}>
          ประเภทอาหาร
        </label>

        <select
          value={foodType}
          onChange={(e) => setFoodType(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        >
          <option value="">เลือกประเภทอาหาร</option>
          <option value="อาหารจานเดียว">อาหารจานเดียว</option>
          <option value="อาหารทอด">อาหารทอด</option>
          <option value="อาหารต้ม/แกง">อาหารต้ม/แกง</option>
          <option value="อาหารผัด">อาหารผัด</option>
          <option value="ของหวาน">ของหวาน</option>
        </select>
      </div>

      {/* Image / Camera */}
      <div className="image-frame">
        {isCameraOn ? (
          <div className="camera-box">
            <video ref={videoRef} className="camera-video" />
            <div className="camera-controls">
              <button className="btn-sub" onClick={capturePhoto}>ถ่ายภาพ</button>
              {videoDevicesCount > 1 && (
                <button className="btn-sub" onClick={switchCamera}>สลับกล้อง</button>
              )}
              <button className="btn-sub" onClick={stopCamera}>ปิดกล้อง</button>
            </div>
          </div>
        ) : selectedImage ? (
          <img src={selectedImage} className="preview-img" alt="preview" />
        ) : (
          <p className="placeholder-text">อัปโหลดรูปภาพ</p>
        )}

        {/* 🔄 Loading */}
        {isAnalyzing && (
          <div className="analyze-loading-overlay">
            <p className="analyze-loading-text">กำลังวิเคราะห์ภาพ...</p>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="button-row">
        <button className="btn-main" onClick={() => fileInputRef.current.click()}>
          เลือกรูปภาพ
        </button>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          hidden
        />

        <button className="btn-main" onClick={startCamera}>
          ถ่ายรูป
        </button>

        {selectedImage && !isCameraOn && (
          <button
            className="btn-main analyze-btn-inline"
            onClick={handleUpload}
            disabled={isAnalyzing}
          >
            วิเคราะห์ภาพ
          </button>
        )}
      </div>

      {/* =========================
                RESULT TABLE
          ========================= */}
      {analysisResult?.result?.items?.length > 0 && (
        <div className="result-section">
          <h2>ผลการวิเคราะห์</h2>

          {expandedIndexes.length > 0 && (
            <div style={{ width: "45%", margin: "0 auto" }}>
              <div
                style={{
                  width: "fit-content",
                  marginLeft: "auto",
                  marginBottom: "16px",
                  padding: "6px 14px",
                  background: "#f5f8f3",
                  borderRadius: "999px",
                  border: "1px dashed #d9e2d5",
                  color: "#2f6f3e",
                  fontSize: "14px",
                  fontWeight: 500
                }}
              >
                <button
                  className="toggle-btn"
                  onClick={() => setExpandedIndexes([])}
                >
                  ย่อรายละเอียดทั้งหมด
                </button>

              </div>
            </div>
          )}

          <table className="result-table">
            <thead>
              <tr>
                <th>ส่วนประกอบ</th>
                <th>หมวดหมู่</th>
                <th>สารอาหารที่พบในจานนี้</th>
              </tr>
            </thead>

            <tbody>
              {getUniqueIngredients(analysisResult.result.items).map((item, idx) => {

                const nutrients = item.nutrients || {};
                const groups = item.groups || [];

                const showKeys = filterNutrientsByGroup(groups, nutrients)
                  .filter(key => {
                    const val = nutrients[key];
                    return Number.isFinite(val) && val >= 0;
                  });

                return (
                  <tr key={idx}>
                    <td>{translate(item.ingredient)}</td>

                    <td>
                      {item.groups?.map(g => translate(g)).join(", ") || "-"}
                    </td>

                    {/* ✅ td ต้องอยู่ตรงนี้ */}
                    <td>
                      <div style={{ position: "relative" }}>
                        <div className="nutrition-summary">
                          <span className="highlight">
                            {showKeys.length > 0
                              ? showKeys
                                .map(k => nutrientLabelMap[k]?.split(" ")[0])
                                .join(", ")
                              : "-"
                            }
                          </span>

                          <button
                            className="toggle-btn"
                            onClick={() => {
                              setExpandedIndexes(prev =>
                                prev.includes(idx)
                                  ? prev.filter(i => i !== idx)
                                  : [...prev, idx]
                              );
                            }}
                          >
                            {expandedIndexes.includes(idx) ? "❌" : "ℹ️"}
                          </button>
                        </div>

                        {/* ✅ อยู่ตลอด แต่สลับ class */}
                        <div
                          className={`nutrition-detail ${expandedIndexes.includes(idx) ? "open" : ""
                            }`}
                        >

                          <p>ปริมาณสารอาหาร (ต่อ 100 กรัม)</p>
                          <ul>
                            {showKeys
                              .filter(key => {
                                const val = nutrients[key];
                                return Number.isFinite(val) && val > 0;
                              })
                              .map(key => (
                                <li key={key}>
                                  {nutrientLabelMap[key] || key}: {Number(nutrients[key]).toFixed(1)} {nutrientUnitMap[key] || ""}
                                </li>
                              ))}
                          </ul>
                        </div>
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* AI Summary */}
      {analysisResult?.summary && (
        <div className="summary-section">
          <h2>🧠 วิเคราะห์พฤติกรรมการกิน</h2>
          <p className="summary-text">{analysisResult.summary}</p>
          <small>
            * ข้อมูลนี้เป็นคำแนะนำเบื้องต้นจาก AI ไม่ใช่คำแนะนำทางการแพทย์
          </small>
        </div>
      )}

      {isAnalyzing && <div className="analyze-screen-lock"></div>}
      <canvas ref={canvasRef} hidden />
    
    {/* Popup แจ้งเตือน */}
    {showAlertModal && (
      <div className="confirm-overlay">
        <div className="confirm-modal">
          <h3>แจ้งเตือน</h3>
          <p>{alertMessage}</p>

          <div className="confirm-btn-group">
            <button
              className="confirm-delete"
              onClick={() => setShowAlertModal(false)}
            >
              ตกลง
            </button>
          </div>
        </div>
      </div>
    )}
    </div>
  );
};

export default Analyze;
