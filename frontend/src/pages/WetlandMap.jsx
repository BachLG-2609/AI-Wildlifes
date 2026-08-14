import { Link } from "react-router-dom";

export default function WetLandMap() {
  return (
    <div className="min-h-screen bg-background text-on-background pt-24">
      {/* Header */}
      <section className="px-4 md:px-16 py-12">
        <div className="max-w-6xl mx-auto">
          <Link
            to="/u-minh-thuong"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Quay lại U Minh Thượng
          </Link>

          <div className="text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container text-sm font-bold mb-4">
              VÙNG ĐẤT NGẬP NƯỚC
            </span>

            <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">
              Bản đồ Vườn quốc gia U Minh Thượng
            </h1>

            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
              Khám phá vị trí và khu vực của Vườn quốc gia U Minh Thượng trên
              bản đồ.
            </p>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="px-4 md:px-16 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg border border-outline-variant/30">
            {/* Map title */}
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary">
                    location_on
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-primary">
                    Vườn quốc gia U Minh Thượng
                  </h2>

                  <p className="text-on-surface-variant">
                    Kiên Giang, Việt Nam
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="w-full h-[500px] md:h-[600px]">
              <iframe
                title="Bản đồ Vườn quốc gia U Minh Thượng"
                src="https://www.google.com/maps?q=Vườn%20quốc%20gia%20U%20Minh%20Thượng&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Information */}
      <section className="px-4 md:px-16 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-low p-6 rounded-2xl">
              <span className="material-symbols-outlined text-secondary text-3xl mb-3">
                forest
              </span>

              <h3 className="font-bold text-lg mb-2">Hệ sinh thái</h3>

              <p className="text-on-surface-variant">
                Rừng tràm ngập nước trên nền đất than bùn.
              </p>
            </div>

            <div className="bg-surface-container-low p-6 rounded-2xl">
              <span className="material-symbols-outlined text-secondary text-3xl mb-3">
                location_on
              </span>

              <h3 className="font-bold text-lg mb-2">Địa điểm</h3>

              <p className="text-on-surface-variant">
                Vườn quốc gia U Minh Thượng, Kiên Giang.
              </p>
            </div>

            <div className="bg-surface-container-low p-6 rounded-2xl">
              <span className="material-symbols-outlined text-secondary text-3xl mb-3">
                water
              </span>

              <h3 className="font-bold text-lg mb-2">Đặc trưng</h3>

              <p className="text-on-surface-variant">
                Hệ sinh thái đất ngập nước đặc trưng vùng Đồng bằng sông Cửu
                Long.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
