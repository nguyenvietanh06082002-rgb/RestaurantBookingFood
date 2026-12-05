import banquetHall from "../../assets/images/banquet-hall.png";

export function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F4] text-[#58413E]">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-12 md:py-16">
        <p className="mb-2 text-sm uppercase tracking-widest text-[#7D562D]">
          Party Boys
        </p>

        <h1 className="font-semibold text-3xl text-[#6A0205] sm:text-4xl">
          Câu chuyện của chúng tôi:
        </h1>
        <h2 className="font-semibold text-2xl text-[#6A0205] sm:text-3xl md:text-4xl">
          * Party boy – chàng trai của những cuộc vui
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed">
          Party Boys là nơi mọi người gặp gỡ, thưởng thức ẩm thực và cùng nhau
          tạo nên những khoảnh khắc đáng nhớ. Party boy thường là người mang đến
          không khí sôi nổi mỗi khi xuất hiện. Cậu yêu âm nhạc, thích gặp gỡ bạn
          bè và luôn hào hứng với những buổi tiệc tùng. Từ ánh đèn rực rỡ đến
          tiếng nhạc vang lên, party boy dễ dàng hòa mình vào cuộc vui và khiến
          mọi người xung quanh cảm thấy thoải mái, náo nhiệt hơn. Nhưng party
          boy không chỉ được nhận ra qua những đêm thức khuya hay khả năng khuấy
          động đám đông. Đó còn có thể là một chàng trai cởi mở, giàu năng
          lượng, thích khám phá và trân trọng những khoảnh khắc vui vẻ bên bạn
          bè. Sau những cuộc vui, cậu vẫn cần biết cân bằng giữa giải trí, công
          việc và thời gian dành cho bản thân. Party boy hấp dẫn bởi sự tự tin
          và tinh thần sống hết mình. Dù ở giữa một bữa tiệc đông người hay
          trong cuộc trò chuyện giản dị với bạn bè, cậu luôn biết cách tận hưởng
          hiện tại — và lan tỏa niềm vui theo cách riêng của mình.
        </p>
        <h2 className="font-semibold text-2xl text-[#6A0205] sm:text-3xl md:text-4xl">
          * Phong cách và sức hút riêng
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed">
          Party boy thường có phong cách tự nhiên, trẻ trung và nổi bật. Cậu có
          thể chọn một bộ trang phục thoải mái nhưng vẫn thể hiện cá tính, rồi
          tự tin bước vào không gian đông người. Sự cuốn hút không nhất thiết
          đến từ vẻ ngoài hào nhoáng; đôi khi chỉ là nụ cười thân thiện, cách
          bắt chuyện duyên dáng và nguồn năng lượng tích cực. Ở một buổi tiệc,
          party boy có thể là người đầu tiên rủ mọi người ra sàn nhảy, nhưng
          cũng sẵn lòng ngồi lại lắng nghe khi ai đó cần trò chuyện. Cậu biết
          tận hưởng âm nhạc, kết nối với bạn bè và tạo nên những kỷ niệm đáng
          nhớ. Với cậu, một đêm vui không chỉ nằm ở nơi đến hay điều gì xảy ra,
          mà còn ở những người cùng chia sẻ khoảnh khắc ấy. Dẫu vậy, biết vui
          cũng cần biết chừng mực. Một party boy trưởng thành sẽ tôn trọng giới
          hạn của bản thân và người khác, quan tâm đến sự an toàn, đồng thời
          không để những cuộc vui làm lu mờ các trách nhiệm thường ngày. Chính
          sự cân bằng ấy khiến hình ảnh party boy trở nên tích cực hơn: hết mình
          khi vui, nhưng vẫn biết sống có ý thức.
        </p>
        <h2 className="font-semibold text-2xl text-[#6A0205] sm:text-3xl md:text-4xl">
          * Khẩu hiệu
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed grid-flow-col">
          - Ở đâu có tiệc, ở đó có niềm vui! - Chơi hết mình, vui văn minh! -
          Lan tỏa năng lượng, khuấy động cuộc vui! - Đêm thêm chất, cuộc vui
          thêm vui!
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 pb-10 sm:pb-12 md:grid-cols-2 md:items-center md:gap-8 md:pb-16">
        <img
          src={banquetHall}
          alt="Không gian nhà hàng Party Boys"
          className="h-56 w-full rounded-lg object-cover sm:h-72 md:h-80"
        />

        <div>
          <h2 className="font-semibold text-2xl text-[#6A0205] sm:text-3xl md:text-4xl">
            Không chỉ là một bữa ăn
          </h2>
          <p className="mt-4 leading-relaxed">
            Chúng tôi mong muốn mang đến không gian phù hợp cho những buổi gặp
            gỡ, bữa tiệc và dịp đặc biệt. Những không gian mang đến những bầu
            không khí phù hợp với nhu cầu và đem đến cho quý khách những kỷ niệm
            đáng nhớ, đây là nơi bạn sẽ tìm được niềm vui và sự gắn kết với mọi
            người.
          </p>
        </div>
      </section>
    </main>
  );
}
