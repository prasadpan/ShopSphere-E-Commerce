import { useState, useEffect } from "react";
import CategorySection from "../components/CategorySection";
import FeaturedProducts from "../components/FeaturedProducts";
import heroBanner from "../assets/hero-banner.jpg";
import heroBanner2 from "../assets/hero-banner-2.jpg";

const HERO_SLIDES = [
  {
    id: 1,
    badge: "New Season Arrivals",
    titleTop: "Discover Your Next",
    titleHighlight: "Favorite Product",
    subtitle:
      "Explore amazing products and discover new trends with ShopSphere.",
    bgImage: heroBanner,
    bgClass: "from-[#d7e6f7] to-[#083072]",
  },
  {
    id: 2,
    badge: "Cozy Home Collection",
    titleTop: "Brighten Up",
    titleHighlight: "Your Cozy Space",
    subtitle:
      "Minimalist lighting, ceramic mugs, and warm scents for everyday comfort.",
    bgImage: heroBanner2,
    bgClass: "from-[#e2f5f0] to-[#d5ece7]",
  },
];

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Slider Section */}
      <section className="relative w-full overflow-hidden">
        {/* Slides Track */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {HERO_SLIDES.map((slide) => (
            <div
              key={slide.id}
              className={`relative w-full shrink-0 bg-gradient-to-r ${slide.bgClass}`}
            >
              <img
                src={slide.bgImage}
                alt={slide.titleHighlight}
                className="block h-[380px] w-full object-cover object-right sm:h-[460px] md:h-[520px] lg:h-[660px] lg:object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/55 to-transparent" />

              <div className="absolute inset-0 z-10 flex items-center">
                <div className="mx-auto w-full max-w-7xl px-6">
                  <div className="max-w-xl text-center md:text-left">
                    <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                      {slide.badge}
                    </span>
                    <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl md:text-6xl">
                      {slide.titleTop}
                      <span className="block text-blue-600">
                        {slide.titleHighlight}
                      </span>
                    </h1>
                    <p className="mt-4 text-base text-slate-700 sm:mt-6 sm:text-lg">
                      {slide.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Indicator Dots */}
        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-3 rounded-full transition-all duration-100 ${
                currentSlide === idx
                  ? "w-9 bg-blue-600 shadow-sm"
                  : "w-3 bg-white/80 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Categories Component */}
      <CategorySection />
      {/* FeaturedProducts Component */}
      <FeaturedProducts />
    </div>
  );
}

export default Home;
