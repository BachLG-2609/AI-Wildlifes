import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full py-section-gap px-4 md:px-16 bg-on-secondary-fixed-variant dark:bg-surface-container-highest text-surface-bright">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between gap-gutter">
        {/* Brand */}
        <div className="md:w-1/3">
          <div
            className="text-primary-fixed mb-6 font-bold"
            style={{ fontFamily: 'Plus Jakarta Sans', fontSize: '24px', lineHeight: '1.4', fontWeight: '700' }}
          >
            WildEco Reserve
          </div>
          <p className="text-surface-variant/80 mb-8 max-w-sm" style={{ fontSize: '16px', lineHeight: '1.6' }}>
            Hành trình bảo tồn bền vững vì một tương lai xanh. WildEco không chỉ là khu bảo tồn, đó là di sản của thiên nhiên.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">qr_code_2</span>
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">camera</span>
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-12 md:w-2/3">
          <div className="flex flex-col gap-4">
            <h5 className="font-bold text-primary-fixed">Khám phá</h5>
            <a href="#" className="text-surface-variant/80 hover:text-primary-fixed transition-colors">Về chúng tôi</a>
            <Link to="/explore" className="text-surface-variant/80 hover:text-primary-fixed transition-colors">Hướng dẫn tham quan</Link>
            <a href="#" className="text-surface-variant/80 hover:text-primary-fixed transition-colors">Liên hệ</a>
          </div>
          <div className="flex flex-col gap-4">
            <h5 className="font-bold text-primary-fixed">Pháp lý</h5>
            <a href="#" className="text-surface-variant/80 hover:text-primary-fixed transition-colors">Chính sách bảo mật</a>
            <a href="#" className="text-surface-variant/80 hover:text-primary-fixed transition-colors">Điều khoản sử dụng</a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-container-max mx-auto mt-12 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-surface-variant/60" style={{ fontSize: '16px' }}>
          © 2024 WildEco Reserve. Bảo tồn vì tương lai xanh.
        </p>
        <div className="flex items-center gap-6 text-sm text-surface-variant/60">
          <span>Ngôn ngữ: Tiếng Việt</span>
          <span>Tiền tệ: VND</span>
        </div>
      </div>
    </footer>
  );
}
