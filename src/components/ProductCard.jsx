import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart } from 'lucide-react';
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useToast } from "./Toast.jsx";

gsap.registerPlugin(ScrollTrigger);

function ProductCard({ item, index, accentColor, badgeLabel }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToast } = useToast();

  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const btnRef = useRef(null);
  const heartRef = useRef(null);
  const priceRef = useRef(null);

  // Card entrance animation with alternating direction
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const direction = index % 2 === 0 ? -30 : 30;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 60, x: direction, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [index]);

  // Price counter animation on scroll reveal
  useEffect(() => {
    const priceEl = priceRef.current;
    if (!priceEl) return;

    const priceNum = parseFloat(item.price.replace("$", ""));
    let animated = false;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: "top 85%",
        onEnter: () => {
          if (animated) return;
          animated = true;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: priceNum,
            duration: 1.2,
            ease: "power2.out",
            onUpdate: () => {
              priceEl.textContent = `$${obj.val.toFixed(2)}`;
            },
          });
        },
      });
    }, cardRef.current);

    return () => ctx.revert();
  }, [item.price]);

  // Heart beat animation on click
  const handleWishlistToggle = () => {
    toggleWishlist(item);
    if (heartRef.current) {
      const tl = gsap.timeline();
      tl.to(heartRef.current, { scale: 1.4, duration: 0.15, ease: "power2.out" })
        .to(heartRef.current, { scale: 1, duration: 0.3, ease: "elastic.out(1, 0.4)" });
    }
    if (!isWishlisted(item.id)) {
      addToast(`${item.name} added to wishlist`, "success");
    } else {
      addToast(`${item.name} removed from wishlist`, "info");
    }
  };

  // Add to cart with micro-feedback
  const handleAddToCart = () => {
    addToCart(item);
    addToast(`${item.name} added to cart!`, "success");

    // Button micro-animation
    if (btnRef.current) {
      const tl = gsap.timeline();
      tl.to(btnRef.current, { scale: 0.9, duration: 0.1, ease: "power2.in" })
        .to(btnRef.current, { scale: 1, duration: 0.2, ease: "back.out(2)" })
        .to(btnRef.current, { borderColor: "#22c55e", color: "#22c55e", duration: 0.15 }, "-=0.1")
        .to(btnRef.current, { borderColor: "", color: "", duration: 0.3, delay: 0.6 });
    }
  };

  const wishlisted = isWishlisted(item.id);
  const badgeBg = accentColor
    ? accentColor
    : "#111827";

  return (
    <div
      ref={cardRef}
      className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        {badgeLabel && (
          <span
            className="absolute top-4 left-4 z-10 text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest uppercase shadow-md"
            style={{ backgroundColor: badgeBg }}
          >
            {badgeLabel}
          </span>
        )}

        {/* Wishlist Heart Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm ${
            wishlisted
              ? "bg-red-50 shadow-md"
              : "bg-white/80 hover:bg-white shadow-sm"
          }`}
          aria-label={wishlisted ? `Remove ${item.name} from wishlist` : `Add ${item.name} to wishlist`}
        >
          <Heart
            ref={heartRef}
            strokeWidth={2}
            className={`w-4.5 h-4.5 transition-colors ${
              wishlisted ? "fill-red-500 text-red-500" : "text-gray-600 hover:text-red-400"
            }`}
          />
        </button>

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <span className="px-5 py-2.5 bg-white/90 backdrop-blur-sm text-gray-900 text-sm font-semibold rounded-xl shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            Quick View
          </span>
        </div>

        <img
          ref={imgRef}
          src={item.imageUrl}
          alt={item.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Star Rating */}
        <div className="flex items-center gap-0.5 mb-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={`w-3.5 h-3.5 ${
                star <= 4 ? "text-yellow-400" : "text-gray-200"
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-[10px] text-gray-400 ml-1.5 font-medium">(24)</span>
        </div>

        <h2 className="text-lg font-bold text-gray-900 mb-1 leading-snug">
          {item.name}
        </h2>
        <p className="text-gray-500 text-sm mb-4 flex-1 leading-relaxed line-clamp-2">
          {item.description}
        </p>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-50">
          <span
            ref={priceRef}
            className="text-xl font-bold text-gray-900 tabular-nums"
          >
            {item.price}
          </span>
          <button
            ref={btnRef}
            onClick={handleAddToCart}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 border-2 border-neutral-900 text-neutral-900 text-sm font-semibold rounded-xl transition-all duration-200 hover:bg-neutral-900 hover:text-white hover:shadow-lg active:scale-95"
            aria-label={`Add ${item.name} to cart`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;