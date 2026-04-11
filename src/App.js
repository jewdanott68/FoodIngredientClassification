import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import HomePage from './Pages/HomePage';
import Analyze from './Pages/Analyze';
import Dashboard from './Pages/Dashboard';
import './App.css';
import NutritionInfo from './Pages/NutritionInfo';
import History from './Pages/History';
import About from './Pages/About';
import Profile from './Pages/Profile';
import Login from './Pages/Login';
import Register from './Pages/Register';
import CompleteProfile from './Pages/CompleteProfile';
import ProtectedRoute from './Components/ProtectedRoute';
import FAQ1 from './Pages/FAQ1';
import FAQ2 from './Pages/FAQ2';
import FAQ3 from './Pages/FAQ3';
import FAQ4 from './Pages/FAQ4';
import FAQ5 from './Pages/FAQ5';
import FAQ6 from './Pages/FAQ6';
import AnalysisDetail from "./Pages/AnalysisDetail";
import Protein from './Pages/Protein';
import Carbohydrate from './Pages/Carbohydrate';
import Vegetable from './Pages/Vegetable';
import Fruit from './Pages/Fruit';
import Fat from './Pages/Fat';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />

        <Routes>

          {/* === Public Routes (เข้าดูได้ทุกคน) === */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/complete-profile" element={<CompleteProfile />} />
          <Route path="/nutritionInfo" element={<NutritionInfo />} />
          <Route path="/analyze" element={<Analyze />} />
          <Route path="/analysis/:id" element={<AnalysisDetail />} />
          <Route path="/nutrition" element={<NutritionInfo />} />

          {/* === FAQ Routes === */}
          <Route path="/faq/1" element={<FAQ1 />} />
          <Route path="/faq/2" element={<FAQ2 />} />
          <Route path="/faq/3" element={<FAQ3 />} />
          <Route path="/faq/4" element={<FAQ4 />} />
          <Route path="/faq/5" element={<FAQ5 />} />
          <Route path="/faq/6" element={<FAQ6 />} />

          {/* ===== Food Group Routes ===== */}
          <Route path="/nutrition/protein" element={<Protein />} />
          <Route path="/nutrition/carbohydrate" element={<Carbohydrate />} />
          <Route path="/nutrition/vegetable" element={<Vegetable />} />
          <Route path="/nutrition/fruit" element={<Fruit />} />
          <Route path="/nutrition/fat" element={<Fat />} />

          {/* === Protected Routes (ต้องล็อกอินก่อน) === */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
