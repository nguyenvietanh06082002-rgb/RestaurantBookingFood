import location from "../../assets/images/location.png";
import email from "../../assets/images/email.png";
import phone from "../../assets/images/phone.png";
import time from "../../assets/images/time.png";

export function Footer() {
  return (
    <footer className="home-footer w-full bg-[#FAF2ED] text-[#58413E]">
      <div className="home-footer__inner mx-auto max-w-7xl">
        <div className="home-footer__grid">
          {/* BRAND */}
          <div className="flex flex-col gap-5">
            <div>
              <h3 className="font-serif text-2xl font-semibold tracking-widest text-[#6A0205]">
                PARTY BOYS
              </h3>
              <span className="text-[10px] uppercase tracking-widest text-[#7D562D]">
                Fine Dining & Grill
              </span>
            </div>

            <p className="text-sm leading-relaxed">
              Nơi bạn sống và trải nghiệm kỉ niệm đáng nhớ
            </p>
          </div>

          {/* CONTACT */}
          <div className="flex flex-col gap-5">
            <h4 className="font-semibold text-[#1E1B18]">
              Thông Tin & Giờ Mở Cửa
            </h4>

            <div className="flex flex-col gap-3 text-sm">
              <p className="flex items-center gap-2">
                <img src={time} alt="" className="h-3 w-3" />
                Thứ 2 - Chủ Nhật: 10:30 - 22:30
              </p>

              <p className="flex items-center gap-2">
                <img src={location} alt="" className="h-3 w-3" />
                Số 80 Đinh Công Tráng, phường Tân Định, Quận 1, Thành phố Hồ Chí
                Minh
              </p>

              <p className="flex items-center gap-2">
                <img src={phone} alt="" className="h-3 w-3" />
                Hotline: 087 5535 421
              </p>

              <p className="flex items-center gap-2">
                <img src={email} alt="" className="h-3 w-3" />
                restau@partyboys.vn
              </p>
            </div>
          </div>

          {/* LINKS */}
          <div className="flex flex-col gap-5">
            <h4 className="font-semibold text-[#1E1B18]">Khám Phá</h4>

            <nav className="flex flex-col gap-3 text-sm">
              <a href="#about" className="transition hover:text-[#6A0205]">
                Về Party Boys
              </a>
              <a
                href="#signature-menu"
                className="transition hover:text-[#6A0205]"
              >
                Thực đơn Party
              </a>
              <a href="#spaces" className="transition hover:text-[#6A0205]">
                Không gian & Phòng VIP
              </a>
              <a
                href="#reservation"
                className="transition hover:text-[#6A0205]"
              >
                Đặt bàn
              </a>
            </nav>
          </div>

          {/* NEWSLETTER */}
          <div className="flex flex-col gap-5">
            <h4 className="font-semibold text-[#1E1B18]">Bản Tin Đặc Quyền</h4>

            <p className="text-sm leading-relaxed">
              Chương trình khuyến mãi mùa tới
            </p>

            <form
              className="flex flex-col gap-3"
              onSubmit={(event) => event.preventDefault()}
            >
              <input
                type="email"
                placeholder="Địa chỉ email của quý khách..."
                aria-label="Địa chỉ email"
                className="w-full rounded bg-white px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#6A0205]"
              />

              <button
                type="submit"
                className="w-full rounded bg-[#8B1E19] py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#6A0205]"
              >
                Đăng Ký Thành Viên
              </button>
            </form>
          </div>
        </div>

        <div className="home-footer__bottom">
          <p>© 2025 PARTY BOYS - Fine Dining & Grill. All rights reserved.</p>

          <div className="home-footer__legal">
            <a href="#privacy" className="hover:text-[#6A0205]">
              Chính sách bảo mật
            </a>
            <a href="#terms" className="hover:text-[#6A0205]">
              Điều khoản dịch vụ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
