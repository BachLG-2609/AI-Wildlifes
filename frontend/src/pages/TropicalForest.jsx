import { Link } from "react-router-dom";

const nationalParks = [
  {
    name: "Cúc Phương",
    path: "/explore/tropical-forest/cuc-phuong",
  },
  {
    name: "Phong Nha - Kẻ Bàng",
    path: "/explore/tropical-forest/phong-nha-ke-bang",
  },
  {
    name: "Ba Bể",
    path: "/explore/tropical-forest/ba-be",
  },
  {
    name: "Ba Vì",
    path: "/explore/tropical-forest/ba-vi",
  },
  {
    name: "Tam Đảo",
    path: "/explore/tropical-forest/tam-dao",
  },
  {
    name: "Cát Tiên",
    path: "/explore/tropical-forest/cat-tien",
  },
  {
    name: "Bidoup - Núi Bà",
    path: "/explore/tropical-forest/bidoup-nui-ba",
  },
  {
    name: "Bạch Mã",
    path: "/explore/tropical-forest/bach-ma",
  },
  {
    name: "Pù Mát",
    path: "/explore/tropical-forest/pu-mat",
  },
];

const animals = [
  {
    name: "Vượn đen má trắng",
    status: "Cực kỳ nguy cấp",
    type: "Linh trưởng",
    statusClass: "bg-tertiary-container text-on-tertiary-container",
    description:
      "Sống chủ yếu trên những tán cây cao, nổi tiếng với tiếng hót du dương vào buổi sáng sớm để đánh dấu lãnh thổ.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD3ug5hjAxWDemuk5Z-SvwdnSkgyMJI7U1O95HitESaedUoW56oBNizhTf-t6l0swqK5D5pxR-tZW3TZer3a-HxTah9qOz4G_uIEvMAzJshFV0ezlXmHn_y8DR0ScI9lpTQW8VCpivUv4dzcQdLBVP1ppueRv06b9lbOi0JxQj51WbCQtN32rCSNXdpZZvTquOW082uyiVPcGIbR5mLXg0T2FuaNquG9_AQuq-N0dWe4lg4BL5WU9lA",
  },
  {
    name: "Voọc ngũ sắc",
    status: "Nguy cấp",
    type: "Linh trưởng",
    statusClass: "bg-tertiary-container text-on-tertiary-container",
    description:
      'Được mệnh danh là "Nữ hoàng linh trưởng" với bộ lông rực rỡ 5 màu đặc trưng, là loài đặc hữu của Đông Dương.',
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD_i3N2jJVUegMUC53vlvx33feze3Om5TPkjbb1Lvi4KfA1aWNim4b2yTiGOAG1cDGPQQEx4xA72fnv9YSBTa4bfHNKBq5Ujvw3ehBFpJ9PkxgouYO0Y98SgaOBOTncvlqhfHWTp-nDSYommDCyIiGtJYfx7sNUObVOMjmpowl8Pq8FlFw-YQ5xV12GgMZRb1WtecMJ_rvmo0lEk2bcRJcfliItavvP7o36zon0466-HMP48ZsUTaYl",
  },
  {
    name: "Hổ Đông Dương",
    status: "Nguy cấp",
    type: "Thú ăn thịt",
    statusClass: "bg-error-container text-on-error-container",
    description:
      "Loài dã thú dũng mãnh, giữ vai trò sinh thái quan trọng như một kẻ săn mồi ở đỉnh chuỗi thức ăn, kiểm soát quần thể con mồi.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDf7hj2xBZH3yKVA17hb7kRa_yTJI_G9wy0QR23GsXp-9zMzKCuAPOEZ1qMJLvj3puAadbd3yJ3cMNMEmrcl1S1Eitrtnu6R8t2BnF3zVYPTpqOR4Ycm0amNiBxHpDXASnCG1jt21oUkCfy8eHQhbVKck3DhsR_PKmK-Tur5xX8zae2Zg51HeHhdlmhcf0wUgEyCXTG3S88lPfkx6dmJ2j4YLbRuKvJoc5mWfAjI6eLQpHm3oLEiFvw",
  },
  {
    name: "Voi châu Á",
    status: "Nguy cấp",
    type: "Thú móng guốc",
    statusClass: "bg-tertiary-container text-on-tertiary-container",
    description:
      "Loài thú trên cạn lớn nhất châu Á, sinh sống thành đàn trong các khu rừng thưa và rừng thường xanh, cần sinh cảnh rộng lớn.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBEzRvupvomPgU5WU4jUZEi9pf8kWhYr4_QZMsIqXz0_EXD8MBDeb6IaJwA0i-HaH93FtrfCy4igAlk8_3L3Ohn8Dbn3TbyY8-DCNzeiOaXhD0zXH5aRomGebJeK8-IHNgsyWGTGdpCXcTG1Zd-B1yLxeSHBO2I5bV3BRWrdMz7L79GNAdweJlKSCKcYcKoTf0Ier3_LrWAI2ngFo-GnCIYxd-39USdDZI9Mjj7romIL-qzm9ogTkAI",
  },
  {
    name: "Mang Lớn",
    status: "Cực kỳ nguy cấp",
    type: "Thú móng guốc",
    statusClass: "bg-error-container text-on-error-container",
    description:
      "Được phát hiện vào năm 1994, là một trong những loài mang hiếm nhất thế giới, ẩn mình sâu trong dãy Trường Sơn.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBLRNkfO8Xdv__7yL2XushMcWPB5Wf6gjU1kIQf6DUTTvwy0nyjNH34i_snVHVJVa_VsXvB20TL-VXw_NQkZGZYqzWc9T54qU8qfCH8zSo18dddFWGQ_Aw3U-UfQnRji4-wdWEJ2jFdXX-6SraBd8i6QTXaBV8TNNztZGgWcUjEBOTFFTUP0Cr8I8-bCQiPvsEav8kwSD2XFTXM3Lb0xfCJuLT0SCfcmd3Epti0b2hrVMZSmWiV55bb",
  },
  {
    name: "Gấu ngựa",
    status: "Sắp nguy cấp",
    type: "Thú ăn thịt",
    statusClass: "bg-tertiary-container text-on-tertiary-container",
    description:
      "Đặc trưng với mảng lông hình chữ V màu trắng trước ngực, chúng giỏi leo trèo và thường tìm kiếm thức ăn trên cao.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDZx-vlFLBXI4scaE7_scpY58CbWVgvnGbrWLco-t_ZjFMBD_kZXr2ICUgttAMMzyWxVt3GtnQdbwI2iWD43rchqGKdaPIGfjbmzapPNHcB9ZWj3OgSGJD1tykfzm1UKjBucnOrUzVCTwogKZVIC67g9tPPIHPC0Z42YAlzbskBZUMZA6gLFYsSgX5TWVJz5ri0POfa1NYZ0pvxAiqihD0Gnc6tML5vFSmon1LgUH1ijEimo37fXtEz",
  },
];

