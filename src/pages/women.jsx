import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "../components/ProductCard.jsx";

gsap.registerPlugin(ScrollTrigger);

const womenCollection = [
  {
    id: 1,
    name: "Floral Midi Dress",
    description: "Elegant floral print midi dress, perfect for spring outings.",
    price: "$59.99",
    imageUrl:
      "https://images.unsplash.com/photo-1762154057377-cc9d3dd6900c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8RmxvcmFsJTIwTWlkaSUyMERyZXNzfGVufDB8fDB8fHww",
  },
  {
    id: 2,
    name: "Tailored Blazer",
    description: "A sharp, modern blazer that transitions from office to evening.",
    price: "$89.99",
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1675186049366-64a655f8f537?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VGFpbG9yZWQlMjBCbGF6ZXJ8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 3,
    name: "Cashmere Sweater",
    description: "Luxuriously soft cashmere for cozy, sophisticated layering.",
    price: "$79.99",
    imageUrl:
      "https://images.unsplash.com/photo-1759229874914-c1ffdb3ebd0c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fENhc2htZXJlJTIwU3dlYXRlcnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 4,
    name: "High-Waist Trousers",
    description: "Sleek high-waist trousers with a flattering tailored fit.",
    price: "$54.99",
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1675034372363-aefe8d1e35ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8SGlnaC1XYWlzdCUyMFRyb3VzZXJzfGVufDB8fDB8fHww",
  },
  {
    id: 5,
    name: "Leather Crossbody Bag",
    description: "Minimalist genuine leather bag, designed for everyday elegance.",
    price: "$69.99",
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1670984076180-22a6c8f27f2b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TGVhdGhlciUyMENyb3NzYm9keSUyMEJhZ3xlbnwwfHwwfHx8MA%3D%3D",
  },
];

function WomenCollectionPage() {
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
      <div className="fixed top-0 left-0 w-full h-[500px] bg-gradient-to-b from-rose-50/50 to-transparent pointer-events-none -z-10" />

      {/* Header Section */}
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-2">
          <span className="text-sm font-medium text-rose-600 uppercase tracking-[3px]">
            Collection 2026
          </span>
          <span className="text-gray-300 text-sm">|</span>
          <span className="text-sm text-gray-400">{womenCollection.length} Items</span>
        </div>
        <h1
          ref={titleRef}
          className="text-4xl sm:text-5xl mt-12 font-extrabold text-gray-900 tracking-tight mb-3"
        >
          Women's Collection
        </h1>
        <p
          ref={subtitleRef}
          className="text-gray-500 text-base sm:text-lg max-w-xl leading-relaxed"
        >
          Effortless elegance for every occasion — discover styles crafted for confidence.
        </p>
        <div
          ref={decorRef}
          className="h-1 w-24 bg-rose-500 rounded-full mt-4 origin-left"
        />
      </div>

      {/* Filter / Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Filter:</span>
          <button className="px-4 py-1.5 text-sm rounded-full bg-rose-50 text-rose-700 font-medium border border-rose-100 hover:bg-rose-100 transition-colors">
            All
          </button>
          <button className="px-4 py-1.5 text-sm rounded-full bg-gray-50 text-gray-600 font-medium border border-gray-100 hover:bg-gray-100 transition-colors">
            Dresses
          </button>
          <button className="px-4 py-1.5 text-sm rounded-full bg-gray-50 text-gray-600 font-medium border border-gray-100 hover:bg-gray-100 transition-colors">
            Tops
          </button>
          <button className="px-4 py-1.5 text-sm rounded-full bg-gray-50 text-gray-600 font-medium border border-gray-100 hover:bg-gray-100 transition-colors">
            Accessories
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Sort by:</span>
          <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-200">
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Name</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
        {womenCollection.map((item, idx) => (
          <ProductCard
            key={item.id}
            item={item}
            index={idx}
            accentColor="#e11d48"
            badgeLabel={idx === 0 ? "New" : undefined}
          />
        ))}
      </div>
    </main>
  );
}

export default WomenCollectionPage;