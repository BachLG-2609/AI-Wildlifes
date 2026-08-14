import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, register } from "../api/authApi";

export default function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // 'login' | 'register'
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (mode === "register") {
      if (form.password !== form.confirmPassword) {
        setError("Mật khẩu xác nhận không khớp!");
        return;
      }
      if (form.password.length < 6) {
        setError("Mật khẩu phải có ít nhất 6 ký tự!");
        return;
      }
    }

    setLoading(true);
    try {
      if (mode === "login") {
        await login({ email: form.email, password: form.password });
      } else {
        await register({
          username: form.username,
          email: form.email,
          password: form.password,
        });
      }
      navigate("/");
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        (mode === "login"
          ? "Đăng nhập thất bại. Kiểm tra lại email và mật khẩu."
          : "Đăng ký thất bại. Vui lòng thử lại.");
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex overflow-hidden">
      {/* Left Panel – Decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-primary items-center justify-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA4aqJ9RCHsDdeWbHn909r78AxXJb0a_VwswsgQC9Wl2V-dDOArttTMacq27HQAd9YWqDJlLpHNgGLD5GeA-aJ2x0Y4beQ7BCVFUuCTS1MlEDB42gjfAOYsqNZ-s_BFY-xoYeuWbOf4ox12b3VpwAd6GjlfKl9UHQYE8Vz5sM8EFaRVMCtmCGEV3PgSIY3WJgE-PFOuP5wWSu9ON8NRbRf-W3aRruWDPKeKJH4DAtOrWhnloPTzQag0heLM7GJ1GbWLuIkQrquhtRk')",
          }}
        />
        {/* Decorative blob */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 asymmetric-shape -translate-y-1/3 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 asymmetric-shape translate-y-1/3 -translate-x-1/4" />

        <div className="relative z-10 text-center text-white px-12">
          <Link to="/">
            <div
              className="text-4xl font-extrabold mb-6"
              style={{ fontFamily: "Plus Jakarta Sans" }}
            >
              WildEco Reserve
            </div>
          </Link>
          <p className="text-white/80 text-lg leading-relaxed mb-10">
            Khám phá thiên nhiên hoang dã. Gìn giữ đa dạng sinh học cho muôn đời
            sau.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 text-left">
            {[
              { icon: "forest", label: "12,000 ha", sub: "Diện tích rừng" },
              { icon: "cruelty_free", label: "500+", sub: "Loài động vật" },
              { icon: "eco", label: "1M+", sub: "Cây đã trồng" },
              { icon: "groups", label: "150+", sub: "Chuyên gia" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 bg-white/10 rounded-2xl p-4"
              >
                <span className="material-symbols-outlined text-primary-fixed text-3xl">
                  {item.icon}
                </span>
                <div>
                  <div className="font-extrabold text-xl">{item.label}</div>
                  <div className="text-white/70 text-sm">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel – Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-surface">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <span className="material-symbols-outlined text-primary text-3xl">
              forest
            </span>
            <span
              className="text-2xl font-extrabold text-primary"
              style={{ fontFamily: "Plus Jakarta Sans" }}
            >
              WildEco Reserve
            </span>
          </Link>

          {/* Tab switcher */}
          <div className="flex bg-surface-container rounded-2xl p-1 mb-8">
            <button
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                mode === "login"
                  ? "bg-primary text-white shadow-md"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Đăng nhập
            </button>
            <button
              onClick={() => {
                setMode("register");
                setError("");
              }}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                mode === "register"
                  ? "bg-primary text-white shadow-md"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Đăng ký
            </button>
          </div>

          <h1
            className="font-extrabold text-on-surface mb-2"
            style={{
              fontFamily: "Plus Jakarta Sans",
              fontSize: "32px",
              fontWeight: "700",
            }}
          >
            {mode === "login" ? "Chào mừng trở lại!" : "Tạo tài khoản"}
          </h1>
          <p
            className="text-on-surface-variant mb-8"
            style={{ fontSize: "16px" }}
          >
            {mode === "login"
              ? "Đăng nhập để tiếp tục hành trình khám phá thiên nhiên."
              : "Tham gia cộng đồng bảo tồn WildEco ngay hôm nay."}
          </p>

          {/* Error */}
          {error && (
            <div className="mb-6 p-4 bg-error-container text-on-error-container rounded-xl flex items-start gap-3">
              <span className="material-symbols-outlined text-on-error-container text-xl mt-0.5">
                error
              </span>
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {mode === "register" && (
              <div>
                <label className="block text-sm font-bold text-on-surface mb-2">
                  Họ và tên
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
                    person
                  </span>
                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    required
                    placeholder="Nguyễn Văn A"
                    className="w-full pl-12 pr-4 py-3.5 bg-surface-container border border-outline-variant rounded-xl text-on-surface placeholder-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-on-surface mb-2">
                Email
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
                  mail
                </span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="example@email.com"
                  className="w-full pl-12 pr-4 py-3.5 bg-surface-container border border-outline-variant rounded-xl text-on-surface placeholder-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-on-surface mb-2">
                Mật khẩu
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
                  lock
                </span>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="Ít nhất 6 ký tự"
                  className="w-full pl-12 pr-4 py-3.5 bg-surface-container border border-outline-variant rounded-xl text-on-surface placeholder-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                />
              </div>
            </div>

            {mode === "register" && (
              <div>
                <label className="block text-sm font-bold text-on-surface mb-2">
                  Xác nhận mật khẩu
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
                    lock_reset
                  </span>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="Nhập lại mật khẩu"
                    className="w-full pl-12 pr-4 py-3.5 bg-surface-container border border-outline-variant rounded-xl text-on-surface placeholder-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  />
                </div>
              </div>
            )}

            {mode === "login" && (
              <div className="flex justify-end">
                <a
                  href="#"
                  className="text-sm text-primary font-bold hover:underline"
                >
                  Quên mật khẩu?
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold text-base hover:bg-on-secondary-fixed-variant transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Đang xử lý...
                </>
              ) : mode === "login" ? (
                <>
                  <span className="material-symbols-outlined">login</span>
                  Đăng nhập
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined">person_add</span>
                  Tạo tài khoản
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-on-surface-variant">
            {mode === "login" ? "Chưa có tài khoản? " : "Đã có tài khoản? "}
            <button
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
              className="text-primary font-bold hover:underline"
            >
              {mode === "login" ? "Đăng ký ngay" : "Đăng nhập"}
            </button>
          </p>

          <p className="mt-6 text-center text-xs text-on-surface-variant/60">
            Bằng cách tiếp tục, bạn đồng ý với{" "}
            <a href="#" className="hover:underline text-primary">
              Điều khoản sử dụng
            </a>{" "}
            và{" "}
            <a href="#" className="hover:underline text-primary">
              Chính sách bảo mật
            </a>{" "}
            của WildEco Reserve.
          </p>
        </div>
      </div>
    </div>
  );
}
