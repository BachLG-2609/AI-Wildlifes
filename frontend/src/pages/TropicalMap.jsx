export default function TropicalMap() {
  return (
    <div className="min-h-screen bg-surface pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-16">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="material-symbols-outlined text-primary text-5xl mb-3">
            map
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">
            Bản đồ Rừng nhiệt đới
          </h1>

          <p className="text-on-surface-variant text-lg">
            Khám phá các địa điểm thuộc hệ sinh thái rừng nhiệt đới.
          </p>
        </div>

        {/* Cúc Phương */}
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-primary mb-2">
            📍 Vườn quốc gia Cúc Phương
          </h2>

          <p className="text-on-surface-variant mb-6">
            Ninh Bình - Hòa Bình - Thanh Hóa
          </p>

          <div className="w-full h-[550px] rounded-2xl overflow-hidden shadow-md">
            <iframe
              title="Bản đồ Vườn quốc gia Cúc Phương"
              src="https://www.google.com/maps?q=Vườn%20quốc%20gia%20Cúc%20Phương&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}
