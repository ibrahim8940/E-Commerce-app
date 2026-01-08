import { useEffect } from "react";
import SliderImport from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useData } from "../context/useData";
import { Category } from "./Category";
import { useNavigate } from "react-router-dom";

const Slider = SliderImport.default || SliderImport;

const NextArrow = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        hidden lg:flex
        absolute right-6 top-1/2 -translate-y-1/2 z-20
        w-12 h-12
        items-center justify-center
        rounded-full
        bg-white/20 backdrop-blur
        text-white
        hover:bg-white/40 transition
      "
    >
      →
    </button>
  );
};

const PrevArrow = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        hidden lg:flex
        absolute left-6 top-1/2 -translate-y-1/2 z-20
        w-12 h-12
        items-center justify-center
        rounded-full
        bg-white/20 backdrop-blur
        text-white
        hover:bg-white/40 transition
      "
    >
      ←
    </button>
  );
};

const Carousel = () => {
  const { data, loading, error, fetchAllProducts } = useData();
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllProducts();
  }, [fetchAllProducts]);

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;

  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    pauseonHover: false,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="w-full relative">
      <Slider {...settings}>
        {data?.slice(0, 7).map((item) => (
          <div
            key={item.id}
            className="bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] px-12"
          >
            <div
              className="
                flex flex-col-reverse lg:flex-row
                items-center justify-between
                gap-10
                min-h-105 lg:min-h-130
                px-3 lg:px-20
              "
            >
              <div className="max-w-xl space-y-6 text-center lg:text-left">
                <h3 className="text-red-500 font-semibold text-sm uppercase tracking-wider">
                  Powering Your World With the Best in Electronics
                </h3>

                <h1 className="text-3xl lg:text-4xl font-bold uppercase line-clamp-3 text-white">
                  {item.title}
                </h1>

                <p className="text-gray-400 line-clamp-3">{item.description}</p>

                <button
                  className="
                    inline-block
                    bg-linear-to-r from-red-500 to-purple-500
                    px-6 py-3
                    rounded-md
                    text-white font-medium
                    hover:opacity-90 transition
                  "
                  onClick={() => navigate("/Products")}
                >
                  Shop Now
                </button>
              </div>

              {/* IMAGE */}
              <div className="flex justify-center w-full lg:w-auto">
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="
                    w-56 sm:w-72 md:w-80 lg:w-104
                    rounded-full
                    hover:scale-105
                    transition-all
                    shadow-2xl shadow-red-400
                  "
                />
              </div>
            </div>
          </div>
        ))}
      </Slider>
      <Category />
    </div>
  );
};

export default Carousel;
