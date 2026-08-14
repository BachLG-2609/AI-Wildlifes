import { useRef } from "react";
import { Link } from "react-router-dom";

export default function WetlandPage() {
  const scrollRef = useRef(null);

  const scrollCards = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -380 : 380,
      behavior: "smooth",
    });
  };

  const animals = [
    {
      name: "Sếu đầu đỏ",
      type: "Chim",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCzpyW_1VOb02hf-VowTFvoUU9amL-FY4WDHhrhrgLH7SuoA9fdMqQIYmZoH5vzjkLyCjKT4nwXnw3HIHU9BSJ08YwXnZnrKm41nttGs6h2OhWtj2bA4Fd-MAon1IvECmW7He5Ywzfi3aHdI9_hExABSTRhnZcMfXX1V61IHSihr2liRl3xoF1weQ5F1Fatr8rXXbuIbfYZ66yN0SqfoEBMgqlSVDaQac0V3vKZ10x4DquO42PPXh4y",
      description:
        "Biểu tượng của VQG Tràm Chim, loài chim nước lớn nhất biết bay. Chúng nổi bật với phần đầu hói màu đỏ rực và điệu múa giao hoan tuyệt đẹp.",
    },
    {
      name: "Rái cá lông mượt",
      type: "Thú",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuByqoacEotTflcX4G-QmBV04GxJTOPY3MthnTexvv8-s7vZadpbc9p7ttHo7w54EaTKpyqryLDLtTe8h_71Ssc_0a_vc5IH6GumzFmj6XHN6eQ1-iakrxo57zjBmI0QFDu3DZAnWTy65KjMWTAaK2IIgpBQMi3B1I6ZAzglP-bK-09WwMCUHtGn4ZyBNDbrS0z52lu7Dp4OtpJ4SKsvoggZMem6QcfCVDbKAg9Os3PejMZypUkgzLc6",
      description:
        "Sinh vật nhanh nhẹn, tinh nghịch của các dòng kênh rạch U Minh. Bộ lông đặc biệt giúp chúng không bị ướt khi lặn ngụp bắt cá.",
    },
    {
      name: "Cá sấu xiêm",
      type: "Bò sát",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBGoyQSwvWLNqOk2a-o4eB5ha1cHyFPJ2U5qn18CAmQl9eCFn3qfmEdYyfxDcRRoiXw505nac9nCtRmNGgaqwKhKi8D7DMs6FC6smWu3LjjYsDadngVns3_2YgWVAw6UQeiV_v517nckCW20QSed6SGHfafGrvMtK_fm-Z2NV1Qn__GifHfsMWnE-ae-jzgL6ShWD_d-zBOrDhWWfgY63Dfob5w5Bbd1qvRWN8pqfEBpXg65UyQSXHb",
      description:
        "Kẻ săn mồi đỉnh cao, trầm lặng ẩn mình dưới làn nước đục. Chúng đóng vai trò quan trọng trong việc cân bằng chuỗi thức ăn vùng đầm lầy.",
    },
  ];

  return (
    <div className="bg-background text-on-background antialiased">
      {/* HERO */}
      <section className="relative w-full h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAtq8Z9k2_q24fkpvCdWmjkZy4jybWkIAt7eorIJRREeHpasalvqrsKDB6vx4bWP8g0YtbjOWU0QM6V9dyM9rOGrdo4UN3oF3BooWStjDu3waNOfk040sw5vaipnrcq9f0ITIbV_VC3czz1eHSpzjDZg9iO2WbBKVOibJFSJzbAy9pBAMsPQ2Jt25i4998furWBowX-weqRJ91fjH4hDznxutaIUBSnY7sJaNhQA2G7KQsHywh4gNYr')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-surface" />

        <div className="relative z-10 text-center px-4 md:px-16 max-w-7xl mx-auto mt-20">
          <span className="text-xs font-semibold tracking-[0.1em] text-tertiary bg-tertiary-fixed/80 backdrop-blur-md px-4 py-1.5 rounded-full inline-block mb-6 uppercase border border-tertiary-fixed-dim/50">
            Hệ sinh thái
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold text-on-surface mb-6">
            Vùng Đất Ngập Nước
          </h1>

          <p className="text-lg leading-relaxed text-on-surface-variant max-w-2xl mx-auto backdrop-blur-sm bg-surface/20 p-4 rounded-xl">
            Nơi giao thoa giữa đất và nước, tạo nên một môi trường sống phong
            phú, đa dạng sinh học bậc nhất. Khám phá những khu rừng tràm ngập
            nước bí ẩn và thế giới hoang dã độc đáo của Việt Nam.
          </p>
        </div>
      </section>

      {/* ĐẶC ĐIỂM */}
      <section className="max-w-7xl mx-auto px-4 md:px-16 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* LEFT */}
          <div className="md:col-span-2 bg-surface-container-low rounded-xl p-8 relative overflow-hidden shadow-sm border border-outline-variant/30">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-tertiary-fixed-dim/20 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-tertiary text-3xl">
                  water_drop
                </span>

                <h2 className="text-2xl font-bold text-on-surface">
                  Đặc điểm sinh thái
                </h2>
              </div>

              <p className="text-base leading-relaxed text-on-surface-variant mb-4">
                Vùng đất ngập nước là những khu vực mà nước đóng vai trò chủ đạo
                trong việc kiểm soát môi trường sống và sinh vật có liên quan.
                Chúng bao gồm các vùng đầm lầy, than bùn, vùng ngập nước tự
                nhiên hoặc nhân tạo.
              </p>

              <p className="text-base leading-relaxed text-on-surface-variant">
                Đây là nơi cư trú của hàng ngàn loài động thực vật thủy sinh,
                đóng vai trò như những "lá phổi xanh" điều hòa khí hậu, lọc nước
                và chống ngập lụt hiệu quả. Hệ thực vật tiêu biểu thường là rừng
                tràm, đước, phi lao, và các thảm thực vật nổi.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="bg-secondary-fixed/50 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider text-on-secondary-container flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">eco</span>
                  Đa dạng sinh học
                </div>

                <div className="bg-tertiary-fixed/50 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider text-on-tertiary-container flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">
                    filter_alt
                  </span>
                  Lọc nước tự nhiên
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="bg-primary-container rounded-xl p-8 text-on-primary-container flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-primary-fixed/10 rounded-tl-full blur-xl" />

            <h3 className="text-2xl font-bold mb-6 relative z-10 text-primary-fixed">
              Các Vườn Quốc Gia Tiêu Biểu
            </h3>

            <ul className="space-y-4 relative z-10 flex-grow">
              <li>
                <Link
                  to="/wetland/u-minh-thuong"
                  className="flex items-center gap-3 text-base hover:translate-x-2 transition-transform"
                >
                  <span className="material-symbols-outlined text-primary-fixed">
                    location_on
                  </span>

                  <span>VQG U Minh Thượng</span>
                </Link>
              </li>

              <li className="flex items-center gap-3 text-base hover:translate-x-2 transition-transform cursor-pointer">
                <span className="material-symbols-outlined text-primary-fixed">
                  location_on
                </span>

                <span>VQG U Minh Hạ</span>
              </li>

              <li className="flex items-center gap-3 text-base hover:translate-x-2 transition-transform cursor-pointer">
                <span className="material-symbols-outlined text-primary-fixed">
                  location_on
                </span>

                <span>VQG Xuân Thủy</span>
              </li>

              <li className="flex items-center gap-3 text-base hover:translate-x-2 transition-transform cursor-pointer">
                <span className="material-symbols-outlined text-primary-fixed">
                  location_on
                </span>

                <span>VQG Tràm Chim</span>
              </li>
            </ul>

            <button className="mt-8 text-xs font-semibold tracking-wider bg-primary-fixed text-on-primary-fixed px-6 py-3 rounded-full hover:bg-inverse-primary transition-colors w-full relative z-10">
              XEM BẢN ĐỒ PHÂN BỐ
            </button>
          </div>
        </div>
      </section>

      {/* ANIMALS */}
      <section className="max-w-7xl mx-auto px-4 md:px-16 pb-24">
        <div className="mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-bold text-on-surface mb-2">
              5 Loài Động Vật Quý Hiếm
            </h2>

            <p className="text-base text-on-surface-variant">
              Những cư dân đặc biệt đang cần được bảo vệ khẩn cấp tại các vùng
              đất ngập nước.
            </p>
          </div>

          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scrollCards("left")}
              className="w-10 h-10 rounded-full border border-outline flex items-center justify-center text-on-surface hover:bg-surface-container-highest transition-colors"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>

            <button
              onClick={() => scrollCards("right")}
              className="w-10 h-10 rounded-full border border-outline flex items-center justify-center text-on-surface hover:bg-surface-container-highest transition-colors"
            >
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto pb-8 gap-6 snap-x snap-mandatory hide-scrollbar"
        >
          {animals.map((animal) => (
            <div
              key={animal.name}
              className="min-w-[300px] md:min-w-[350px] bg-surface rounded-xl overflow-hidden shadow-sm border border-surface-variant snap-start group hover:shadow-md transition-all duration-300 flex-shrink-0"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src={animal.image}
                  alt={animal.name}
                />

                <div className="absolute top-4 left-4 bg-tertiary-fixed/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-on-tertiary-container shadow-sm border border-tertiary-fixed/50">
                  {animal.type}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">
                  {animal.name}
                </h3>

                <p className="text-base leading-relaxed text-on-surface-variant mb-4 line-clamp-3">
                  {animal.description}
                </p>

                <Link
                  to={`/explore?animal=${encodeURIComponent(animal.name)}`}
                  className="text-xs font-bold tracking-wider text-secondary flex items-center gap-1 hover:text-primary transition-colors uppercase"
                >
                  Tìm hiểu thêm
                  <span className="material-symbols-outlined text-base">
                    arrow_outward
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
