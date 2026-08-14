import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA4aqJ9RCHsDdeWbHn909r78AxXJb0a_VwswsgQC9Wl2V-dDOArttTMacq27HQAd9YWqDJlLpHNgGLD5GeA-aJ2x0Y4beQ7BCVFUuCTS1MlEDB42gjfAOYsqNZ-s_BFY-xoYeuWbOf4ox12b3VpwAd6GjlfKl9UHQYE8Vz5sM8EFaRVMCtmCGEV3PgSIY3WJgE-PFOuP5wWSu9ON8NRbRf-W3aRruWDPKeKJH4DAtOrWhnloPTzQag0heLM7GJ1GbWLuIkQrquhtRk";

const conservationAreas = [
  {
    id: 1,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCVfjl4m-prCC6bhjGVSWjcswlE_CuB4-KsTSE3Skq2eXPrDU8qGvnaozbDRgK_H8YEtN1Z6Kmn9msRM64YR-ap2vdaSJfXSJQjzw7ZQqsxWN63bzC9zVZfJOlUK44smayOYTfz_dvARinOLG7bmVkp_q10WlsNLkqhphibhmXzO2R16g69WuNrQwB2mk3scgs_RSHjE_HDVIX7PbaC0jlVOAS_nnbvY6lht2RCAPV5ubg4n5W4jEmUlN2nFC7HljDQXiAduCsFMVk",
    badge: "Hệ sinh thái rừng nhiệt đới",
    title: "Thung Lũng Đại Ngàn",
    desc: "Ngôi nhà của những loài linh trưởng quý hiếm và thảm thực vật nghìn năm tuổi.",
    ecosystemType: "Hệ sinh thái rừng nhiệt đới",
    path: "/explore/tropical-forest",
  },

  {
    id: 2,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB1fLVXJNUxwtZr3LglPMOCNioXtP_4gqpKGzJKeFhWSLmFioltuU8B_y6I1N8fOD2tjowgKulZ4_B2EqhwFIKqXIQ1iy-ncK3mr7QVibfULlmEmfhd2ONDqgHMAe5wlhpmedZ95eLodcmSbtfTdxBoNfi_IIthc-egzupeBv08vujzHk0GZYKHQ5sRfDwh4p2_ccWJRibSHZeAs2VtXuAbOoYQL_pdC3UPm64xCbJE79Zb8AxHYrP5iJTDO8IsENfeoG51IiEcCuQ",
    badge: "Vùng Đất Ngập Nước",
    title: "Vùng Đất Ngập Nước",
    desc: "Điểm dừng chân của hàng ngàn loài chim di cư.",
    ecosystemType: "Vùng Đất Ngập Nước",
    path: "/explore/wetland",
  },

  {
    id: 3,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBHoGL37B0-o6Ofv4-34V1VFNDmIUF_EAxAozioskzviIxTDb-ptPH4tWSnN77zgc49uVGm9vwriydDYv_wny-087_1pjrInP3uj8WfU9EaPTgDhcSQtMRJR0seNkH3GCZsbkZa12Mto5KA_CWLzTDJjrX28vGNQAvkNZlU8j4A3-FULeMKw90b4f_dLoUYf-BKWzR9Z9TpMLsa1mhJORDl7iNhQlbe4hpKmw_OC-Pu_sZPiSVfac1MfCae0hl_LAvzSDzA8NjSRK8",
    badge: "Thảo Nguyên Vàng",
    title: "Thảo Nguyên Vàng",
    desc: "Nơi những loài động vật lớn tự do sải bước.",
    ecosystemType: "Thảo Nguyên Vàng",
    path: "/explore/golden-grassland",
  },
];

const experiences = [
  {
    icon: "tour",
    bgColor: "bg-primary-fixed",
    iconColor: "text-primary",
    title: "Tour Safari Đêm",
    desc: "Khám phá đời sống bí ẩn của các loài thú ăn đêm dưới ánh đèn chuyên dụng và sự dẫn dắt của chuyên gia.",
  },
  {
    icon: "cc_attribution",
    bgColor: "bg-secondary-container",
    iconColor: "text-secondary",
    title: "Trung Tâm Giáo Dục",
    desc: "Tham gia các khóa học ngắn hạn về bảo tồn thiên nhiên và thực hành bảo vệ động thực vật hoang dã.",
  },
  {
    icon: "nature_people",
    bgColor: "bg-tertiary-fixed",
    iconColor: "text-tertiary",
    title: "Tình Nguyện Viên",
    desc: "Đóng góp sức mình vào các dự án trồng rừng và chăm sóc động vật được cứu hộ tại WildEco Reserve.",
  },
];

const stats = [
  { value: "500+", label: "Loài Động Vật" },
  { value: "12k", label: "Hecta Rừng" },
  { value: "150+", label: "Chuyên Gia" },
  { value: "1M+", label: "Cây Đã Trồng" },
];

