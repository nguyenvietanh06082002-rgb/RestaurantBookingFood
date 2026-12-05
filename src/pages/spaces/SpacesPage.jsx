import { selectSpaceInDraft } from "@/features/reservation/reservationDraft";
import { useLocation, useNavigate } from "react-router";
import { Link } from "react-router";
import { ROUTES } from "@/constants";
import banquetHall from "../../assets/images/banquet-hall.png";
import bar from "../../assets/images/bar.png";
import cool from "../../assets/images/cool.png";
import "./SpacesPage.css";

const spaces = [
  {
    id: "main-hall",
    name: "Sảnh tiệc",
    description:
      "Không gian rộng rãi cho những buổi gặp mặt và tiệc đông người.",
    image: banquetHall,
  },
  {
    id: "private-room",
    name: "Phòng riêng",
    description:
      "Không gian riêng tư cho gia đình, bạn bè hoặc những dịp đặc biệt.",
    image: cool,
  },
  {
    id: "bar",
    name: "Bar Counter",
    description: "Khu vực thư giãn để trò chuyện và tận hưởng buổi tối.",
    image: bar,
  },
];

export default function SpacesPage({ user }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSelectSpace = (space) => {
    if (!user) {
      navigate(ROUTES.LOGIN, { state: { from: location } });
      return;
    }

    selectSpaceInDraft(space);
  };

  return (
    <main className="spaces-page min-h-screen bg-[#FFF8F4]">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center">
          <p className="mb-2 text-sm uppercase tracking-widest text-[#7D562D]">
            Party Boys
          </p>

          <h1 className="spaces-title font-semibold text-[#6A0205]">
            Không gian nhà hàng
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-[#58413E]">
            Khám phá các khu vực được thiết kế để phù hợp với những buổi gặp gỡ,
            dùng bữa và tổ chức tiệc.
          </p>
        </header>
        <div className="mb-5 flex justify-end">
          <Link
            to={ROUTES.RESERVATION}
            className="text-sm text-[#6A0205] font-semibold hover:underline"
          >
            Quay lại đặt bàn →
          </Link>
        </div>
        <section
          aria-label="Các khu vực trong nhà hàng"
          className="spaces-grid"
        >
          {spaces.map((space) => (
            <article
              key={space.id}
              className="overflow-hidden rounded-lg bg-white shadow-sm transition hover:shadow-lg"
            >
              <div className="relative">
                <img
                  src={space.image}
                  alt={space.name}
                  className="spaces-image w-full object-cover"
                />
                <button
                  type="button"
                  aria-label={`Chọn không gian ${space.name}`}
                  onClick={() => handleSelectSpace(space)}
                  className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#6A0205] text-2xl text-white shadow hover:bg-[#8B1E19]"
                >
                  +
                </button>
              </div>
              <div className="p-5">
                <h2 className="font-semibold text-2xl text-[#6A0205]">
                  {space.name}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#58413E]">
                  {space.description}
                </p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
