import React, { useState } from 'react';
import '../Style/Navbar.css';

const Navbar = () => {
  const currentPath = window.location.pathname;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openUserMenu, setOpenUserMenu] = useState(false);

  const token = localStorage.getItem("token");

  const handleLinkClick = () => setIsMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user_id");
    window.location.href = "/";
  };

  return (
    <div className="navbar-container">
      <div className="navbar-top">

        {/* ปุ่มมือถือ (☰) */}
        <div className="navbar-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? '✕' : '☰'}
        </div>

        {/* โลโก้ */}
        <div className="navbar-brand">
          <h1>FOOD5CHECK</h1>
        </div>

        {/* เมนู Desktop */}
        <div className="navbar-center">
          <ul className="main-menu">
            <li><a href="/" className={currentPath === '/' ? 'active' : ''}>หน้าแรก</a></li>
            <li><a href="/analyze" className={currentPath === '/analyze' ? 'active' : ''}>วิเคราะห์อาหาร</a></li>
            <li><a href="/dashboard" className={currentPath === '/dashboard' ? 'active' : ''}>แดชบอร์ด</a></li>
            <li><a href="/nutritionInfo" className={currentPath === '/nutritionInfo' ? 'active' : ''}>ข้อมูลโภชนาการ</a></li>
            <li><a href="/history" className={currentPath === '/history' ? 'active' : ''}>ประวัติ</a></li>
            {/* <li><a href="/about" className={currentPath === '/about' ? 'active' : ''}>เกี่ยวกับเรา</a></li> */}
          </ul>
        </div>

        {/* ถ้ายังไม่ล็อกอิน */}
        <div className="navbar-auth-buttons">
          {!token && (
            <>
              <a href="/register" className="btn-register">ลงทะเบียน</a>
              <a href="/login" className="btn-login">เข้าสู่ระบบ</a>
            </>
          )}

          {/* ถ้าล็อกอินแล้ว */}
          {token && (
            <div className="user-dropdown">
              <img
                src="/imageCard/users.jpg"
                alt="User"
                className="user-icon"
                onClick={() => setOpenUserMenu(!openUserMenu)}
              />

              {openUserMenu && (
                <div className="dropdown-menu">
                  <a href="/profile">โปรไฟล์</a>

                  {/* ปุ่ม Logout พร้อมไอคอนรูปภาพ */}
                  <button className="logout-btn" onClick={handleLogout}>
                    <img src="/imageCard/logout1.png" alt="logout" className="logout-icon" />
                    ออกจากระบบ
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

      </div>

      {/* เมนูมือถือ */}
      <div className={`navbar-mobile ${isMenuOpen ? 'show-menu' : ''}`}>
        <ul className="main-menu">
          <li><a href="/" onClick={handleLinkClick}>หน้าแรก</a></li>
          <li><a href="/analyze" onClick={handleLinkClick}>วิเคราะห์อาหาร</a></li>
          <li><a href="/dashboard" onClick={handleLinkClick}>แดชบอร์ด</a></li>
          <li><a href="/nutritionInfo" onClick={handleLinkClick}>ข้อมูลโภชนาการ</a></li>
          <li><a href="/history" onClick={handleLinkClick}>ประวัติ</a></li>
          {/* <li><a href="/about" onClick={handleLinkClick}>เกี่ยวกับเรา</a></li> */}

          {token && (
            <>
              <li><a href="/profile" onClick={handleLinkClick}>โปรไฟล์</a></li>

              <li>
                <button className="logout-btn" onClick={handleLogout}>
                  ออกจากระบบ
                  <img src="/imageCard/logout1.png" alt="logout" className="logout-icon" />
                </button>
              </li>
            </>
          )}

          {!token && (
            <>
              <li><a href="/login" onClick={handleLinkClick}>เข้าสู่ระบบ</a></li>
              <li><a href="/register" onClick={handleLinkClick}>ลงทะเบียน</a></li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;