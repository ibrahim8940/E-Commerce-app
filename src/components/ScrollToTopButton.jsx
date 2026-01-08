import ScrollToTop from "react-scroll-to-top";
import { ArrowUp } from "lucide-react";

const ScrollToTopButton = () => {
  return (
    <ScrollToTop
      smooth
      top={300}
      component={
        <div
          className="
            group
            relative
            w-14 h-14
            rounded-full
            flex items-center justify-center
            bg-linear-to-tr from-red-500 via-pink-500 to-purple-500
            shadow-xl shadow-red-500/40
            hover:scale-110
            transition-all duration-300
            backdrop-blur-md
          "
        >
          {/* Glow ring */}
          <span
            className="
              absolute inset-0
              rounded-full
              blur-md
              bg-linear-to-tr from-red-500 via-pink-500 to-purple-500
              opacity-60
              group-hover:opacity-90
              transition
            "
          />

          {/* Icon */}
          <ArrowUp
            size={22}
            className="relative z-10 text-white drop-shadow-md"
          />
        </div>
      }
    />
  );
};

export default ScrollToTopButton;
