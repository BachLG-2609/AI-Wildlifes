import { Link } from "react-router-dom";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA_vtROLFoeqAoBSb6lqy5Qzc92_Dc4DXuj6pAGT76kecQz5NmoCL1WTWH06hr1cmfGxkF7sgtSDJpIWU6upzUPsz-X_zW-utGzRRj3Gbyfhx9ZWi4vR1WBrBhx06g-ISmPuFrZX0D5oYQll_RzRDTdPB-BRlgmF8JbdgbNam4j4rt5_-IXZhpPzEzp6RQo2srb7jg7Ppx7CrPDfkx_yb9-70e8hvAfNrnGqAK2afEDE1g5qiIcjldYPWaDpK8mOUHVFg";

const LANDSCAPE_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDLaAfu7spsjxVi2frVMUpabcGYUTQOvFiXdT5vPjsXCKLAL8eHOtv3XaBcx8FiOpFScoTt7zNRJznzyuiwD8mANBs-1gc909xu_zo4XGgOPW3kSjvnHR1ON-qbewolGt49w7_ilfHa2XC6Nx3V2_GyOYm_7ZzTiRzNcpU3sliL4XdsduYr6oBPszS19dT4Okm8kFV2bOAWRC1bjjG0UQax1uyR2WBu6MibjBdrWE13ARmfXW5LgKvaaZmjY6RZPu-jSA";

const MAP_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCIoQubrPrnB7B-v0q3TYKypJGu16JEq783-pjwoZMlsxfS_M_LugF-AZr6ofOIiEL1LzME9ge746dHeqH3torHY0yLa6zTLJ26yhC2f09TT2clyx8Epis6HgxR3i75-oAdSMF9iVDJs0sAYvUymW0FYQYsmy91JBjtUnkKeuhcZGUG3u2wzF2kbOgZC2yxhOrol1jNWaKeSCLJ9d5u-OABZ46nBsZFlQKlMv_o9HiYFc_wF4PtarecuCDbrRhMkRfJ9w";

const animals = [
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDicRA3eALU-jQbioD_5uXvgcVRlsOUQ8eORbabiqy0psJL_REnWg07Mtj7wfrjFf8nTBPtmhCAVRU4yABAGSst8JR2UaYXLKRFKr7JR7G7gc0dCuMovE3uqpmM4jIu_Y7beEpMw3JAQvnuJ7JvJMxta2Y7jCp12vxNkIS7wj0x3CyXEyi_crEZjPhXBirOoSg1b5c2umckrZgHivFnndMt0x-PgqLCYqMD-Pkcg8-MmOn72dqH3TuF",
    badge: "Đặc hữu",
    title: "Voọc Mông Trắng",
    description:
      "(Delacour's Langur) Loài linh trưởng vô cùng quý hiếm và là biểu tượng của Vườn quốc gia Cúc Phương. Chúng đang đứng trước nguy cơ tuyệt chủng và được bảo vệ nghiêm ngặt.",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuALAYXfdhxTSYlLwCLvV9GgEya0HXY8MmxZzo3U9p28Yy863ofVxvQY8G0acWn8AGRUyAB3xTIjh-3wUgfP9eoSgi0_FRpvNgzalONpZFlF8xHIgoGqhxQl94untzuijDUFzU9O_0wvixbYZs9iwMR1rUzekqgtKOMtBhDApGl5p7yyjsIoqa6-d0lZ-QMv1s8B5ZAbVPOZwK3MqHEdpVkf5QcjBPBUwsJXIalN6-gqtqsDi1nvYETL",
    badge: "Đa dạng",
    title: "Mùa Bướm Rừng",
    description:
      "Vào khoảng tháng 4 đến tháng 5, Cúc Phương như biến thành một bức tranh cổ tích với hàng triệu chú bướm đủ màu sắc bay rợp trời, tạo nên khung cảnh tráng lệ.",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDTGLKp59NJd7X3MkJoVMElqW1hhodCxFtnkwTeRlD7Dz3_jahlhusb6dt8422UfWJZKrU9aFCPqug7n4uYaxnKGU3Z8xrunl742YKT0sflx075mULDDXf2SamjElGBOMDcoli0atHswAk5AB6ewqAXkxoVvZhLN1hH6gIb09Oj_1ghg_0M_478Xs85VCv45qXLFQT_dlPDDHONN3nnBPhktyGR08O3oZsp3qU3JVCQe2gnnEqduSyE",
    badge: "Cứu hộ",
    title: "Rùa Hoang Dã",
    description:
      "Trung tâm bảo tồn Rùa Cúc Phương là nơi chăm sóc và phục hồi nhân phẩm cho nhiều loài rùa quý hiếm được cứu hộ từ các vụ buôn bán trái phép, trước khi thả chúng về tự nhiên.",
  },
];

