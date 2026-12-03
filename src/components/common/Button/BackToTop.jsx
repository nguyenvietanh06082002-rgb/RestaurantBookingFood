import { useEffect, useState } from "react";
import backToTopIcon from "../../../assets/images/backtotop.png";
import "./BackToTop.css";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 300);

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <button
      type="button"
      className="back-to-top"
      aria-label="Cuộn lên đầu trang"
      title="Lên đầu trang"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <img
        src={backToTopIcon}
        alt=""
        aria-hidden="true"
        className="h-6 w-6 object-contain"
      />
    </button>
  );
}
