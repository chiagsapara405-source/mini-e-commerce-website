import { useRef, useLayoutEffect } from "react";
import { useNavigate } from "react-router";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1732464517966-adb6ebdc2865?auto=format&q=80&w=2400";

const frostedGlassStyle = {
  background: "rgba(255, 255, 255, 0.20)",
  boxShadow: "0 4px 32px 0 rgba(31, 38, 135, 0.15)",
  border: "1px solid rgba(255,255,255,0.22)",
  WebkitBackdropFilter: "blur(5px)",
  backdropFilter: "blur(5px)",
};

const labelStyle = {
  display: "inline-block",
  background: "#f7eede",
  color: "#b18348",
  fontWeight: 500,
  fontSize: "0.93rem",
  borderRadius: "16px",
  padding: "0.2rem 0.8rem 0.18rem 1.2rem",
  marginBottom: "0.8rem",
  boxShadow: "none",
  letterSpacing: "0.01em",
  verticalAlign: "middle"
};

const starStyle = {
  color: "#b18348",
  fontSize: "1em",
  marginRight: "0.44em",
  verticalAlign: "-0.1em"
};

// --- Custom button styles based on reference image ---
const shopNowBtnStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  background: "#111111",
  color: "#fff",
  border: "none",
  borderRadius: "11px",
  padding: "0.62em 1.3em 0.62em 1.15em", // top/right/bottom/left
  minWidth: "163px",
  minHeight: "42px",
  fontFamily: "inherit",
  fontWeight: 600,
  fontSize: "1.15rem",
  boxShadow: "0 0.5px 0 #e3e3e3",
  cursor: "pointer",
  transition: "box-shadow 0.12s, background 0.18s",
  outline: "none",
  gap: "1.1em"
};
const arrowIconStyle = {
  display: "inline-block",
  verticalAlign: "middle",
  marginLeft: "1.1em",
  color: "#dbdbdb",
  width: "22px",
  height: "22px"
};

const IntroPage = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const leftDivRef = useRef(null);
  const rightDivRef = useRef(null);
  const topDivRef = useRef(null);

  // Parallax scroll effect for left text box
  useLayoutEffect(() => {
    let requestId;
    let ticking = false;
    const el = leftDivRef.current;
    if (!el) return;

    function onScroll() {
      if (!ticking) {
        requestId = requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }

    function updateParallax() {
      const scrollY = window.scrollY || window.pageYOffset;
      // The stronger the divisor, the weaker the effect.
      const parallaxAmount = Math.min(scrollY * 0.3, 120);
      el.style.transform = `translateY(${parallaxAmount}px)`;
      ticking = false;
    }

    window.addEventListener("scroll", onScroll);
    // Initial set
    updateParallax();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (requestId) cancelAnimationFrame(requestId);
      // Clean up translate
      if (el) el.style.transform = "";
    };
  }, []);

  useGSAP(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.7, ease: "power2.out" },
    );

    gsap.fromTo(
      leftDivRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.4 },
    );

    gsap.fromTo(
      rightDivRef.current,
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.6 },
    );

    gsap.fromTo(
      topDivRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "power2.out", delay: 1 },
    );
  }, []);

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className="hero-background absolute inset-0"
        style={{
          backgroundImage: `url("${HERO_IMAGE}")`,
          filter: "grayscale(100%)"
        }}
      />

      <div ref={containerRef} className="relative z-10 min-h-screen w-full">
        <div
          ref={leftDivRef}
          className="absolute left-2 sm:left-4 bottom-6 sm:bottom-5 z-10 text-left rounded-xl p-3 sm:p-6 w-[350px] sm:w-[430px] min-h-[200px] max-w-lg mb-80 opacity-0 will-change-transform"
          style={frostedGlassStyle}
        >
          {/* Label */}
          <div style={labelStyle}>
            <span style={starStyle}>★</span>
            New Arrivals
          </div>
          {/* Headings */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontFamily: "'Georgia', 'Times New Roman', Times, serif",
                fontWeight: 700,
                fontSize: "2.25rem",
                color: "#161616",
                lineHeight: 1.1,
                marginRight: 0,
                display: "block"
              }}
            >
              Shop. Save.
            </span>
            <span style={{ height: "0.6em" }} aria-hidden="true"></span> {/* This adds vertical space */}
            <span
              style={{
                fontFamily: "'Georgia', 'Times New Roman', Times, serif",
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: "2.25rem",
                color: "#b18348",
                lineHeight: 1.1,
                display: "block",
                marginTop: "-0.22em",
                marginBottom: "0.27em"
              }}
            >
              Smile.
            </span>
          </div>
          {/* Subtext */}
          <p
            className="text-base sm:text-lg"
            style={{
              color: "#373737",
              fontWeight: 500,
              marginTop: "0.4rem",
              fontFamily: "system-ui, sans-serif"
            }}
          >
            Enjoy secure checkout, exclusive offers,<br />
            and a wide range of top brands
          </p>
        </div>
        <div
          ref={rightDivRef}
          className="absolute right-2 sm:right-4 bottom-5 sm:bottom-4 z-10 text-center rounded-xl p-2 sm:p-4 w-96 sm:w-120 h-48 sm:h-70 opacity-0"
          style={frostedGlassStyle}
        >
          <h2
            className="text-xl md:text-2xl lg:text-3xl font-bold text-black mb-2"
            style={{ fontFamily: "'Georgia', 'Times New Roman', Times, serif" }}
          >
            Welcome to Aura E-Commerce
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-800">
            Discover the latest in fashion, electronics, and more on our modern
            e-commerce platform. Browse curated collections, enjoy seamless
            checkout, and experience fast shipping all from the comfort of your
            home. Explore exclusive deals and new arrivals every day!
          </p>
        </div>
        <div
          ref={topDivRef}
          className="absolute right-2 sm:right-4 bottom-72 sm:bottom-80 z-10 text-center opacity-0"
        >
          {/* Shop now button styled to match image reference */}
          <button
            style={shopNowBtnStyle}
            className="shop-now-btn cursor-pointer"
            onClick={() => navigate("/trendingCollection")}
            aria-label="Shop now"
          >
            <span style={{ fontSize: "1.12em", fontWeight: 600, fontFamily: "inherit", letterSpacing: "0" }}>Shop now</span>
            <span style={arrowIconStyle}>
              {/* Right Arrow SVG (thin, slightly long, matching the image style) */}
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ display: "block" }}
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M6 11h10.2M15 8.2l2.7 2.8-2.7 2.8"
                  stroke="#dbdbdb"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default IntroPage;
