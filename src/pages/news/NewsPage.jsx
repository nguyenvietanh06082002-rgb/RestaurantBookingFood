import banquetHall from "../../assets/images/banquet-hall.png";
import bar from "../../assets/images/bar.png";
import cool from "../../assets/images/cool.png";
import newSpeaker from "../../assets/images/newspeaker.png";
import merry from "../../assets/images/merry-christmas.png";

const articles = [
  {
    id: 1,
    category: "Sự kiện",
    title: "Khám phá không gian tiệc tại Party Boys",
    date: "2026-12-01",
    excerpt:
      "Không gian phù hợp cho những buổi gặp gỡ, tiệc thân mật và dịp đặc biệt.",
    image: banquetHall,
  },
  {
    id: 2,
    category: "Ẩm thực",
    title: "Trải nghiệm ẩm thực và đồ uống tại nhà hàng",
    date: "2026-11-20",
    excerpt:
      "Cùng khám phá thực đơn và những lựa chọn dành cho buổi tối cuối tuần.",
    image: bar,
  },
  {
    id: 3,
    category: "Không gian",
    title: "Gợi ý chọn không gian cho buổi gặp mặt",
    date: "2026-11-10",
    excerpt:
      "Một vài gợi ý để chọn khu vực phù hợp với nhóm khách và dịp gặp gỡ.",
    image: cool,
  },
];

export function NewsPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F4] px-4 py-10 text-[#58413E] sm:py-12 md:py-16">
      <header className="mx-auto mb-10 max-w-7xl text-center">
        <p className="mb-2 text-sm uppercase tracking-widest text-[#7D562D]">
          Party Boys
        </p>
        <h1 className="font-semibold text-3xl text-[#6A0205] sm:text-4xl">
          Tin tức và sự kiện
        </h1>
        <p className="mt-4 font-bold">
          Cập nhật những câu chuyện, sự kiện và thông tin mới từ nhà hàng.
        </p>
      </header>

      <section
        aria-label="Danh sách tin tức"
        className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {articles.map((article) => (
          <article
            key={article.id}
            className="overflow-hidden rounded-lg bg-white shadow-sm"
          >
            <img
              src={article.image}
              alt=""
              className="h-52 w-full object-cover"
            />
            <div className="p-5">
              <p className="text-sm text-[#7D562D]">{article.category}</p>
              <h2 className="mt-2 font-semibold text-lg text-[#6A0205] sm:text-xl">
                {article.title}
              </h2>
              <time
                dateTime={article.date}
                className="mt-2 block text-sm text-gray-500"
              >
                {article.date}
              </time>
              <p className="mt-3 leading-relaxed">{article.excerpt}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl py-10 sm:py-12 md:py-16">
        <img
          src={newSpeaker}
          alt="Thông báo nhà hàng"
          className="h-8 w-8 object-contain"
        />
        <h2 className="font-semibold text-2xl text-[#6A0205] sm:text-3xl md:text-4xl">Thông báo!!!</h2>
        <p className="font-bold text-base leading-relaxed text-black sm:text-lg">
          Sự kiện cuối năm, vào tháng 12 này cửa hàng sẽ thêm danh sách các món
          ăn mới. Đồng thời vào ngày 25/12 sẽ tổ chức sự kiện đêm Noel để chi ân
          quý khách hàng, kính mong mọi người thăm dự chung vui. Xin trân trọng
          cảm ơn!
        </p>
        <img
          src={merry}
          alt="Giáng sinh vui vẻ"
          className="h-56 w-full rounded-lg object-cover sm:h-72 md:h-[28rem]"
        />
        <p className="text-center text-2xl font-bold text-red-700 sm:text-3xl md:text-5xl">
          Chúc mừng giáng sinh, MERRY-CHRISTMAS!!!
        </p>
      </section>
    </main>
  );
}