const seasons = [
  {
    icon: "local_florist",
    title: "Mùa Xuân",
    temperature: "23°C",
    rainfall: "90mm",
    description: "Mùa bướm nở rộ, thời tiết mát mẻ.",
    recommended: true,
    iconClass: "bg-primary-container text-on-primary-container",
  },
  {
    icon: "light_mode",
    title: "Mùa Hè",
    temperature: "28°C",
    rainfall: "220mm",
    description: "Rừng xanh tốt, thích hợp ngắm động vật đêm.",
    recommended: false,
    iconClass: "bg-secondary-container text-on-secondary-container",
  },
  {
    icon: "energy_savings_leaf",
    title: "Mùa Thu",
    temperature: "25°C",
    rainfall: "150mm",
    description: "Trời trong xanh, se lạnh, rất đẹp để trekking.",
    recommended: true,
    iconClass: "bg-tertiary-container text-on-tertiary-container",
  },
  {
    icon: "ac_unit",
    title: "Mùa Đông",
    temperature: "18°C",
    rainfall: "35mm",
    description: "Ít vắt, khô ráo, lý tưởng để cắm trại.",
    recommended: true,
    iconClass: "bg-surface-container-high text-on-surface",
  },
];

const facilities = [
  { icon: "info", title: "Trung tâm thông tin" },
  { icon: "local_parking", title: "Bãi đỗ xe" },
  { icon: "camping", title: "Khu cắm trại" },
  { icon: "restaurant", title: "Nhà hàng" },
  { icon: "wc", title: "Nhà vệ sinh" },
  { icon: "tour", title: "Tour có hướng dẫn" },
  { icon: "medical_services", title: "Trạm sơ cứu" },
];

