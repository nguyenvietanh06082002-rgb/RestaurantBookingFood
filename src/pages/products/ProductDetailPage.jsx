import { Link, useParams } from "react-router";
import { ROUTES } from "@/constants";
import { categories } from "../../hooks/data/foods";

export default function ProductDetailPage() {
  const { id } = useParams();

  const dish = categories
    .flatMap((category) => category.dishes)
    .find((item) => String(item.id) === id);

  if (!dish) {
    return (
      <main className="products-page min-h-screen bg-[#FFF8F4]">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-semibold text-[#6A0205]">
            Không tìm thấy món ăn
          </h1>
          <Link
            to={ROUTES.PRODUCTS}
            className="mt-4 inline-block font-semibold text-[#6A0205] hover:underline"
          >
            ← Quay lại thực đơn
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="products-page min-h-screen bg-[#FFF8F4]">
      <div className="mx-auto max-w-4xl">
        <Link
          to={ROUTES.PRODUCTS}
          className="mb-6 inline-block font-semibold text-[#6A0205] hover:underline"
        >
          ← Quay lại thực đơn
        </Link>

        <article className="grid overflow-hidden rounded-lg bg-white shadow-sm md:grid-cols-2">
          {dish.image ? (
            <img
              src={dish.image}
              alt={dish.name}
              className="h-64 w-full object-cover sm:h-80 md:h-full md:min-h-[420px]"
            />
          ) : (
            <div className="flex h-64 items-center justify-center bg-[#EEE7E1] text-[#7D562D] sm:h-80 md:h-full md:min-h-[420px]">
              Ảnh sản phẩm sẽ được bổ sung
            </div>
          )}

          <div className="p-4 sm:p-6 md:p-8">
            <h1 className="text-2xl font-semibold text-[#6A0205] sm:text-3xl">
              {dish.name}
            </h1>

            <p className="mt-2 italic text-[#7D562D]">{dish.englishName}</p>

            <p className="mt-4 text-lg font-semibold text-[#7D562D] sm:text-xl">
              {dish.price}
            </p>

            <p className="mt-6 text-sm leading-relaxed text-[#58413E] sm:text-base">
              {dish.description}
            </p>

            <p className="mt-6 border-t border-[#EEE7E1] pt-4 text-sm text-[#7D562D]">
              Đồ uống đi kèm: {dish.wine}
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}
