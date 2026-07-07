import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "../components/ProductCard.jsx";

gsap.registerPlugin(ScrollTrigger);

const menCollection = [
  {
    id: 1,
    name: "Classic Denim Jacket",
    description: "A wardrobe staple with a modern fit. Perfect for any season.",
    price: "$69.99",
    imageUrl:
      "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?q=80&w=669&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    name: "Slim Fit Chinos",
    description: "Versatile and comfortable chinos for work or casual wear.",
    price: "$49.99",
    imageUrl:
      "https://images.unsplash.com/photo-1623200693945-ec1e9991039a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVucyUyMHNsaW0lMjBmaXQlMjBjaGlub3N8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 3,
    name: "Tailored Linen Shirt",
    description: "Lightweight linen, perfect for the warmer months.",
    price: "$39.99",
    imageUrl:
      "https://images.unsplash.com/photo-1740711152088-88a009e877bb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWVucyUyMHNoaXJ0fGVufDB8fDB8fHww",
  },
  {
    id: 4,
    name: "Essential Crewneck Tee",
    description: "Premium cotton tee—soft, breathable and fits just right.",
    price: "$19.99",
    imageUrl:
      "https://images.unsplash.com/photo-1759572095329-1dcf9522762b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8RXNzZW50aWFsJTIwQ3Jld25lY2slMjBUZWV8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 5,
    name: "Smart Bomber Jacket",
    description: "A classic bomber with a clean modern design.",
    price: "$59.99",
    imageUrl:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U21hcnQlMjBCb21iZXIlMjBKYWNrZXR8ZW58MHx8MHx8fDA%3D",
  },
];

function MenCollectionPage() {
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
      { opacity: 0, y: 40 },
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
      <div className="fixed top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-50/40 to-transparent pointer-events-none -z-10" />

      {/* Header Section */}
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-2">
          <span className="text-sm font-medium text-blue-600 uppercase tracking-[3px]">
            Collection 2026
          </span>
          <span className="text-gray-300 text-sm">|</span>
          <span className="text-sm text-gray-400">{menCollection.length} Items</span>
        </div>
        <h1
          ref={titleRef}
          className="text-4xl sm:text-5xl mt-12 font-extrabold text-gray-900 tracking-tight mb-3"
        >
          Men's Collection
        </h1>
        <p
          ref={subtitleRef}
          className="text-gray-500 text-base sm:text-lg max-w-xl leading-relaxed"
        >
          Curated essentials for the modern man — from timeless classics to everyday staples.
        </p>
        <div
          ref={decorRef}
          className="h-1 w-24 bg-blue-600 rounded-full mt-4 origin-left"
        />
      </div>

      {/* Filter / Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Filter:</span>
          <button className="px-4 py-1.5 text-sm rounded-full bg-blue-50 text-blue-700 font-medium border border-blue-100 hover:bg-blue-100 transition-colors">
            All
          </button>
          <button className="px-4 py-1.5 text-sm rounded-full bg-gray-50 text-gray-600 font-medium border border-gray-100 hover:bg-gray-100 transition-colors">
            Jackets
          </button>
          <button className="px-4 py-1.5 text-sm rounded-full bg-gray-50 text-gray-600 font-medium border border-gray-100 hover:bg-gray-100 transition-colors">
            Tops
          </button>
          <button className="px-4 py-1.5 text-sm rounded-full bg-gray-50 text-gray-600 font-medium border border-gray-100 hover:bg-gray-100 transition-colors">
            Bottoms
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Sort by:</span>
          <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-200">
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Name</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
        {menCollection.map((item, idx) => (
          <ProductCard
            key={item.id}
            item={item}
            index={idx}
            accentColor="#2563eb"
            badgeLabel={idx === 0 ? "New" : undefined}
          />
        ))}
      </div>
    </main>
  );
}

export default MenCollectionPage;