import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "../components/ProductCard.jsx";

gsap.registerPlugin(ScrollTrigger);

const trendingCollection = [
  {
    id: 1,
    name: "Oversized Sunglasses",
    description: "Bold, trendsetting frames that make a statement.",
    price: "$34.99",
    imageUrl:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=facearea&w=400&q=80",
  },
  {
    id: 2,
    name: "Chunky Sneakers",
    description: "Retro-inspired sneakers with modern comfort technology.",
    price: "$89.99",
    imageUrl:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=facearea&w=400&q=80",
  },
  {
    id: 3,
    name: "Denim Tote Bag",
    description: "Casual-chic denim tote, spacious and durable for daily use.",
    price: "$44.99",
    imageUrl:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=facearea&w=400&q=80",
  },
  {
    id: 4,
    name: "Silk Scarf",
    description: "Luxurious silk scarf to elevate any outfit effortlessly.",
    price: "$29.99",
    imageUrl:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=facearea&w=400&q=80",
  },
  {
    id: 5,
    name: "Leather Belt",
    description: "Minimalist genuine leather belt with a brushed metal buckle.",
    price: "$39.99",
    imageUrl:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=facearea&w=400&q=80",
  },
];

function TrendingCollectionPage() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const decorRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: -40 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
    ).fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
      "-=0.3"
    ).fromTo(
      decorRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.6, ease: "power3.inOut" },
      "-=0.2"
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <main className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      {/* Background gradient accent */}
      <div className="fixed top-0 left-0 w-full h-[500px] bg-gradient-to-b from-amber-50/50 via-amber-50/20 to-transparent pointer-events-none -z-10" />

      {/* Header Section */}
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-2">
          <span className="text-sm font-medium text-amber-600 uppercase tracking-[3px]">
            Hottest Picks
          </span>
          <span className="text-gray-300 text-sm">|</span>
          <span className="text-sm text-gray-400">{trendingCollection.length} Items</span>
        </div>
        <h1
          ref={titleRef}
          className="text-4xl sm:text-5xl mt-12 font-extrabold text-gray-900 tracking-tight mb-3"
        >
          Trending Collection
        </h1>
        <p
          ref={subtitleRef}
          className="text-gray-500 text-base sm:text-lg max-w-xl leading-relaxed"
        >
          The season's most sought-after pieces — curated for those who set the trends.
        </p>
        <div
          ref={decorRef}
          className="h-1 w-24 bg-amber-500 rounded-full mt-4 origin-left"
        />
      </div>

      {/* Filter / Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Filter:</span>
          <button className="px-4 py-1.5 text-sm rounded-full bg-amber-50 text-amber-700 font-medium border border-amber-100 hover:bg-amber-100 transition-colors">
            All
          </button>
          <button className="px-4 py-1.5 text-sm rounded-full bg-gray-50 text-gray-600 font-medium border border-gray-100 hover:bg-gray-100 transition-colors">
            Accessories
          </button>
          <button className="px-4 py-1.5 text-sm rounded-full bg-gray-50 text-gray-600 font-medium border border-gray-100 hover:bg-gray-100 transition-colors">
            Bags
          </button>
          <button className="px-4 py-1.5 text-sm rounded-full bg-gray-50 text-gray-600 font-medium border border-gray-100 hover:bg-gray-100 transition-colors">
            Footwear
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Sort by:</span>
          <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-200">
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Name</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
        {trendingCollection.map((item, idx) => (
          <ProductCard
            key={item.id}
            item={item}
            index={idx}
            accentColor="#d97706"
            badgeLabel={idx === 0 ? "Trending" : undefined}
          />
        ))}
      </div>
    </main>
  );
}

export default TrendingCollectionPage;