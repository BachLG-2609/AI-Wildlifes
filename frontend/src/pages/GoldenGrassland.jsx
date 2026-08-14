import { Link } from "react-router-dom";

function GoldenGrassland() {
  return (
    <div className="bg-[#f8f9fa] text-[#191c1d] font-sans antialiased overflow-x-hidden">
      {/* =========================
          HERO
      ========================== */}
      <section className="relative min-h-[90vh] w-full flex items-end pb-24 pt-[120px]">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-y09M2CJzOgeoWd0VxPWPKQffx53B_a-wVBRmkAjm_AfiulSqja705FB48D6xmAsHdPigG1f_O_9ctE7Wtohem5cDwI-52aBb0MmnD5BG1dcvlchg4oIl7kx_IivluhNDAZk3CUC6iaeRd2Yu5dMcGdMCbQhXr_DmjiWcjut8VlmxgV7sr_sao3iP5ubPPmIwY50rmX6bF_BGmrHLcqoMuBZo3C8kBBeHmXE9N7oCoY4wJcwsWWaw"
            alt="Khung cảnh thảo nguyên vàng lúc hoàng hôn"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f8f9fa]" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-16 w-full grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 flex flex-col gap-6">
            {/* Tags */}
            <div className="flex gap-2 items-center flex-wrap">
              <span className="inline-flex items-center gap-1 bg-[#e5f1f9] text-[#00649a] px-3 py-1 rounded-full text-xs uppercase tracking-wider font-semibold">
                <span className="material-symbols-outlined text-[16px]">
                  sunny
                </span>
                Sinh cảnh khô hạn
              </span>

              <span className="inline-flex items-center gap-1 bg-[#f7eedf] text-[#b27a3c] px-3 py-1 rounded-full text-xs uppercase tracking-wider font-semibold">
                <span className="material-symbols-outlined text-[16px]">
                  grass
                </span>
                Đồng cỏ
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-[#191c1d] drop-shadow-lg">
              Hệ sinh thái
              <br />
              <span className="text-[#0f5238]">Thảo Nguyên Vàng</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl leading-relaxed text-[#404943] max-w-2xl bg-white/60 backdrop-blur-2xl p-6 rounded-xl border-l-4 border-[#0f5238]">
              Trải dài như một bức tranh sơn dầu vô tận, hệ sinh thái thảo
              nguyên phô diễn vẻ đẹp hoang sơ của những trảng cỏ khô vàng rực
              dưới ánh nắng mặt trời. Đây là nơi sinh tồn của những loài thú lớn
              di cư và các sinh vật thích nghi kiên cường với mùa khô khốc liệt.
            </p>

            {/* CTA */}
            <div className="flex gap-4 mt-4">
              <a
                href="#animals"
                className="bg-[#0f5238] text-white px-8 py-4 rounded-full font-bold hover:bg-[#2d6a4f] transition-all flex items-center gap-2 w-fit"
              >
                Khám phá sinh vật
                <span className="material-symbols-outlined">
                  arrow_downward
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          CHARACTERISTICS
      ========================== */}
      <section className="py-24 px-6 md:px-16 max-w-[1280px] mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#191c1d] mb-4">
            Môi trường sống khắc nghiệt & kỳ vĩ
          </h2>

          <p className="text-lg leading-relaxed text-[#404943] max-w-3xl">
            Khí hậu đặc trưng chia làm hai mùa rõ rệt tạo nên nhịp điệu sinh học
            độc đáo cho cảnh quan và muôn loài nơi đây.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {/* Characteristic 1 */}
          <div className="rounded-3xl p-8 relative overflow-hidden group bg-[#f3f4f5] border border-[#bfc9c1]/30 hover:shadow-lg transition-all duration-300">
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-6xl text-[#0f5238]">
                local_fire_department
              </span>
            </div>

            <div className="relative z-10 h-full flex flex-col justify-end">
              <h3 className="text-2xl font-bold text-[#191c1d] mb-2">
                Mùa khô kéo dài
              </h3>

              <p className="text-base leading-relaxed text-[#404943]">
                Thảm thực vật chuyển sang sắc vàng cháy, nước khan hiếm đòi hỏi
                sự thích nghi cao độ.
              </p>
            </div>
          </div>

          {/* Landscape image */}
          <div className="md:col-span-2 rounded-3xl overflow-hidden relative group">
            <img
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOLl3jAqdQwkPnyteo-XtjRLvYv98Gf5qxoUK7u6ALs7sHubelO6JtzM3AX7-VxJpmdUnrRiSHOAcMO7tTVrk9zWmBy-1jirF-njnxn6HuYw4u1mv9utqFLfteXjMtzjZ28jWu5WEVHeHxyggpVBRGK3pcMrmyCeUBFj_lV2SN8-vUGG2yJAEdSaoHXNLZ80yw1BjdRqsCOMG4wRnn2Ifg6ZyazfzUTKE8CHrgD1lhBTzm2jCx4C9E"
              alt="Cảnh trảng cỏ vàng"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            <div className="absolute bottom-0 left-0 p-8">
              <h3 className="text-2xl font-bold text-white mb-1">
                Cảnh quan đặc trưng
              </h3>

              <p className="text-base text-white/80">
                Trảng cỏ đan xen rừng thưa rụng lá.
              </p>
            </div>
          </div>

          {/* Yok Don */}
          <div className="rounded-3xl overflow-hidden relative group bg-[#f3f4f5]">
            <div className="h-1/2 w-full overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBy13LjKYRo9Gk2HEqoHm5JGkjfGs6aJB3PxafcI1cc-yZRJy_mpx-D4YXPHKTo7ifW1KxH6otvUp14XdjQais6pC_f8zZHqMIDz9TEFyu81PHT6hR2eNceGigKATx5SxUkV3JGkhxw3gia1UiylHqvZ1lM3hVNYi9UkBPshl0nECTY8O_3KrBWdW4EglZlWv6V1nbkhvdlNy1DjX3sHTFFWxt7zykNrP6hez5csf9I7XIX65mJ-sO6"
                alt="Vườn Quốc gia Yok Đôn"
              />
            </div>

            <div className="p-6 h-1/2 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[#0f5238] text-sm">
                  location_on
                </span>

                <span className="text-xs font-semibold uppercase tracking-wider text-[#404943]">
                  Đắk Lắk & Đắk Nông
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#191c1d]">VQG Yok Đôn</h3>
            </div>
          </div>

          {/* Con Dao */}
          <div className="rounded-3xl overflow-hidden relative group bg-[#f3f4f5]">
            <div className="h-1/2 w-full overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwkOXjiKH-TBolaIeqUeC2gEmX8WR308mKcAm0oG3i_etofWztHM2Wz3t-6tr6LurBQtxYHiCxsm9nIILHoSQSPy0JO-cmtNfTy83EvZnOpsUYhqAHhGi2Qx3J4Eg012RB2OLeser4B4xaLHobd18jtoVQvXYJiegbrkbeFfoKngnHd7HdzDszFmf-p399O-6vRsKnDMpTRafWHTqLnudCjMNr6XBENsZ9gOn94u582qnrLCrSCbDs"
                alt="Vườn Quốc gia Côn Đảo"
              />
            </div>

            <div className="p-6 h-1/2 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[#0f5238] text-sm">
                  location_on
                </span>

                <span className="text-xs font-semibold uppercase tracking-wider text-[#404943]">
                  Bà Rịa - Vũng Tàu
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#191c1d]">VQG Côn Đảo</h3>
            </div>
          </div>

          {/* Characteristic 2 */}
          <div className="rounded-3xl p-8 relative overflow-hidden group bg-[#0f5238] text-white">
            <div className="absolute -right-10 -bottom-10 opacity-20 group-hover:opacity-30 transition-opacity">
              <span className="material-symbols-outlined text-9xl">
                water_drop
              </span>
            </div>

            <div className="relative z-10 h-full flex flex-col justify-end">
              <h3 className="text-2xl font-bold mb-2">Sự hồi sinh mùa mưa</h3>

              <p className="text-base leading-relaxed text-[#95d4b3]">
                Những cơn mưa đầu mùa biến đổi hoàn toàn cảnh quan, mang lại
                nguồn sống xanh tươi và sự bùng nổ của muôn loài.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          ANIMALS
      ========================== */}
      <section
        id="animals"
        className="py-24 px-6 md:px-16 relative overflow-hidden"
      >
        {/* Background effects */}
        <div className="absolute inset-0 z-0 bg-[#f3f4f5]">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#beead1] rounded-full mix-blend-multiply filter blur-[100px] opacity-40" />

          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#00649a] rounded-full mix-blend-multiply filter blur-[120px] opacity-20" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#191c1d] mb-4">
              Sức sống mãnh liệt nơi đồng cỏ
            </h2>

            <p className="text-lg leading-relaxed text-[#404943] max-w-2xl mx-auto">
              Gặp gỡ 4 loài động vật quý hiếm mang tính biểu tượng, những "vị
              vua" thực sự của vùng thảo nguyên và rừng khộp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Animal 1 */}
            <AnimalCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuB6mwWCbExP69vc605FTvvBY8mu53K3F-DdV7FmpmzOAbTqRZ2dW5B8xpKGaG6rJa8i9LfdqRMEZEY5hCeX-6Clu3vtCOCrJvtBxtfWsWPr_wIqTnpf54fPFLbAByixIucdaT-UrFp6UWtyMoblrwn8KjeDKdXDWLVgbceKLOChhm7Ux94ruN3nhe53TmAaAKZvzp8UCNBt0deTe645FtLo5ZvExupDmRKTn82nVS2KdH-pbuEzfmcl"
              alt="Bò tót"
              icon="pets"
              status="Nguy cấp (EN)"
              name="Bò tót"
              description="Loài thú móng guốc hoang dã lớn nhất thế giới, biểu tượng của sức mạnh hoang dã với bộ sừng cong vút và thân hình vạm vỡ."
            />

            {/* Animal 2 */}
            <AnimalCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuBnXC5m0CRvvLzyZfDtGY7k_ea0YdLBwLtSwAmeNmLMtmAkK-5qF_S96e6o6CQ4mwOUe8t8Yrej1yxPiARzPq96fFTuuo77fAYC5xe0OsXnfnB3JGpCpnnlqUoJ3qUuqWN31Vv8u9pdKFA2GRtosiijWSH7Mzd5Q5TBC5ABvKZR0Xdj64EISbYwR27Wg9m1SQeaoh4V5mEcwZcFnJdnq_CeE0YWSOtB0NKmW090TJxToreUjP10UbOA"
              alt="Nai cà tông"
              icon="cruelty_free"
              status="Cực kỳ nguy cấp (CR)"
              name="Nai cà tông"
              description="Mang vẻ đẹp thanh tao với cặp sừng hình vòng cung tuyệt mỹ. Chúng sinh sống chủ yếu ở các khu rừng thưa và trảng cỏ."
            />

            {/* Animal 3 */}
            <AnimalCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuD3zlzGuHRokhwTa7psPefcr8qKOyuv2wm6YvE9aaYq1LoiY_QajuPrcC2xx1kwqGgBQuqwDjkdV0vnx7q0GY8_EYuF44v9h4NooIVJq14LWcbsUgp-_68r5Vr2u_6MwYeKkG3Sj3xFk_rmgeD_jPbzpSZ4L9CBrYohi4saxJKEJKRa-VEy1IPuDuUuj8j07u8TTzIQpcu1F3o69bz01FLG_SqEsZgmfjkm3IvEjxRHbu-o51_JoC1b"
              alt="Chim Công lục"
              icon="flutter_dash"
              status="Nguy cấp (EN)"
              name="Chim Công lục"
              description="Vũ công kiêu sa của rừng khộp với bộ lông lộng lẫy ánh kim và điệu múa xòe đuôi quyến rũ vào mùa sinh sản."
            />

            {/* Animal 4 */}
            <AnimalCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuB0jyh3d8BYgUKOGF9hoE0aSQELCzTzNZYuzeTmojNqK5fUtTXulS36jIE-I7uyYrS7pN9RfunFmR3WXeTQoK3qBqiwLsk9HOwCK3NzZehmoHLLqRshQSj4HaU1g3l-j7ArqjF7c0iWXiwGK-oClBau0ENL2Wupyx568sS5bfQtWHIUtbOm8AXLQw4lXjF78OvDPMeWUrXS7Bqew-hTfUpRkK_koRPlHY4XOAc2Sbo9SIWdsmR-np1W"
              alt="Voi rừng Tây Nguyên"
              icon="sound_detection_dog_barking"
              status="Nguy cấp (EN)"
              name="Voi rừng Tây Nguyên"
              description="Kẻ kiến tạo sinh thái khổng lồ, di chuyển qua các sinh cảnh rộng lớn và đóng vai trò quan trọng trong việc phân tán hạt giống."
            />
          </div>
        </div>
      </section>

      {/* =========================
          CTA
      ========================== */}
      <section className="py-16 px-6 md:px-16 mb-24">
        <div className="max-w-[1280px] mx-auto bg-[#0f5238] text-white rounded-[40px] p-12 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Background texture */}
          <div
            className="absolute inset-0 z-0 opacity-10 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCjw3tOE_7hdcD2uk1DTLFEADNdyV-jx8kULrTM1by0-71fn_Y_Vp4yd684Q8POOV2fBPDHVgAaCXTvVL9Qw9T1b8GYhGaiqB9Md8nRXallCdwsz_XsEOVRgg_m8ulaMRZR8MRFqs0zWF9yJM-MBTi4Va31p2oJJCEUlhoVUTtF1sBWhT_BQzGJwRJhS81RIJnVwWBlibEQYGovTIQB8E9HwkYAuWZCLhyAgC-jb0r-kOz_8kQmWRfN')",
            }}
          />

          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Hành động ngay hôm nay
            </h2>

            <p className="text-lg leading-relaxed text-[#95d4b3]">
              Sự sinh tồn của những loài động vật quý hiếm tại Thảo Nguyên Vàng
              đang bị đe dọa. Sự quan tâm và đóng góp của bạn sẽ giúp duy trì vẻ
              đẹp hoang sơ này cho thế hệ tương lai.
            </p>
          </div>

          <div className="relative z-10 flex gap-4 flex-wrap">
            <button
              type="button"
              className="bg-white text-[#0f5238] px-8 py-4 rounded-full font-bold hover:bg-[#f8f9fa] transition-colors"
            >
              Tài trợ bảo tồn
            </button>

            <button
              type="button"
              className="border border-white/50 px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors"
            >
              Tham gia tình nguyện
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =====================================
   ANIMAL CARD COMPONENT
===================================== */

function AnimalCard({ image, alt, icon, status, name, description }) {
  return (
    <div className="bg-white/60 backdrop-blur-2xl border border-white/40 rounded-3xl overflow-hidden flex flex-col group hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-lg">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          src={image}
          alt={alt}
        />

        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm text-[#191c1d]">
          <span className="material-symbols-outlined text-sm">{icon}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow bg-white/50">
        <span className="text-xs font-semibold text-[#ba1a1a] mb-2 tracking-widest uppercase">
          {status}
        </span>

        <h3 className="text-2xl font-bold text-[#191c1d] mb-3">{name}</h3>

        <p className="text-base leading-relaxed text-[#404943] mb-6 flex-grow">
          {description}
        </p>

        <button
          type="button"
          className="flex items-center gap-2 text-[#0f5238] font-bold hover:text-[#2d6a4f] transition-colors group/btn w-fit"
        >
          Tìm hiểu thêm
          <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-1 transition-transform">
            arrow_forward
          </span>
        </button>
      </div>
    </div>
  );
}

export default GoldenGrassland;
