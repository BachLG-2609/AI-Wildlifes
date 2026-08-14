import { useState } from 'react';

const newsItems = [
  {
    id: 1,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4BFVzlclLCnPmmN2Oo_qI9Rqm7SBXwj8fdIO9vZ_vbhAe5DRga2ZRzFw04Bt6-ceL3Ut0gOqyw7XmXkRGwA7hipCEBMMX_pdvNc5Gql_79xTwMZRJ3gViAFLYDzjWKCgpPFfP569IrTFd741rTwi8xUz5GFVVx7QtI2i4-RDRgX8Hnbokyn1v8a69ZYNXw--6bXXLFZoHfrcMfCDQ598WZJvj5MU1Kj-EYhod3bDTjOjw_fJmvqGf',
    category: 'Bảo tồn',
    categoryColor: 'bg-primary/10 text-primary',
    date: '15 Tháng 5, 2024',
    title: 'Khởi động chiến dịch trồng 10.000 cây xanh tại Thung Lũng Đại Ngàn',
    desc: 'Dự án nhằm phục hồi môi trường sống tự nhiên cho các loài linh trưởng nguy cấp, đồng thời mở rộng diện tích phủ xanh của khu bảo tồn trong năm nay.',
  },
  {
    id: 2,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5wfrkhLbCgrtykkj0ZDhJFbR7-T6Tr9RjQ8BNJH2gWfFXIiiJhJyyIFDhcLFjAKXnHR--_NFNqfhZA57tT4KxgcR32cBcSdCn0O68UssiIfD2EZs9Hk5bhvOGH-6Lh--RA6nNZ0KCDLVtsS_Qtdd7kvs4JEAJ93tmQ9q0NpIBVLrgIL5nL5LhlLe8du2j2N96u7iS86qkRrE7FNzK1C_JVgx2xCyu-ykJUJlrB9FYy2Uff33zMm8Y',
    category: 'Động vật',
    categoryColor: 'bg-secondary/10 text-secondary',
    date: '02 Tháng 5, 2024',
    title: 'Chào đón cá thể Voi Châu Á mới chào đời an toàn',
    desc: 'Sau thời gian dài theo dõi sát sao, đội ngũ thú y của WildEco vô cùng vui mừng thông báo sự ra đời của một cá thể voi con khỏe mạnh tại khu vực Thảo Nguyên Vàng.',
  },
  {
    id: 3,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAqNJCCueWaSSstfZApi1xIyp_kdf5BI3iv0xxbVqDQVxyo1yf4bnOulP6hLkNEAOFJWRDYcq8DhF31eAop-4P7zzvVOty6RmMGLLGUflO1GZ3zuC0E6_F4M32G8--RVRYErgiKma7pDf_yQYJpW092lKqvTKLpBLY0QfB62GVbFOBI_PgZ1lbS_kiI5H1h5TFdUOWB1juGS1Z-SMiif6ufE7-iN-5N5ZbFvH-X8baviZggJokmuyK',
    category: 'Sự kiện',
    categoryColor: 'bg-tertiary/10 text-tertiary',
    date: '28 Tháng 4, 2024',
    title: 'Lễ hội Thiên nhiên 2024: Hành trình kết nối con người và Trái Đất',
    desc: 'Tham gia chuỗi hoạt động giáo dục, triển lãm ảnh và các buổi trò chuyện chuyên đề với các nhà bảo tồn hàng đầu diễn ra vào cuối tuần này.',
  },
  {
    id: 4,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZwiH6Wr47sLddShazv1UH54OBy8pmPNyDMLxpVVRZDq9lCBDxYaMfyCeIJ1WoD0Utbf92SlsGfgfr3ZUMFhAut5ohcwDsrjrB_FWqZpQr3f2FJ9BYCrY0ngCWMn-cauOMFiLh6BcMRZafB7m17MV1064rsJ8gT36qiUvdQ8DGSvUG4VZpsMeOnpeKC722iyNqiXRcA4gHUwply1lwVdTp5tABTVYB8rpJvxhvZirATG6LZ4Rl6sGf',
    category: 'Nghiên cứu',
    categoryColor: 'bg-primary/10 text-primary',
    date: '10 Tháng 4, 2024',
    title: 'Phát hiện loài thực vật đặc hữu mới tại Vùng Đất Ngập Nước',
    desc: 'Các nhà nghiên cứu thực vật học vừa công bố phát hiện một loài hoa phong lan hiếm gặp, chỉ sinh trưởng trong điều kiện ngập nước đặc thù.',
  },
  {
    id: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9QDueBBy1OFfSJ2AsWlG_4AJ1W4wDhBfG_Cnt-yZzd_X-XbJ5_h3ju84weKd7waeq0vDXiuHOOyD0zoASw9RMoM3LHgiWumYILAzVc0CKe1jMc7n9ZO4uyzaxFwFBkangal48lCOU3ZN0xWv9ff1tAGHbFkrN43zQ1kdfHx29yrBQgjcYcTciRyKFJq0rs3MhoYWDXn3mWt6kB7Gk32hyrDBCWPZr0gdEjD3HlYWIE9KyaPMg93-D',
    category: 'Cộng đồng',
    categoryColor: 'bg-secondary/10 text-secondary',
    date: '05 Tháng 4, 2024',
    title: 'Chương trình tình nguyện hè thu hút hơn 500 sinh viên tham gia',
    desc: 'Một con số kỷ lục tình nguyện viên đã đăng ký tham gia công tác hỗ trợ bảo vệ môi trường và dọn dẹp các tuyến đường mòn trong công viên.',
  },
  {
    id: 6,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6u7G4sGINNMQ4zS20jyPk1hq9cdNz6gOZnsL40oF_YAEoIBVkJF2NOB3OlRty9UajRNDzzgs8O4SW0_eZNMOTsdLXVqFBDsEvcmorlFAQPJHvmL_AJ0uMuKp0HeWBIhifAtJ_iIGoTYE72-UOqvApUXm9spEv3tUxQikyp-DRtfYgwBcdU3xBDrt0-MFIf3SmZK3BxsQrZLRBeI3SfNQMiX5-72mPgMlYWgtdQRQABzX8NHcSKriy',
    category: 'Cơ sở vật chất',
    categoryColor: 'bg-tertiary/10 text-tertiary',
    date: '22 Tháng 3, 2024',
    title: 'Khai trương Trạm Quan Sát Chim Di Cư mới với công nghệ hiện đại',
    desc: 'Trạm quan sát mới được trang bị ống nhòm tầm xa và hệ thống camera hồng ngoại, mang đến trải nghiệm tuyệt vời cho những người yêu thích điểu học.',
  },
];

