import React, { useEffect, useState } from "react";
import "../Style/Dashboard.css";

import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const API_URL = "http://127.0.0.1:8000";
  const userId = localStorage.getItem("user_id");

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("week");

  const GROUP_THAI = {
    protein: "หมู่ 1 โปรตีน",
    carbohydrate: "หมู่ 2 คาร์โบไฮเดรต",
    vegetable: "หมู่ 3 ผัก",
    fruit: "หมู่ 4 ผลไม้",
    fat: "หมู่ 5 ไขมัน",
    unknown: "ไม่สามารถจำแนกได้",
    cannot_analyze: "ไม่สามารถวิเคราะห์ได้"
  };

  const translateGroup = (g) => GROUP_THAI[g] || g;

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `${API_URL}/analysis/summary/${userId}/${period}`
        );
        const data = await res.json();
        setDashboardData(data);
      } catch (err) {
        console.error("Dashboard API Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, [userId, period]);

  if (loading) {
    return <p className="dashboard-loading">⏳ กำลังโหลดแดชบอร์ด...</p>;
  }

  // ⭐ เพิ่ม: เช็กว่ามีข้อมูลจริงไหม
  const hasData = dashboardData && dashboardData.labels?.length > 0;

  /* =====================
     DONUT CHART DATA
  ===================== */
  const pieData = {
    labels: dashboardData?.labels?.map(translateGroup) || [],
    datasets: [
      {
        data: dashboardData?.values || [],
        backgroundColor: [
          "#405081",
          "#dcba0f",
          "#1B5E20",
          "#43A047",
          "#e17141",
          "#ebe7e0"
        ],
        borderWidth: 3,
        borderColor: "#ffffff"
      }
    ]
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "62%",
    animation: { duration: 0 },
    plugins: {
      legend: {
        position: "right",
        labels: {
          boxWidth: 14,
          padding: 18,
          font: {
            family: "'Sarabun', sans-serif",
            size: 14,
            weight: "500"
          },
          color: "#333"
        }
      },
      tooltip: {
        titleFont: {
          family: "'Sarabun', sans-serif",
          weight: "600"
        },
        bodyFont: {
          family: "'Sarabun', sans-serif",
          size: 13
        },
        callbacks: {
          label: (context) => {
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const value = context.raw;
            const percent = ((value / total) * 100).toFixed(1);
            return `${context.label}: ${value} ครั้ง (${percent}%)`;
          }
        }
      }
    }
  };

  return (
    <div className="dashboard-container">

      {/* HEADER */}
      <div className="dashboard-header">
        <h1>แดชบอร์ดโภชนาการรวมของคุณ</h1>
        <p>สรุปพฤติกรรมการบริโภคจากการวิเคราะห์อาหาร</p>
      </div>

      {/* FILTER */}
      <div className="dashboard-filter">
        <button
          className={period === "week" ? "active" : ""}
          onClick={() => setPeriod("week")}
        >
          สัปดาห์นี้
        </button>
        <button
          className={period === "month" ? "active" : ""}
          onClick={() => setPeriod("month")}
        >
          เดือนนี้
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="dashboard-cards">
        <div className="card">
          <h3>ช่วงเวลา</h3>
          <p>{period === "week" ? "สัปดาห์นี้" : "เดือนนี้"}</p>
        </div>
        <div className="card">
          <h3>หมู่อาหารทั้งหมด</h3>
          <p>{dashboardData?.labels?.length || 0} หมู่</p>
        </div>
        <div className="card">
          <h3>หมวดที่พบบ่อย</h3>
          <p>
            {hasData ? translateGroup(dashboardData.top_group) : "-"}
          </p>
        </div>
      </div>

      {/* DONUT CHART */}
      <div className="pie-chart-wrapper">
        {hasData ? (
          <div className="pie-chart-canvas">
            <Pie data={pieData} options={pieOptions} />
            <div className="pie-center-text">
              <span>หมวดที่พบบ่อย</span>
              <h3>{translateGroup(dashboardData.top_group)}</h3>
            </div>
          </div>
        ) : (
          // ⭐ เพิ่ม: empty state แต่ไม่ทำให้ layout พัง
          <div className="dashboard-empty">
            <p>ยังไม่มีข้อมูลการวิเคราะห์</p>
            <span>เริ่มวิเคราะห์อาหารเพื่อดูสรุปโภชนาการ</span>
          </div>
        )}
      </div>

      {/* RECOMMENDATION */}
      <div className="dashboard-summary">
        {dashboardData?.recommendation && (
          <p className="recommendation">
            💡 {dashboardData.recommendation}
          </p>
        )}
      </div>

    </div>
  );
};

export default Dashboard;
