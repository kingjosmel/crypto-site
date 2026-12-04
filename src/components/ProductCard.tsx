"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { conditionLabel, formatPrice, type Product } from "@/lib/api";
import { addToCart } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];
  const [quickAdded, setQuickAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize =
      product.sizes && product.sizes.length > 0 && product.sizes[0] !== "One Size"
        ? product.sizes[0]
        : undefined;
    const formattedName = defaultSize ? `${product.name} · Size ${defaultSize}` : product.name;

    try {
      addToCart({
        productId: product._id,
        slug: product.slug,
        name: formattedName,
        priceCents: product.priceCents,
        originalPriceCents: product.originalPriceCents,
        imageUrl: image?.url,
        size: defaultSize,
      });
      setQuickAdded(true);
      setTimeout(() => {
        setQuickAdded(false);
      }, 2200);
    } catch (err) {
      console.error("Quick add failed:", err);
    }
  };

  return (
    <article className="group relative flex flex-col bg-white border border-[#e5e5e5] hover:border-[#999999] transition-all duration-300 rounded-xs overflow-hidden shadow-2xs hover:shadow-md">
      {/* Product Image Frame (4:5 studio proportion matching white background) */}
      <div className="relative aspect-4/5 w-full bg-white overflow-hidden block">
        <Link
          href={`/product/${product.slug}`}
          className="absolute inset-0 block"
          aria-label={`View ${product.name}`}
        >
          {image ? (
            <Image
              src={image.url}
              alt={image.alt || product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
              quality={95}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-104"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400">
              No image
            </div>
          )}
        </Link>

        {/* Condition tag */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          <span className="text-[10px] font-mono tracking-wider uppercase bg-white/95 backdrop-blur-xs text-neutral-800 px-2 py-0.5 border border-[#d4d4d4] rounded-xs font-medium shadow-2xs">
            {conditionLabel(product.condition)}
          </span>
        </div>

        {/* Black Friday Discount Tag */}
        {product.originalPriceCents && product.originalPriceCents > product.priceCents && (
          <div className="absolute top-3 right-3 z-10 pointer-events-none">
            <span
              className="text-[10px] font-mono tracking-wider uppercase bg-[#b91c1c] text-white px-2 py-0.5 rounded-xs font-bold shadow-2xs tabular-nums"
              style={{ color: "#ffffff" }}
            >
              -{product.discountPercent || Math.round(((product.originalPriceCents - product.priceCents) / product.originalPriceCents) * 100)}%
            </span>
          </div>
        )}

        {/* Quick Add Hover Overlay Button (Adds to bag without leaving or opening drawer) */}
        <div
          className={`absolute inset-x-3 bottom-3 transition-all duration-200 z-10 pointer-events-auto ${
            quickAdded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
          }`}
        >
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full text-white text-[11px] font-semibold uppercase tracking-wider py-3 px-4 backdrop-blur-xs transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer rounded-xs"
            style={{
              color: "#ffffff",
              backgroundColor: quickAdded ? "#047857" : "rgba(10, 10, 10, 0.95)",
            }}
          >
            {quickAdded ? (
              <>
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-white" style={{ color: "#ffffff" }}>Added to Bag</span>
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="text-white" style={{ color: "#ffffff" }}>Quick Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3 bg-white">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#666666] block mb-1">
            {product.brand}
          </span>
          <h3 className="text-[14px] font-medium text-neutral-950 leading-snug line-clamp-1 group-hover:text-neutral-700 transition-colors">
            <Link href={`/product/${product.slug}`}>
              {product.name}
            </Link>
          </h3>
          <p className="text-[11.5px] text-neutral-500 mt-1 line-clamp-1">
            {product.sizes?.length ? `Sizes: ${product.sizes.join(", ")}` : "Authentic Luxury Leather"}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#e2e2e2]">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="font-mono text-sm font-bold text-[#b91c1c] tabular-nums">
              {formatPrice(product.priceCents)}
            </span>
            {product.originalPriceCents && product.originalPriceCents > product.priceCents && (
              <span className="font-mono text-xs text-neutral-400 line-through tabular-nums">
                {formatPrice(product.originalPriceCents)}
              </span>
            )}
          </div>
          {product.originalPriceCents && product.originalPriceCents > product.priceCents && (
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-neutral-600 shrink-0 tabular-nums">
              Save {formatPrice(product.originalPriceCents - product.priceCents).replace(".00", "")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