export default function NewsPage() {
  const [visibleCount, setVisibleCount] = useState(6);

  return (
    <div className="overflow-x-hidden">
      {/* ─── Page Header ─── */}
      <header className="pt-32 pb-16 px-4 md:px-16 bg-surface-container-low text-center">
        <div className="max-w-3xl mx-auto">
          <h1
            className="text-primary mb-6"
            style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 'clamp(36px, 6vw, 56px)', fontWeight: '800', lineHeight: '1.1' }}
          >
            Tin Tức &amp; Sự Kiện
          </h1>
          <p className="text-on-surface-variant" style={{ fontSize: '18px', lineHeight: '1.6' }}>
            Cập nhật những thông tin mới nhất về các nỗ lực bảo tồn, sự sống mới và các hoạt động tại WildEco Reserve.
          </p>
        </div>
      </header>

      {/* ─── News Grid ─── */}
      <section className="py-16 px-4 md:px-16 max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.slice(0, visibleCount).map((item) => (
            <article
              key={item.id}
              className="bg-surface-bright rounded-3xl overflow-hidden shadow-sm border border-outline-variant/30 hover:-translate-y-2 transition-transform duration-300 flex flex-col"
            >
              {/* Image */}
              <div
                className="h-64 bg-cover bg-center"
                style={{ backgroundImage: `url('${item.image}')` }}
              />

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={`${item.categoryColor} px-3 py-1 rounded-full uppercase tracking-wider`}
                    style={{ fontFamily: 'Work Sans', fontSize: '12px', fontWeight: '600', letterSpacing: '0.1em' }}
                  >
                    {item.category}
                  </span>
                  <span className="text-sm text-on-surface-variant">{item.date}</span>
                </div>

                <h3
                  className="text-on-surface mb-4 line-clamp-2"
                  style={{ fontFamily: 'Plus Jakarta Sans', fontSize: '24px', fontWeight: '700', lineHeight: '1.4' }}
                >
                  {item.title}
                </h3>

                <p
                  className="text-on-surface-variant mb-6 flex-grow line-clamp-3"
                  style={{ fontSize: '16px', lineHeight: '1.6' }}
                >
                  {item.desc}
                </p>

                <a
                  href="#"
                  className="text-primary font-bold flex items-center gap-1 group mt-auto w-fit"
                >
                  Đọc thêm{' '}
                  <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                    arrow_right_alt
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        {visibleCount < newsItems.length && (
          <div className="mt-16 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 3)}
              className="bg-white border-2 border-primary text-primary px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-colors duration-300"
            >
              Tải thêm tin tức
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
