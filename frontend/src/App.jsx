import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AiChatWidget from "./components/AiChatWidget";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import NewsPage from "./pages/NewsPage";
import BookingPage from "./pages/BookingPage";

import TropicalForest from "./pages/TropicalForest";
import CucPhuongPage from "./pages/CucPhuongPage";
import TropicalMap from "./pages/TropicalMap";

import Wetland from "./pages/Wetland";
import UminhThuongPage from "./pages/UminhThuongPage";
import WetLandMap from "./pages/WetLandMap";

import GoldenGrassland from "./pages/GoldenGrassland";

// Placeholder pages
const PlaceholderPage = ({ title }) => (
  <div className="min-h-screen flex items-center justify-center pt-20">
    <div className="text-center">
      <span className="material-symbols-outlined text-6xl text-primary mb-4 block">
        construction
      </span>

      <h1 className="text-3xl font-bold text-primary mb-2">{title}</h1>

      <p className="text-on-surface-variant">
        Trang này đang được xây dựng. Vui lòng gửi HTML để hoàn thiện!
      </p>
    </div>
  </div>
);

// Layout wrapper: có Navbar + Footer
function MainLayout({ children }) {
  return (
    <>
      <Navbar />

      <main>{children}</main>

      <Footer />
    </>
  );
}

// Layout cho Login: không có Navbar/Footer/ChatWidget
function AuthLayout({ children }) {
  return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* =========================
            AUTH PAGES
        ========================== */}

        <Route
          path="/login"
          element={
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          }
        />

        {/* =========================
            MAIN PAGES
        ========================== */}

        {/* Trang chủ */}
        <Route
          path="/"
          element={
            <MainLayout>
              <HomePage />
            </MainLayout>
          }
        />

        {/* Khám phá */}
        {/* Rừng nhiệt đới */}
        <Route
          path="/explore/tropical-forest"
          element={
            <MainLayout>
              <TropicalForest />
            </MainLayout>
          }
        />
        {/* Rừng Cúc Phương */}
        <Route
          path="/explore/tropical-forest/cuc-phuong"
          element={<CucPhuongPage />}
        />
        {/* Map Cúc Phương */}
        <Route path="/tropical-map" element={<TropicalMap />} />

        {/* vừng đất ngập nước */}
        <Route
          path="/explore/wetland"
          element={
            <MainLayout>
              <Wetland />
            </MainLayout>
          }
        />
        {/* Rừng U Minh Thượng */}
        <Route
          path="/wetland/u-minh-thuong"
          element={
            <MainLayout>
              <UminhThuongPage />
            </MainLayout>
          }
        />
        {/* Map Rừng U Minh Thượng */}
        <Route path="/wetland-map" element={<WetLandMap />} />

        {/* thảo nguyên vàng */}
        <Route
          path="/explore/golden-grassland"
          element={
            <MainLayout>
              <GoldenGrassland />
            </MainLayout>
          }
        />

        {/* Tin tức */}
        <Route
          path="/news"
          element={
            <MainLayout>
              <NewsPage />
            </MainLayout>
          }
        />

        {/* Đặt vé */}
        <Route
          path="/booking"
          element={
            <MainLayout>
              <BookingPage />
            </MainLayout>
          }
        />

        {/* Giá vé */}
        <Route
          path="/pricing"
          element={
            <MainLayout>
              <PlaceholderPage title="Giá Vé" />
            </MainLayout>
          }
        />

        {/* AI Chatbot */}
        <Route
          path="/chat"
          element={
            <MainLayout>
              <PlaceholderPage title="AI Chatbot" />
            </MainLayout>
          }
        />

        {/* Bản đồ */}
        <Route
          path="/map"
          element={
            <MainLayout>
              <PlaceholderPage title="Bản Đồ" />
            </MainLayout>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <MainLayout>
              <PlaceholderPage title="404 – Không tìm thấy trang" />
            </MainLayout>
          }
        />
      </Routes>
      <AiChatWidget />
    </BrowserRouter>
  );
}

export default App;
