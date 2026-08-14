import { useState } from 'react';
import { Link } from 'react-router-dom';

const TICKET_TYPES = [
  { key: 'adult',  label: 'Người lớn',    age: 'Từ 13 - 59 tuổi',  price: 250000 },
  { key: 'child',  label: 'Trẻ em',       age: 'Dưới 12 tuổi',     price: 150000 },
  { key: 'senior', label: 'Người cao tuổi', age: 'Trên 60 tuổi',   price: 180000 },
];

const TOURS = [
  {
    key: 'safari',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBzrWSqBfyfYIkmnXMU4k8kT-V_-wyleRjFg_c_EC93cbeIVNATU4lu8bzBwXQBFRlVrgli37X9G5I-mSmHaQ3NTSJvDIwcBtn5y_5VSwufas8WK2T5bzow89HTvM3YS4Ml_YJMlwqgtUY9nGSF-1z7hbKMu0lQBpHiBR4_xjR3Xmm7bmrADQzAp1kSS-OIYAnAQGBwPF4V6hGijPrCxwRafmTca-x-k6rtPEFRPhs_7sl6tVVrTaW9HkH6FiiX83NvFPukNPyVLY',
    name: 'Safari Bình Minh',
    desc: 'Hướng dẫn chuyên sâu về động vật',
    extraPerPerson: 100000,
  },
  {
    key: 'bird',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlhwc_tJ4c9I5b3-aQJH_QgjTTeEFFWl4UC3JwnRUP8eC1BQ8xTWL4lIYxUatQOTHite4AvArdcO-Y-2QhSu9J-TwTthQ111YEoagrAJ4iiRbvaZKC17Y0Fqg5X-qz8mvAMiZY6KGDYTwoRURG-BXgahrSRCBuRVCb-Gmlull_pQWNC_Aqr_7rbbobsone8QQoS3Zd-jY-ShYQzPAdTtjE8wVCimFZ-9xUBRqT0SuBEW_aMMFmitMl4P9K0iuyXYimXEX8heklyIA',
    name: 'Bảo tồn Chim quý',
    desc: 'Ghé thăm khu bảo vệ nghiêm ngặt',
    extraPerPerson: 80000,
  },
];

const PAYMENT_METHODS = [
  { key: 'card',    icon: 'credit_card',       label: 'Thẻ Visa/Master' },
  { key: 'momo',    icon: 'qr_code_2',          label: 'Momo / QR' },
  { key: 'bank',    icon: 'account_balance',    label: 'Chuyển khoản' },
  { key: 'shopee',  icon: 'wallet',             label: 'Ví ShopeePay' },
];

const formatVND = (n) => n.toLocaleString('vi-VN') + 'đ';

