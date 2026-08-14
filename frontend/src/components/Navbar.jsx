import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { isAuthenticated, logout, getCurrentUser } from "../api/authApi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();

  const authed = isAuthenticated();
  const user = getCurrentUser();

  const handleLogout = async () => {
    await logout();
    window.location.href = "/";
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-16 py-4 bg-surface/95 dark:bg-on-surface/95 backdrop-blur-md shadow-sm">
      {/* ==================== LOGO ==================== */}
      <Link
        to="/"
        className="font-extrabold text-primary dark:text-primary-fixed whitespace-nowrap"
        style={{
          fontFamily: "Plus Jakarta Sans",
          fontSize: "28px",
          lineHeight: "1.3",
        }}
      >
        WildEco Reserve
      </Link>

      {/* ==================== DESKTOP NAV ==================== */}
      <div
        className="hidden md:flex items-center gap-8"
        style={{
          fontSize: "17px",
          fontFamily: "Plus Jakarta Sans",
        }}
      >
        {/* Trang chủ */}
        <Link
          to="/"
          className={`transition-colors duration-300 whitespace-nowrap ${
            location.pathname === "/"
              ? "text-primary dark:text-primary-fixed border-b-2 border-primary dark:border-primary-fixed font-bold"
              : "text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed"
          }`}
        >
          Trang chủ
        </Link>

        {/* ==================== KHÁM PHÁ ==================== */}
        <div className="relative group">
          <Link
            to="/explore/tropical-forest"
            className={`flex items-center gap-1 transition-colors duration-300 whitespace-nowrap ${
              location.pathname.startsWith("/explore")
                ? "text-primary dark:text-primary-fixed border-b-2 border-primary dark:border-primary-fixed font-bold"
                : "text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed"
            }`}
          >
            Khám phá
            <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:rotate-180">
              expand_more
            </span>
          </Link>

          {/* ==================== DROPDOWN ==================== */}
          <div className="absolute top-full left-0 mt-3 w-72 bg-surface-bright/95 backdrop-blur-xl rounded-2xl shadow-xl border border-outline-variant/30 py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[100]">
            {/* Rừng nhiệt đới */}
            <Link
              to="/explore/tropical-forest"
              className="flex items-center gap-3 px-4 py-3 hover:bg-primary/5 text-on-surface-variant hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-primary">
                forest
              </span>

              <div className="flex flex-col">
                <span className="font-bold text-sm">Rừng nhiệt đới</span>

                <span className="text-xs opacity-70">Thung Lũng Đại Ngàn</span>
              </div>
            </Link>

            {/* Vùng đất ngập nước */}
            <Link
              to="/explore/wetland"
              className="flex items-center gap-3 px-4 py-3 hover:bg-primary/5 text-on-surface-variant hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-primary">
                water_drop
              </span>

              <div className="flex flex-col">
                <span className="font-bold text-sm">Vùng đất ngập nước</span>

                <span className="text-xs opacity-70">
                  Hệ sinh thái ngập mặn
                </span>
              </div>
            </Link>

            {/* Thảo nguyên vàng */}
            <Link
              to="/explore/golden-grassland"
              className="flex items-center gap-3 px-4 py-3 hover:bg-primary/5 text-on-surface-variant hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-primary">
                grass
              </span>

              <div className="flex flex-col">
                <span className="font-bold text-sm">Thảo nguyên vàng</span>

                <span className="text-xs opacity-70">
                  Vùng đất của những loài thú lớn
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* Bản đồ */}
        <Link
          to="/map"
          className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors duration-300 whitespace-nowrap"
        >
          Bản đồ
        </Link>

        {/* Giá vé */}
        <Link
          to="/pricing"
          className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors duration-300 whitespace-nowrap"
        >
          Giá vé
        </Link>

        {/* Tin tức */}
        <Link
          to="/news"
          className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors duration-300 whitespace-nowrap"
        >
          Tin tức
        </Link>
      </div>

      {/* ==================== RIGHT SIDE ==================== */}
      <div className="flex items-center gap-4">
        {/* Đặt vé */}
        <Link
          to="/booking"
          className="bg-primary text-white px-6 py-2.5 rounded-full font-bold hover:bg-on-secondary-fixed-variant transition-all duration-300 hover:scale-105 hidden sm:block whitespace-nowrap"
        >
          Đặt vé ngay
        </Link>

        {/* Account */}
        {authed ? (
          <div
            className="relative group"
            onMouseEnter={() => setProfileOpen(true)}
            onMouseLeave={() => setProfileOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="flex items-center text-primary cursor-pointer focus:outline-none"
            >
              <span className="material-symbols-outlined text-3xl">
                account_circle
              </span>
            </button>

            {/* Dropdown Container with invisible hover bridge (pt-2 top-full) */}
            <div
              className={`absolute right-0 top-full pt-2 min-w-[170px] z-[100] transition-all duration-200 ${
                profileOpen
                  ? "block opacity-100 visible"
                  : "opacity-0 invisible group-hover:opacity-100 group-hover:visible"
              }`}
            >
              <div className="bg-surface-bright rounded-xl shadow-xl border border-outline-variant/30 overflow-hidden py-1">
                <div className="p-3 border-b border-outline-variant/30 text-sm font-bold text-on-surface bg-surface-container/30">
                  {user?.fullName || user?.email || "Người dùng"}
                </div>

                <Link
                  to="/profile"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-2.5 text-sm hover:bg-primary/10 text-on-surface transition-colors"
                >
                  Tài khoản
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    handleLogout();
                  }}
                  className="block w-full text-left px-4 py-2.5 text-sm hover:bg-error-container/40 text-error font-medium transition-colors cursor-pointer"
                >
                  Đăng xuất
                </button>
              </div>
            </div>
          </div>
        ) : (
          <Link to="/login">
            <span className="material-symbols-outlined text-primary text-3xl cursor-pointer">
              account_circle
            </span>
          </Link>
        )}

        {/* Mobile */}
        <button
          className="md:hidden text-primary"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="material-symbols-outlined text-3xl">
            {menuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* ==================== MOBILE MENU ==================== */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-surface/95 backdrop-blur-md shadow-lg flex flex-col p-6 gap-4 md:hidden">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="text-lg font-semibold text-on-surface-variant"
          >
            Trang chủ
          </Link>

          <div className="flex flex-col gap-3">
            <span className="text-lg font-semibold text-primary">Khám phá</span>

            <Link
              to="/explore/tropical-forest"
              onClick={() => setMenuOpen(false)}
              className="pl-4 text-on-surface-variant"
            >
              🌳 Rừng nhiệt đới
            </Link>

            <Link
              to="/explore/wetland"
              onClick={() => setMenuOpen(false)}
              className="pl-4 text-on-surface-variant"
            >
              💧 Vùng đất ngập nước
            </Link>

            <Link
              to="/explore/golden-grassland"
              onClick={() => setMenuOpen(false)}
              className="pl-4 text-on-surface-variant"
            >
              🌾 Thảo nguyên vàng
            </Link>
          </div>

          <Link
            to="/map"
            onClick={() => setMenuOpen(false)}
            className="text-lg font-semibold text-on-surface-variant"
          >
            Bản đồ
          </Link>

          <Link
            to="/pricing"
            onClick={() => setMenuOpen(false)}
            className="text-lg font-semibold text-on-surface-variant"
          >
            Giá vé
          </Link>

          <Link
            to="/news"
            onClick={() => setMenuOpen(false)}
            className="text-lg font-semibold text-on-surface-variant"
          >
            Tin tức
          </Link>

          <Link
            to="/booking"
            onClick={() => setMenuOpen(false)}
            className="bg-primary text-white px-6 py-3 rounded-full font-bold text-center mt-2"
          >
            Đặt vé ngay
          </Link>
        </div>
      )}
    </nav>
  );
}
