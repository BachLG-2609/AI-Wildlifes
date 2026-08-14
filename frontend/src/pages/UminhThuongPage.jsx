import { Link } from "react-router-dom";

export default function UminhThuongPage() {
  return (
    <div className="bg-background text-on-background font-body-md antialiased">
      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-16 py-4 bg-surface/80 backdrop-blur-md shadow-sm">
        <Link
          to="/"
          className="font-headline-md text-primary font-extrabold hover:scale-105 transition-transform"
        >
          WildEco Reserve
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-on-surface-variant hover:text-primary">
            Trang chủ
          </Link>

          <Link to="/explore" className="text-primary font-bold">
            Khám phá
          </Link>

          <Link
            to="/map"
            className="text-on-surface-variant hover:text-primary"
          >
            Bản đồ
          </Link>

          <Link
            to="/tickets"
            className="text-on-surface-variant hover:text-primary"
          >
            Giá vé
          </Link>

          <Link
            to="/news"
            className="text-on-surface-variant hover:text-primary"
          >
            Tin tức
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex bg-primary text-on-primary px-6 py-2 rounded-full font-bold">
            Đặt vé ngay
          </button>

          <button className="text-primary p-2 rounded-full">
            <span className="material-symbols-outlined">account_circle</span>
          </button>

          <button className="md:hidden text-primary p-2">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>

      <main className="pt-[80px]">
        {/* ================= HERO ================= */}
        <section className="relative w-full h-[80vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <img
              alt="Vườn quốc gia U Minh Thượng"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmEeAp4ZhA0WZwnpCDLewHwvjwOi71j255vdGEmLm0loadYfMKu7HD-GeJEZV3L_1Db_qQbIhQtMKDoXRfiP5GGvHIJOm1uABtw02unbDxo4Xcb6kuW0BRgUyCGVoIzfX3wmCBm8SwJeKYN-R1SJp9-9fwgeQBj75XU6udX_C-NFwelOEBvtfD2IPH2TR9AtntK1CG10I_k4NJxq5Kxnw0oXbd_SkeMpAJpVsPwZJAGIEdoqULwPsXzHmYUiJ56H0imw"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          </div>

          <div className="relative z-10 text-center px-4 md:px-16 max-w-4xl mx-auto flex flex-col items-center mt-20">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container/80 text-on-secondary-container font-semibold text-xs mb-6 backdrop-blur-sm">
              Vùng đất ngập nước
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold text-on-background mb-6">
              Vườn quốc gia
              <br />U Minh Thượng
            </h1>

            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto bg-white/70 backdrop-blur-xl p-6 rounded-2xl">
              Trái tim xanh của vùng đất ngập nước phương Nam, nơi bảo tồn hệ
              sinh thái rừng tràm trên đất than bùn quý hiếm.
            </p>

            <div className="mt-10 flex gap-4">
              <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold flex items-center gap-2">
                Đặt vé ngay
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* ================= DI SẢN ================= */}
        <section className="py-24 px-4 md:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 flex flex-col gap-6 order-2 md:order-1">
              <h2 className="text-3xl font-bold text-primary">
                Di sản thiên nhiên
              </h2>

              <p className="text-on-surface-variant leading-relaxed">
                Vườn quốc gia U Minh Thượng là một trong những khu vực bảo tồn
                quan trọng nhất của vùng đồng bằng sông Cửu Long. Nơi đây sở hữu
                hệ sinh thái rừng tràm trên đất than bùn độc đáo, lưu giữ nhiều
                giá trị về đa dạng sinh học và lịch sử.
              </p>

              <p className="text-on-surface-variant leading-relaxed">
                Cảnh quan đặc trưng với những mảng rừng xanh mướt vươn lên từ
                mặt nước tối màu giàu phù sa, tạo nên một không gian hoang sơ,
                kỳ vĩ.
              </p>

              <div className="flex gap-4 mt-4">
                <div className="bg-surface-container-low p-4 rounded-xl shadow-sm flex-1">
                  <span className="material-symbols-outlined text-secondary text-3xl mb-2">
                    forest
                  </span>

                  <h4 className="font-bold text-sm mb-1">Hệ sinh thái</h4>

                  <p className="text-sm text-on-surface-variant">
                    Rừng tràm ngập nước
                  </p>
                </div>

                <div className="bg-surface-container-low p-4 rounded-xl shadow-sm flex-1">
                  <span className="material-symbols-outlined text-secondary text-3xl mb-2">
                    history
                  </span>

                  <h4 className="font-bold text-sm mb-1">Lịch sử</h4>

                  <p className="text-sm text-on-surface-variant">
                    Khu căn cứ cách mạng
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 order-1 md:order-2">
              <img
                alt="Cảnh quan rừng tràm U Minh Thượng"
                className="w-full rounded-[2rem] shadow-lg object-cover aspect-[4/3]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXYKsnf7zGuKfe3wTAU_fRgBSbuZaH841y3TH7VLp-rFz50Bh59eF-PSVL_FvCZD5NvFbkhDk5zqpASU20Z9GRgjG12waTyBGrGoR1QUgvEiOURx1od5-nKzeWsexQl-OMeUvEAYL7plQazI8TWGejaNgwjZ9cFFT9Erwkgoe00GCL7zh9IUcXxmU7siL6FV2OQ2ZDYvgjpVFlnEwdv9hSRrxKLcm2jFglC19OFVXuyEScRhmIYroDqaqK8D8lCi_mrw"
              />
            </div>
          </div>
        </section>

        {/* ================= HÀNH TRÌNH ================= */}
        <section className="py-24 bg-surface-container-low">
          <div className="px-4 md:px-16 max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                Hành trình khám phá
              </h2>

              <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
                Sơ đồ và gợi ý tuyến tham quan tối ưu để trải nghiệm trọn vẹn vẻ
                đẹp hoang dã.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* MAP */}
              <div className="lg:col-span-2 relative rounded-3xl overflow-hidden shadow-md h-[400px]">
                <img
                  alt="Bản đồ tuyến điểm U Minh Thượng"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8zAHqCRjX9m5Eyh8_iltZrAgrwGDfX993FFZ61DGGnycFac3bFnVGako2HVtB2vadcRgiUGPvF3N-2OTBobrie9pX6efA2_fz0ZMfwy5S0cepzs2ZvD3y9MFmFd_-GM31Bne4Y_qAdbANGs5LMqVrR-scvSqJriYyGDonWQ-FYytrR7S5ndfNMF2fzg4s1sxVTzkZ8IUVCS81AMfpJQMLBNTyt_8hhDEVbOJYvrwRbsJA5q1z-6dExbHg8OTny1jXXg"
                />

                <div className="absolute bottom-6 left-6 right-6 bg-white/70 backdrop-blur-xl p-4 rounded-xl">
                  <h3 className="text-xl font-bold">Bản đồ quy hoạch</h3>

                  <p className="text-sm text-on-surface-variant">
                    Khu vực trung tâm & tuyến du lịch
                  </p>
                </div>
              </div>

              {/* ITINERARY */}
              <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-tertiary">
                    route
                  </span>

                  <h3 className="text-xl font-bold">Tuyến tham quan gợi ý</h3>
                </div>

                <div className="border-l-2 border-surface-variant pl-6 space-y-6">
                  <div>
                    <h4 className="font-bold text-primary">Điểm bắt đầu</h4>
                    <p>Cổng chính</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-on-surface-variant">
                      Lên thuyền
                    </h4>
                    <p>Bến thuyền</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-on-surface-variant">
                      Ngắm cảnh
                    </h4>
                    <p>Tháp quan sát</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-on-surface-variant">
                      Trải nghiệm
                    </h4>
                    <p>Tuyến rừng đặc dụng</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-tertiary">Điểm kết thúc</h4>
                    <p>Trạm dừng chân hồ Hoa Mai</p>
                  </div>
                </div>

                <button className="mt-8 w-full bg-surface-container py-3 rounded-xl font-bold">
                  <span className="material-symbols-outlined text-sm mr-2">
                    download
                  </span>
                  Tải lịch trình
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= KHÍ HẬU ================= */}
        <section className="py-24 px-4 md:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center gap-3 mb-8 border-b pb-4">
                <span className="material-symbols-outlined text-secondary text-3xl">
                  thermostat
                </span>

                <h2 className="text-2xl font-bold">Thời tiết & Khí hậu</h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  ["Mùa Xuân", "28°C", "70mm", "sunny"],
                  ["Mùa Hè", "28°C", "230mm", "rainy"],
                  ["Mùa Thu", "27°C", "210mm", "partly_cloudy_day"],
                  ["Mùa Đông", "26°C", "35mm", "ac_unit"],
                ].map(([season, temp, rain, icon]) => (
                  <div
                    key={season}
                    className="bg-surface-container-lowest p-5 rounded-2xl border shadow-sm"
                  >
                    <h3 className="font-bold text-sm mb-2">{season}</h3>

                    <div className="flex justify-between items-end">
                      <div>
                        <span className="block text-3xl font-bold text-primary">
                          {temp}
                        </span>

                        <span className="text-sm text-on-surface-variant">
                          💧 {rain}
                        </span>
                      </div>

                      <span className="material-symbols-outlined text-4xl text-primary/30">
                        {icon}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* TIỆN ÍCH */}
            <div>
              <div className="flex items-center gap-3 mb-8 border-b pb-4">
                <span className="material-symbols-outlined text-tertiary text-3xl">
                  room_service
                </span>

                <h2 className="text-2xl font-bold">Tiện ích phục vụ</h2>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  ["info", "Trung tâm thông tin"],
                  ["local_parking", "Bãi đỗ xe"],
                  ["sailing", "Bến thuyền"],
                  ["wc", "Nhà vệ sinh"],
                  ["visibility", "Tháp quan sát"],
                  ["tour", "Tour có hướng dẫn"],
                  ["medical_services", "Trạm sơ cứu"],
                ].map(([icon, name]) => (
                  <li
                    key={name}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-container-low"
                  >
                    <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">
                        {icon}
                      </span>
                    </div>

                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================= ĐỘNG VẬT ================= */}
        <section className="py-24 bg-surface px-4 md:px-16">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-primary mb-2">
              Động vật hoang dã tiêu biểu
            </h2>

            <p className="text-lg text-on-surface-variant mb-12">
              Những sinh vật quý hiếm coi rừng tràm than bùn là nhà.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  name: "Rái cá lông mũi",
                  scientific: "Lutra sumatrana",
                  icon: "water",
                  image:
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuAG79ak0Vh9YB0F0BKsAns8JD1MfPb50_mLhE1Q3UgzciGQ7U85vgX21WMI8zI9I8XPnw0yMWaWiuJtWvL_McPO-QueTdLYGR4nBkWXr0u5wwJVlRZnzmf0JbJOv7MpGQhdAXdOUGy4fzzUjKGoXG0c_meJ1p6lur2gdgTMWOFW0GO_9DjBhXPEEpHMPqbgywhLpgKIbq9tdXTSh_ASKy5xMmO6pzqpBMeegghn3yyRzXV1Po5yDJTl",
                },
                {
                  name: "Già đẫy nhỏ",
                  scientific: "Leptoptilos javanicus",
                  icon: "flutter_dash",
                  image:
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuBQdz36C0_xEelV-H9mYOAW2J9zwVZFC9anzmE_hqdYnafmncPcFTtLkoxSH1bz5o3FUAPVcKqzHQ0WLYY6Zp8hSUs0TzRPVOYU1KFHasRD33zihYWf8nFMvumZJ3NokTAKMVMVbNk5sqtUfUoGpcklIlY2kG8oyNQPvXDVF_uo4rDUpXL7-9GGXC5tY84ObIvfiYgyS0W7BETQujoKI7lBMzlj0iMgedeu8fTBaRkjLbSGmpFo8Cif",
                },
                {
                  name: "Sếu đầu đỏ",
                  scientific: "Antigone antigone",
                  icon: "stars",
                  image:
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuBdtluSrJ004HMS0DRWO-5qBSLuPOWNz5YUMu_pWbEXQRX03tDjSmEDQWOvaTZj4_87jL-0_Fo8wxgfRmubGrWsYq5EBPcySFqa5G90XNIH8_zRvU1D7rG34pEHuqR5_-FyqbX6hYzmW75dOzE6M3pM0YqAuKs_2UkXfg8siRDn2nZx5GOIWF363cDT_-1K4Pos9QihLBys9Qn7IpIcI-V8erzqaZ4Bw5dw3tQz2zTEciH8Ed4Ra7R6",
                },
                {
                  name: "Tê tê Java",
                  scientific: "Manis javanica",
                  icon: "cruelty_free",
                  image:
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuB4F4kHB1E7hTSHVKdD0Wsefb83YOwb-9F5j9JESPa-SFzcn7JRwGXZJxGtlYqG7s5nfK1Ap-HiNgKOz9QikC_Hr0eGWzLVkPq6gqCSRosGbQL8fVZTmzZEk61qW611cf__9WMWakJz8V1xbGy_tPVio-VtZ8DE6xGZIKKQCAzI-gRjapTY8bdz4CxSilVq-6ZsvC5hTeNl1XbDzMbQY9vPXNIP9ld8jDS1dwTeyzlwHwj8VNg7vT6o",
                },
              ].map(({ name, scientific, icon, image }) => (
                <div
                  key={name}
                  className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border"
                >
                  <div className="h-48 bg-surface-variant overflow-hidden">
                    <img
                      src={image}
                      alt={name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold mb-1">{name}</h3>

                    <p className="text-sm italic text-on-surface-variant mb-4">
                      {scientific}
                    </p>

                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary-container rounded-full text-xs font-semibold">
                      <span className="material-symbols-outlined text-[14px]">
                        {icon}
                      </span>
                      Động vật
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="py-24 px-4 md:px-16 bg-primary text-on-primary">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              Lên kế hoạch cho chuyến đi?
            </h2>

            <p className="text-lg opacity-90 mb-10">
              Trải nghiệm thiên nhiên hoang dã và góp phần vào công tác bảo tồn
              Vườn quốc gia U Minh Thượng.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary px-8 py-4 rounded-full font-bold">
                <span className="material-symbols-outlined mr-2 align-middle">
                  confirmation_number
                </span>
                Đặt vé ngay
              </button>

              {/* ⭐ ĐI NGAY → WETLAND MAP */}
              <Link
                to="/wetland-map"
                className="bg-transparent border-2 border-on-primary text-on-primary px-8 py-4 rounded-full font-label-caps text-label-caps hover:bg-on-primary/10 hover:scale-102 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined">directions</span>
                Đi ngay
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="w-full py-16 px-4 md:px-16 bg-on-secondary-fixed-variant text-white">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          <div>
            <span className="text-2xl font-bold">WildEco Reserve</span>

            <p className="mt-4 opacity-80">
              © 2024 WildEco Reserve. Bảo tồn vì tương lai xanh.
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            <Link to="/about">Về chúng tôi</Link>
            <Link to="/privacy">Chính sách bảo mật</Link>
            <Link to="/terms">Điều khoản sử dụng</Link>
            <Link to="/contact">Liên hệ</Link>
            <Link to="/guide">Hướng dẫn tham quan</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