export default function BookingPage() {
  const [date, setDate] = useState('2024-05-20');
  const [timeSlot, setTimeSlot] = useState('08:00 - 10:00');
  const [quantities, setQuantities] = useState({ adult: 2, child: 1, senior: 0 });
  const [selectedTours, setSelectedTours] = useState({ safari: false, bird: true });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [confirmed, setConfirmed] = useState(false);

  const totalPersons = Object.values(quantities).reduce((a, b) => a + b, 0);

  const ticketTotal = TICKET_TYPES.reduce(
    (sum, t) => sum + quantities[t.key] * t.price,
    0
  );
  const tourTotal = TOURS.reduce(
    (sum, tour) => sum + (selectedTours[tour.key] ? totalPersons * tour.extraPerPerson : 0),
    0
  );
  const grandTotal = ticketTotal + tourTotal;

  const changeQty = (key, delta) => {
    setQuantities((prev) => ({ ...prev, [key]: Math.max(0, prev[key] + delta) }));
  };

  const toggleTour = (key) => {
    setSelectedTours((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleConfirm = () => {
    if (grandTotal === 0) return;
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-primary-fixed rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-primary text-5xl">check_circle</span>
          </div>
          <h1 className="text-3xl font-extrabold text-primary mb-4">Đặt vé thành công!</h1>
          <p className="text-on-surface-variant mb-8">
            Chúng tôi đã nhận được yêu cầu của bạn. Vé sẽ được gửi qua email trong vài phút.
          </p>
          <div className="bg-surface-container p-6 rounded-2xl mb-8 text-left">
            <p className="font-bold mb-2">Chi tiết đơn:</p>
            <p className="text-on-surface-variant text-sm">📅 Ngày tham quan: {date}</p>
            <p className="text-on-surface-variant text-sm">🕐 Khung giờ: {timeSlot}</p>
            <p className="text-on-surface-variant text-sm">💰 Tổng tiền: {formatVND(grandTotal)}</p>
          </div>
          <Link
            to="/"
            className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-on-secondary-fixed-variant transition-colors inline-block"
          >
            Về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-on-surface overflow-x-hidden">
      <main className="mt-24 pb-section-gap">
        <div className="max-w-container-max mx-auto px-4 md:px-16">

          {/* ─── Hero Header ─── */}
          <header className="mb-12">
            <h1
              className="text-primary mb-4"
              style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 'clamp(36px, 6vw, 56px)', fontWeight: '800', lineHeight: '1.1', letterSpacing: '-0.02em' }}
            >
              Lên kế hoạch cho hành trình xanh
            </h1>
            <p className="text-on-surface-variant max-w-2xl" style={{ fontSize: '18px', lineHeight: '1.6' }}>
              Khám phá vẻ đẹp hoang sơ và ủng hộ các nỗ lực bảo tồn tại WildEco Reserve. Đặt vé trực tuyến để nhận ưu đãi và tránh phải xếp hàng.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* ─── Form Section ─── */}
            <div className="lg:col-span-8 space-y-6">

              {/* Date & Quantity */}
              <section className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/30">
                <div className="flex items-center gap-3 mb-8">
                  <span className="material-symbols-outlined text-primary bg-primary-fixed p-2 rounded-lg">calendar_month</span>
                  <h2 className="font-bold" style={{ fontSize: '24px' }}>Thông tin tham quan</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="flex flex-col gap-2">
                    <label className="text-on-surface-variant uppercase" style={{ fontFamily: 'Work Sans', fontSize: '12px', fontWeight: '600', letterSpacing: '0.1em' }}>
                      Ngày tham quan
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-on-surface-variant uppercase" style={{ fontFamily: 'Work Sans', fontSize: '12px', fontWeight: '600', letterSpacing: '0.1em' }}>
                      Giờ vào cửa dự kiến
                    </label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-primary"
                    >
                      <option>08:00 - 10:00 (Sáng sớm)</option>
                      <option>10:00 - 12:00 (Sáng)</option>
                      <option>13:00 - 15:00 (Chiều)</option>
                      <option>15:00 - 17:00 (Chiều muộn)</option>
                    </select>
                  </div>
                </div>

                {/* Ticket Types */}
                <div className="space-y-4">
                  <label className="text-on-surface-variant uppercase block" style={{ fontFamily: 'Work Sans', fontSize: '12px', fontWeight: '600', letterSpacing: '0.1em' }}>
                    Số lượng vé
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {TICKET_TYPES.map((t) => (
                      <div
                        key={t.key}
                        className="bg-surface-container-low p-4 rounded-xl flex flex-col justify-between border border-transparent hover:border-primary/20 transition-all"
                      >
                        <div>
                          <h3 className="font-bold text-on-surface">{t.label}</h3>
                          <p className="text-sm text-on-surface-variant">{t.age}</p>
                          <p className="text-primary font-bold mt-2">{formatVND(t.price)}</p>
                        </div>
                        <div className="flex items-center justify-between mt-4 bg-surface-container-lowest rounded-lg p-1">
                          <button
                            onClick={() => changeQty(t.key, -1)}
                            className="w-8 h-8 rounded-md flex items-center justify-center bg-surface-container hover:bg-primary-fixed transition-colors font-bold"
                          >
                            −
                          </button>
                          <span className="font-bold px-4">{quantities[t.key]}</span>
                          <button
                            onClick={() => changeQty(t.key, +1)}
                            className="w-8 h-8 rounded-md flex items-center justify-center bg-primary text-white hover:bg-primary-container transition-colors font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Special Tours */}
              <section className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/30">
                <div className="flex items-center gap-3 mb-8">
                  <span className="material-symbols-outlined text-tertiary bg-tertiary-fixed p-2 rounded-lg">map</span>
                  <h2 className="font-bold" style={{ fontSize: '24px' }}>Tour hướng dẫn đặc biệt</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {TOURS.map((tour) => (
                    <div
                      key={tour.key}
                      className="relative group overflow-hidden rounded-xl h-48 border border-outline-variant/30"
                    >
                      <div
                        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url('${tour.image}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                      <div className="absolute inset-0 p-4 flex flex-col justify-end z-20">
                        <div className="flex justify-between items-end">
                          <div>
                            <h4 className="text-white font-bold text-lg">{tour.name}</h4>
                            <p className="text-white/80 text-sm">{tour.desc}</p>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <span className="text-primary-fixed font-bold text-sm">
                              +{formatVND(tour.extraPerPerson)}/người
                            </span>
                            <button
                              onClick={() => toggleTour(tour.key)}
                              className={`px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 transition-colors ${
                                selectedTours[tour.key]
                                  ? 'bg-primary text-white'
                                  : 'bg-white text-primary hover:bg-primary-fixed'
                              }`}
                            >
                              {selectedTours[tour.key] ? (
                                <><span className="material-symbols-outlined text-sm">check</span> Đã chọn</>
                              ) : 'Thêm'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Payment */}
              <section className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/30">
                <div className="flex items-center gap-3 mb-8">
                  <span className="material-symbols-outlined text-secondary bg-secondary-fixed p-2 rounded-lg">account_balance_wallet</span>
                  <h2 className="font-bold" style={{ fontSize: '24px' }}>Phương thức thanh toán</h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {PAYMENT_METHODS.map((pm) => (
                    <label key={pm.key} className="cursor-pointer">
                      <input
                        type="radio"
                        name="payment"
                        value={pm.key}
                        checked={paymentMethod === pm.key}
                        onChange={() => setPaymentMethod(pm.key)}
                        className="sr-only"
                      />
                      <div
                        className={`flex flex-col items-center justify-center p-4 rounded-xl border bg-surface hover:bg-surface-container transition-all ${
                          paymentMethod === pm.key
                            ? 'border-primary bg-primary-fixed/20 ring-2 ring-primary/20'
                            : 'border-outline-variant'
                        }`}
                      >
                        <span className="material-symbols-outlined text-3xl mb-2 text-primary">{pm.icon}</span>
                        <span className="text-sm font-bold text-center">{pm.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </section>
            </div>

            {/* ─── Summary Sidebar ─── */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="bg-primary text-white rounded-xl p-8 shadow-xl overflow-hidden relative">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary-container rounded-full opacity-20" />
                <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-primary-fixed rounded-full opacity-10" />
                <div className="relative z-10">
                  <h3 className="font-bold mb-6 pb-4 border-b border-white/20" style={{ fontSize: '24px' }}>
                    Tổng kết đặt vé
                  </h3>

                  <div className="space-y-4 mb-8">
                    {TICKET_TYPES.map(
                      (t) =>
                        quantities[t.key] > 0 && (
                          <div key={t.key} className="flex justify-between items-center">
                            <span className="opacity-80">
                              {t.label} (x{quantities[t.key]})
                            </span>
                            <span className="font-bold">{formatVND(quantities[t.key] * t.price)}</span>
                          </div>
                        )
                    )}
                    {TOURS.map(
                      (tour) =>
                        selectedTours[tour.key] &&
                        totalPersons > 0 && (
                          <div key={tour.key} className="flex justify-between items-center">
                            <span className="opacity-80">
                              {tour.name} (x{totalPersons})
                            </span>
                            <span className="font-bold">
                              {formatVND(totalPersons * tour.extraPerPerson)}
                            </span>
                          </div>
                        )
                    )}
                    <div className="pt-4 border-t border-white/20 flex justify-between items-end">
                      <span className="font-bold text-lg">Tổng tiền</span>
                      <span className="font-extrabold text-3xl text-on-primary-container">
                        {formatVND(grandTotal)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex gap-2 items-start bg-white/10 p-3 rounded-lg text-sm">
                      <span className="material-symbols-outlined text-sm mt-0.5">info</span>
                      <p>Vé đã bao gồm bảo hiểm du lịch và nước uống miễn phí tại trạm dừng chân.</p>
                    </div>
                    <button
                      onClick={handleConfirm}
                      disabled={grandTotal === 0}
                      className="w-full bg-on-primary-container text-primary font-extrabold py-4 rounded-full text-lg hover:bg-primary-fixed transition-colors shadow-lg active:scale-95 flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Xác nhận thanh toán
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                    <p className="text-center text-xs opacity-60">
                      Bằng cách nhấn xác nhận, bạn đồng ý với Điều khoản sử dụng của WildEco.
                    </p>
                  </div>
                </div>
              </div>

              {/* Conservation card */}
              <div className="mt-6 bg-surface-container-high p-6 rounded-xl border border-outline-variant/30 flex items-center gap-4">
                <div className="bg-primary-fixed p-3 rounded-full">
                  <span className="material-symbols-outlined text-primary">eco</span>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">Phí bảo tồn</h4>
                  <p className="text-xs text-on-surface-variant">
                    10% từ giá vé sẽ được chuyển trực tiếp vào quỹ tái trồng rừng quốc gia.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