export default function CucPhuongPage() {
  return (
    <div className="bg-background text-on-background overflow-x-hidden">
      {/* HERO */}
      <header className="relative w-full h-screen min-h-[600px] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url('${HERO_IMAGE}')`,
            }}
          />

          <div className="absolute inset-0 bg-on-background/40" />
        </div>

        <div className="relative z-10 text-center px-4 md:px-16 max-w-4xl mx-auto">
          <span className="inline-block px-4 py-2 bg-primary-container text-on-primary-container rounded-full text-xs font-semibold tracking-widest mb-6 backdrop-blur-md bg-opacity-70">
            KHÁM PHÁ THIÊN NHIÊN
          </span>

          <h1
            className="text-white mb-6 drop-shadow-lg"
            style={{
              fontFamily: "Plus Jakarta Sans",
              fontSize: "clamp(36px, 6vw, 56px)",
              fontWeight: "800",
              lineHeight: "1.1",
            }}
          >
            Vườn quốc gia Cúc Phương
          </h1>

          <p className="text-lg text-white/90 max-w-2xl mx-auto drop-shadow-md leading-relaxed">
            Cúc Phương là vườn quốc gia đầu tiên tại Việt Nam, một kho báu đa
            dạng sinh học nằm giữa lòng dãy núi đá vôi kỳ vĩ.
          </p>
        </div>
      </header>

      {/* INTRODUCTION */}
      <section className="py-section-gap px-4 md:px-16 max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2
              className="text-primary"
              style={{
                fontFamily: "Plus Jakarta Sans",
                fontSize: "32px",
                fontWeight: "700",
              }}
            >
              Lịch sử & Cảnh quan
            </h2>

            <p className="text-on-surface-variant leading-relaxed">
              Được thành lập vào năm 1962, Cúc Phương không chỉ là vườn quốc gia
              lâu đời nhất mà còn là một trong những khu vực bảo tồn quan trọng
              nhất của Việt Nam. Trải rộng trên ba tỉnh Ninh Bình, Hòa Bình và
              Thanh Hóa, nơi đây mang đến một bức tranh thiên nhiên tuyệt đẹp
              với những khu rừng nguyên sinh rậm rạp, hệ thống hang động đá vôi
              kỳ bí và những dòng suối trong vắt.
            </p>

            <p className="text-on-surface-variant leading-relaxed">
              Hệ sinh thái đa dạng của Cúc Phương là nơi sinh sống của hàng ngàn
              loài thực vật và động vật, trong đó có nhiều loài quý hiếm được
              ghi vào Sách Đỏ. Khám phá Cúc Phương là hành trình trở về với
              thiên nhiên hoang sơ, tận hưởng không khí trong lành và tìm hiểu
              về giá trị to lớn của việc bảo tồn môi trường.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border border-outline-variant/30">
            <img
              src={LANDSCAPE_IMAGE}
              alt="Cảnh quan Cúc Phương"
              className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="py-section-gap px-4 md:px-16 max-w-container-max mx-auto bg-surface">
        <div className="mb-12 text-center">
          <h2
            className="text-primary"
            style={{
              fontFamily: "Plus Jakarta Sans",
              fontSize: "32px",
              fontWeight: "700",
            }}
          >
            Bản đồ tham quan & Hành trình gợi ý
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="w-full lg:w-2/3 rounded-2xl overflow-hidden shadow-lg border border-outline-variant/30">
            <img
              src={MAP_IMAGE}
              alt="Bản đồ tham quan Vườn quốc gia Cúc Phương"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="w-full lg:w-1/3 bg-surface-container-low p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
            <h3 className="text-xl font-bold text-on-surface mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                route
              </span>
              Lộ trình gợi ý
            </h3>

            <p className="text-on-surface-variant leading-relaxed">
              <strong>Lộ trình tối ưu:</strong> Xuất phát từ Cổng chính → Trung
              tâm du khách → Khám phá Động Người Xưa → Chiêm ngưỡng Cây Chò ngàn
              năm → Tham quan Bản Mường → Kết thúc hành trình trở về cổng vườn.
            </p>
          </div>
        </div>
      </section>

      {/* CLIMATE */}
      <section className="py-section-gap px-4 md:px-16 bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-primary mb-4"
              style={{
                fontFamily: "Plus Jakarta Sans",
                fontSize: "32px",
                fontWeight: "700",
              }}
            >
              Khí hậu & Thời tiết
            </h2>

            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg leading-relaxed">
              Cúc Phương mang đặc trưng của khí hậu nhiệt đới gió mùa, mỗi mùa
              đều có vẻ đẹp riêng, nhưng mùa xuân và mùa thu là thời điểm lý
              tưởng nhất để tham quan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {seasons.map((season) => (
              <div
                key={season.title}
                className="bg-surface rounded-xl p-6 shadow-sm border border-outline-variant/20 relative overflow-hidden group hover:shadow-md transition-shadow"
              >
                {season.recommended && (
                  <div className="absolute top-0 right-0 p-2">
                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-primary text-on-primary">
                      Khuyên đến
                    </span>
                  </div>
                )}

                <div
                  className={`w-12 h-12 ${season.iconClass} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <span className="material-symbols-outlined">
                    {season.icon}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-on-surface mb-2">
                  {season.title}
                </h3>

                <ul className="space-y-2 text-on-surface-variant">
                  <li className="flex justify-between">
                    <span>Nhiệt độ:</span>
                    <span className="font-semibold text-primary">
                      {season.temperature}
                    </span>
                  </li>

                  <li className="flex justify-between">
                    <span>Lượng mưa:</span>
                    <span className="font-semibold">{season.rainfall}</span>
                  </li>
                </ul>

                <p className="mt-4 text-sm text-outline">
                  {season.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="py-section-gap px-4 md:px-16 bg-surface max-w-container-max mx-auto">
        <h2
          className="text-primary mb-10 text-center"
          style={{
            fontFamily: "Plus Jakarta Sans",
            fontSize: "32px",
            fontWeight: "700",
          }}
        >
          Tiện ích phục vụ
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {facilities.map((facility) => (
            <div
              key={facility.title}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                <span className="material-symbols-outlined text-3xl">
                  {facility.icon}
                </span>
              </div>

              <span className="text-on-surface font-semibold">
                {facility.title}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ANIMALS */}
      <section className="py-section-gap px-4 md:px-16 bg-surface-container-low">
        <div className="max-w-container-max mx-auto">
          <div className="mb-12">
            <h2
              className="text-primary mb-4"
              style={{
                fontFamily: "Plus Jakarta Sans",
                fontSize: "32px",
                fontWeight: "700",
              }}
            >
              Thế giới động vật hoang dã
            </h2>

            <p className="text-lg text-on-surface-variant max-w-3xl leading-relaxed">
              Cúc Phương tự hào là ngôi nhà của nhiều loài động vật quý hiếm,
              nổi bật là các chương trình cứu hộ linh trưởng và rùa. Hãy cùng
              chiêm ngưỡng những cư dân đặc biệt của khu rừng nhiệt đới này.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {animals.map((animal) => (
              <div
                key={animal.title}
                className="bg-surface rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={animal.image}
                    alt={animal.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold mb-3">
                    {animal.badge}
                  </span>

                  <h3 className="text-xl font-bold text-on-surface mb-2">
                    {animal.title}
                  </h3>

                  <p className="text-on-surface-variant leading-relaxed">
                    {animal.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-section-gap px-4 md:px-16 bg-primary text-on-primary relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2
            className="mb-6"
            style={{
              fontFamily: "Plus Jakarta Sans",
              fontSize: "clamp(36px, 6vw, 56px)",
              fontWeight: "800",
              lineHeight: "1.1",
            }}
          >
            Sẵn sàng cho chuyến phiêu lưu?
          </h2>

          <p className="text-lg mb-10 text-on-primary-container opacity-90 leading-relaxed">
            Hãy lên kế hoạch khám phá vẻ đẹp kỳ thú của Vườn quốc gia Cúc Phương
            ngay hôm nay. Hàng ngàn điều kỳ diệu của thiên nhiên đang chờ đón
            bạn.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center justify-center bg-surface text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-surface-variant hover:scale-105 transition-all duration-300 shadow-lg w-full sm:w-auto"
            >
              Đặt vé ngay
              <span className="material-symbols-outlined ml-2">
                arrow_forward
              </span>
            </Link>

            <Link
              to="/tropical-map"
              className="inline-flex items-center justify-center bg-transparent border-2 border-surface text-on-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-on-primary/10 hover:scale-105 transition-all duration-300 shadow-lg w-full sm:w-auto"
            >
              <span className="material-symbols-outlined mr-2">
                location_on
              </span>
              Đi ngay
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full py-16 px-4 md:px-16 flex flex-col md:flex-row justify-between gap-6 bg-on-secondary-fixed-variant">
        <div className="flex flex-col gap-4 max-w-sm">
          <span className="text-xl font-bold text-primary-fixed">
            WildEco Reserve
          </span>

          <p className="text-surface-bright opacity-80">
            © 2024 WildEco Reserve. Bảo tồn vì tương lai xanh.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-16">
          <div className="flex flex-col gap-3">
            <a
              href="#"
              className="text-surface-variant/80 hover:text-primary-fixed transition-colors"
            >
              Về chúng tôi
            </a>

            <a
              href="#"
              className="text-surface-variant/80 hover:text-primary-fixed transition-colors"
            >
              Chính sách bảo mật
            </a>

            <a
              href="#"
              className="text-surface-variant/80 hover:text-primary-fixed transition-colors"
            >
              Điều khoản sử dụng
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href="#"
              className="text-surface-variant/80 hover:text-primary-fixed transition-colors"
            >
              Liên hệ
            </a>

            <a
              href="#"
              className="text-surface-variant/80 hover:text-primary-fixed transition-colors"
            >
              Hướng dẫn tham quan
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