export default function HomePage() {
  const heroImageRef = useRef(null);

  // Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      if (heroImageRef.current) {
        heroImageRef.current.style.transform = `translateY(${window.pageYOffset * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* ─── Hero Section ─── */}
      <header className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <div
          ref={heroImageRef}
          className="absolute inset-0 bg-cover bg-center transition-none"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span
            className="text-primary-fixed tracking-[0.2em] mb-4 block animate-fade-in uppercase"
            style={{
              fontFamily: "Work Sans",
              fontSize: "12px",
              fontWeight: "600",
              letterSpacing: "0.2em",
            }}
          >
            CHÀO MỪNG ĐẾN VỚI THIÊN NHIÊN HOANG DÃ
          </span>
          <h1
            className="text-white mb-8"
            style={{
              fontFamily: "Plus Jakarta Sans",
              fontSize: "clamp(36px, 6vw, 56px)",
              fontWeight: "800",
              lineHeight: "1.1",
            }}
          >
            Khám phá Kỳ quan Thiên nhiên
          </h1>
          <p
            className="text-white/90 mb-10 max-w-2xl mx-auto"
            style={{ fontSize: "18px", lineHeight: "1.6" }}
          >
            WildEco Reserve mang đến trải nghiệm bảo tồn sống động nhất hành
            tinh. Hành trình tìm lại sự kết nối giữa con người và đa dạng sinh
            học rừng rậm.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              className="w-full sm:w-auto bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl"
            >
              Đặt vé ngay
            </Link>
            <Link
              to="/explore/tropical-forest"
              className="w-full sm:w-auto glass-effect border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
            >
              Tìm hiểu thêm
            </Link>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <span className="material-symbols-outlined text-4xl">
            expand_more
          </span>
        </div>
      </header>

      {/* ─── Conservation Areas (Bento Grid) ─── */}
      <section className="py-section-gap px-4 md:px-16 max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="max-w-xl">
            <h2
              className="text-primary mb-4"
              style={{
                fontFamily: "Plus Jakarta Sans",
                fontSize: "32px",
                fontWeight: "700",
                lineHeight: "1.3",
              }}
            >
              Các Khu Vực Bảo Tồn Nổi Bật
            </h2>
            <p
              className="text-on-surface-variant"
              style={{ fontSize: "18px", lineHeight: "1.6" }}
            >
              Hệ sinh thái WildEco được chia thành 4 phân khu đặc trưng, nơi mỗi
              bước chân đều mở ra một thế giới kỳ vĩ khác nhau.
            </p>
          </div>
          <Link
            to="/explore/tropical-forest"
            className="font-bold text-primary flex items-center gap-2 hover:underline"
          >
            Xem tất cả Khám Phá
            <span className="material-symbols-outlined">arrow_right_alt</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:h-[800px]">
          {/* Large Card */}
          <Link
            to={conservationAreas[0].path}
            className="md:col-span-7 relative group overflow-hidden rounded-3xl cursor-pointer block"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{
                backgroundImage: `url('${conservationAreas[0].image}')`,
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 p-8 w-full">
              <span className="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full mb-3 inline-block">
                {conservationAreas[0].badge}
              </span>

              <h3
                className="font-bold text-white mb-2"
                style={{ fontSize: "32px" }}
              >
                {conservationAreas[0].title}
              </h3>

              <p
                className="text-white/80 max-w-md"
                style={{ fontSize: "16px" }}
              >
                {conservationAreas[0].desc}
              </p>
            </div>
          </Link>

          {/* Small Cards Column */}
          <div className="md:col-span-5 grid grid-rows-2 gap-6">
            {conservationAreas.slice(1).map((area) => (
              <Link
                key={area.id}
                to={area.path}
                className="relative group overflow-hidden rounded-3xl cursor-pointer block"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${area.image}')`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 p-6">
                  {area.badge && (
                    <span className="inline-block mb-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs">
                      {area.badge}
                    </span>
                  )}

                  <h3
                    className="font-bold text-white mb-1"
                    style={{ fontSize: "24px" }}
                  >
                    {area.title}
                  </h3>

                  <p className="text-white/80 text-sm">{area.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Experience Cards ─── */}
      <section className="bg-surface-container py-section-gap">
        <div className="px-4 md:px-16 max-w-container-max mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-primary"
              style={{
                fontFamily: "Plus Jakarta Sans",
                fontSize: "32px",
                fontWeight: "700",
              }}
            >
              Trải Nghiệm Tại WildEco
            </h2>
            <div className="h-1 w-24 bg-primary mx-auto mt-4 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className="bg-surface-bright p-8 rounded-3xl shadow-sm border border-outline-variant/30 hover:-translate-y-2 transition-transform duration-300"
              >
                <div
                  className={`w-16 h-16 ${exp.bgColor} rounded-2xl flex items-center justify-center mb-6`}
                >
                  <span
                    className={`material-symbols-outlined ${exp.iconColor} text-3xl`}
                  >
                    {exp.icon}
                  </span>
                </div>
                <h4
                  className="font-bold text-on-surface mb-4"
                  style={{ fontSize: "24px" }}
                >
                  {exp.title}
                </h4>
                <p
                  className="text-on-surface-variant mb-6"
                  style={{ fontSize: "16px" }}
                >
                  {exp.desc}
                </p>
                <a
                  href="#"
                  className="text-primary font-bold flex items-center gap-1 group"
                >
                  Chi tiết{" "}
                  <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                    chevron_right
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Stats Section ─── */}
      <section className="py-section-gap relative overflow-hidden bg-primary text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 asymmetric-shape -translate-y-1/2 translate-x-1/4" />
        <div className="px-4 md:px-16 max-w-container-max mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <div
                  className="mb-2 font-extrabold"
                  style={{
                    fontSize: "clamp(36px, 5vw, 56px)",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.1",
                  }}
                >
                  {stat.value}
                </div>
                <p
                  className="opacity-80 uppercase tracking-widest"
                  style={{
                    fontFamily: "Work Sans",
                    fontSize: "12px",
                    fontWeight: "600",
                    letterSpacing: "0.1em",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
