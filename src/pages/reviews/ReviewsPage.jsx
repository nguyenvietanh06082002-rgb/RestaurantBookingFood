const reviews = [
  {
    id: 1,
    name: "Khách hàng 01",
    rating: 5,
    comment: "Không gian đẹp, món ăn ngon và nhân viên phục vụ chu đáo.",
  },
  {
    id: 2,
    name: "Khách hàng 02",
    rating: 4,
    comment: "Trải nghiệm tốt, phù hợp cho buổi gặp mặt bạn bè.",
  },
  {
    id: 3,
    name: "Khách hàng 03",
    rating: 5,
    comment: "Món ăn được trình bày đẹp, không gian rất ấm cúng.",
  },
];

const averageRating = (
  reviews.reduce((total, review) => total + review.rating, 0) / reviews.length
).toFixed(1);

export function ReviewsPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F4] px-4 py-10 text-[#58413E] sm:py-12 md:py-16">
      <header className="mx-auto mb-10 max-w-7xl text-center">
        <p className="mb-2 text-sm uppercase tracking-widest text-[#7D562D]">
          Party Boys
        </p>
        <h1 className="font-semibold text-3xl text-[#6A0205] sm:text-4xl">
          Khách hàng nói gì về chúng tôi
        </h1>
        <p className="mt-4">
          Điểm đánh giá trung bình:{" "}
          <strong className="text-[#6A0205]">{averageRating}/5</strong>
        </p>
      </header>

      <section
        aria-label="Danh sách đánh giá của khách hàng"
        className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {reviews.map((review) => (
          <article key={review.id} className="rounded-lg bg-white p-4 shadow-sm sm:p-6">
            <h2 className="font-semibold text-[#6A0205]">{review.name}</h2>
            <span
              role="img"
              aria-label={`${review.rating} trên 5 sao`}
              className="mt-2 block text-amber-500"
            >
              {"★".repeat(review.rating)}
            </span>
            <p className="mt-4 leading-relaxed">{review.comment}</p>
          </article>
        ))}
      </section>
    </main>
  );
}