export default function TropicalForest() {
  return (
    <div className="bg-background text-on-background font-body-md antialiased overflow-x-hidden">
      {/* ================= HERO ================= */}
      <main className="pt-24 pb-24">
        <section className="relative h-[80vh] w-full flex items-center justify-center px-4 md:px-16 mb-24">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOO02I27GANtaYhudETQSs2JXENiorKYJJbLQYvKcrnec50QzePz7NMeBvnR8LHLiYRwDoOPMj4FPstUfqaEZpzqGyzfu_rQkHMaMZdGLGjYdAXfK5b-AVxLB2t8zSTd4k9R7vWo3hp7DLK7i5Hu2Y4inJ7G94ggjGXP9zox1x4PfxNaiK4EZVxC-w4g4Q6bQB9m60IH1r4OLJKG6uXsFPNCF_JCi--GnHpT0BDFANeVhhP1kOnG8C"
              alt="Rừng nhiệt đới xanh tươi với cây cổ thụ và ánh sáng xuyên qua tán rừng"
            />

            <div className="absolute inset-0 bg-primary-fixed/20 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>

          <div className="relative z-10 bg-white/70 dark:bg-on-surface/70 backdrop-blur-xl border border-white/20 p-8 md:p-12 rounded-xl max-w-4xl text-center shadow-lg">
            <span className="inline-block px-4 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-semibold tracking-widest uppercase mb-4 shadow-sm">
              Hệ sinh thái
            </span>

            <h1 className="text-4xl md:text-6xl leading-tight font-extrabold text-primary mb-6 drop-shadow-sm">
              Rừng Nhiệt Đới
            </h1>

            <p className="text-lg leading-relaxed text-on-surface-variant max-w-2xl mx-auto">
              Trái tim xanh của Trái Đất. Khám phá vẻ đẹp hùng vĩ, sự đa dạng
              sinh học vô song và vai trò sinh tử của những cánh rừng rậm rạp
              sương mù đối với hành tinh chúng ta.
            </p>
          </div>
        </section>

        {/* ================= ĐẶC TRƯNG ================= */}
        <section className="max-w-7xl mx-auto px-4 md:px-16 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Left */}
            <div className="md:col-span-7 bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-surface-container-high">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-primary text-3xl">
                  eco
                </span>

                <h2 className="text-3xl font-bold text-on-surface">
                  Đặc trưng sinh thái
                </h2>
              </div>

              <p className="text-base leading-relaxed text-on-surface-variant mb-6">
                Rừng nhiệt đới được đặc trưng bởi khí hậu nóng ẩm quanh năm,
                lượng mưa dồi dào và cấu trúc tán rừng nhiều tầng phức tạp. Đây
                là môi trường sống lý tưởng cho một lượng lớn các loài động thực
                vật, tạo nên những quần xã sinh vật đa dạng và phong phú nhất
                trên Trái Đất. Hệ thống rễ cây khổng lồ bám chặt vào đất, trong
                khi thảm thực vật dưới tán luôn ẩm ướt, tạo ra một bầu không khí
                mờ ảo, huyền bí.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-low p-4 rounded-lg flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">
                    water_drop
                  </span>
                  <span className="text-on-surface-variant">
                    Độ ẩm &gt; 80%
                  </span>
                </div>

                <div className="bg-surface-container-low p-4 rounded-lg flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">
                    thermostat
                  </span>
                  <span className="text-on-surface-variant">
                    Nhiệt độ 25-30°C
                  </span>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="md:col-span-5 bg-primary-container text-on-primary-container rounded-2xl p-8 shadow-sm relative overflow-hidden">
              <div className="absolute -top-10 -right-10 opacity-10">
                <span className="material-symbols-outlined text-9xl">map</span>
              </div>

              <h3 className="text-2xl font-bold mb-6 relative z-10">
                Mạng lưới Vườn Quốc Gia
              </h3>

              <ul className="space-y-3 relative z-10">
                {nationalParks.map((park) => (
                  <li key={park.name}>
                    <Link
                      to={park.path}
                      className="flex items-center gap-2 hover:text-white transition-colors duration-200"
                    >
                      <span className="material-symbols-outlined text-primary-fixed text-sm">
                        location_on
                      </span>

                      {park.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================= ĐỘNG VẬT ================= */}
        <section className="max-w-7xl mx-auto px-4 md:px-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-4">
              Kho báu sinh học
            </h2>

            <p className="text-lg leading-relaxed text-on-surface-variant max-w-2xl mx-auto">
              Gặp gỡ 6 loài động vật quý hiếm đang được bảo tồn nghiêm ngặt dưới
              tán rừng nhiệt đới.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {animals.map((animal) => (
              <div
                key={animal.name}
                className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-surface-container border-b-4 border-b-secondary group"
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={animal.image}
                    alt={animal.name}
                  />
                </div>

                <div className="p-6">
                  <div className="flex gap-2 mb-3 flex-wrap">
                    <span
                      className={`px-2 py-1 rounded text-[10px] font-semibold tracking-wide uppercase ${animal.statusClass}`}
                    >
                      {animal.status}
                    </span>

                    <span className="px-2 py-1 bg-surface-container-high text-on-surface-variant rounded text-[10px] font-semibold tracking-wide uppercase">
                      {animal.type}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-on-surface mb-2">
                    {animal.name}
                  </h3>

                  <p className="text-base leading-relaxed text-on-surface-variant line-clamp-3">
                    {animal.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="w-full py-16 px-4 md:px-16 flex flex-col md:flex-row justify-between gap-6 bg-on-secondary-fixed-variant">
        <div className="text-2xl font-bold text-primary-fixed">
          WildEco Reserve
        </div>

        <nav className="flex flex-wrap gap-4 md:gap-8 items-center">
          <Link
            to="/about"
            className="text-sm text-surface-variant/80 hover:text-primary-fixed transition-colors"
          >
            Về chúng tôi
          </Link>

          <Link
            to="/privacy"
            className="text-sm text-surface-variant/80 hover:text-primary-fixed transition-colors"
          >
            Chính sách bảo mật
          </Link>

          <Link
            to="/terms"
            className="text-sm text-surface-variant/80 hover:text-primary-fixed transition-colors"
          >
            Điều khoản sử dụng
          </Link>

          <Link
            to="/contact"
            className="text-sm text-surface-variant/80 hover:text-primary-fixed transition-colors"
          >
            Liên hệ
          </Link>

          <Link
            to="/guide"
            className="text-sm text-surface-variant/80 hover:text-primary-fixed transition-colors"
          >
            Hướng dẫn tham quan
          </Link>
        </nav>

        <div className="text-sm text-surface-bright mt-4 md:mt-0">
          © 2024 WildEco Reserve. Bảo tồn vì tương lai xanh.
        </div>
      </footer>
    </div>
  );
}
