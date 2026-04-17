import React, { useState } from "react";
import { Heart, ShoppingBag, Plus, Eye } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onAddToCart: (product: Product, size?: string, color?: string) => void;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) => {
  const [selectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors && product.colors.length > 0 ? product.colors[0].name : ""
  );
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleAddToCart = (size: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, size, selectedColor);
    setShowQuickAdd(false);
  };

  const handleQuickAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.sizes && product.sizes.length > 1) {
      setShowQuickAdd(true);
    } else {
      onAddToCart(product, product.sizes?.[0], selectedColor);
    }
  };

  return (
    <div className="group cursor-pointer" onClick={() => onQuickView(product)}>
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 mb-3">
        {/* Product Image or Gradient */}
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className={`h-full w-full object-cover product-image ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
          />
        ) : (
          <div
            className={`h-full w-full bg-gradient-to-br ${product.gradient} product-image flex items-center justify-center`}
          >
            <span className="text-white/25 font-black tracking-widest text-[14px] md:text-sm uppercase select-none">
              {product.category}
            </span>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className="absolute top-2 right-2 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white transition-all group/heart"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-3.5 h-3.5 transition-all ${
              isWishlisted
                ? "fill-rose-500 text-rose-500"
                : "text-neutral-500 group-hover/heart:text-neutral-900"
            }`}
          />
        </button>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isNew && (
            <span className="bg-black text-white text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-1">
              New
            </span>
          )}
          {product.popular && !product.isNew && (
            <span className="bg-amber-500 text-white text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-1">
              Trending
            </span>
          )}
          {product.sale && (
            <span className="bg-red-600 text-white text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-1">
              Sale
            </span>
          )}
          {!product.inStock && (
            <span className="bg-neutral-500 text-white text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-1">
              Sold Out
            </span>
          )}
        </div>

        {/* Quick Add Bar (Desktop) */}
        {product.inStock && (
          <div className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden md:block border-t border-neutral-100">
            {!showQuickAdd ? (
              <button
                onClick={handleQuickAddClick}
                className="w-full bg-black text-white text-[10px] font-bold tracking-[0.15em] py-3.5 hover:bg-neutral-800 transition-colors uppercase flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3 h-3" /> Quick Add
              </button>
            ) : (
              <div className="p-3">
                <p className="text-[9px] font-bold tracking-[0.15em] uppercase text-neutral-400 mb-2">
                  Select Size
                </p>
                <div className="flex flex-wrap gap-1">
                  {product.sizes?.map((sz) => (
                    <button
                      key={sz}
                      onClick={(e) => handleAddToCart(sz, e)}
                      className={`text-[10px] font-bold border px-3 py-1.5 tracking-[0.1em] uppercase transition-all ${
                        selectedSize === sz
                          ? "border-black bg-black text-white"
                          : "border-neutral-200 hover:border-black bg-white"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowQuickAdd(false);
                  }}
                  className="text-[9px] font-bold tracking-[0.15em] uppercase text-neutral-400 hover:text-black mt-2 w-full text-center"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}

        {/* Mobile Add Button */}
        {product.inStock && (
          <button
            onClick={handleQuickAddClick}
            className="md:hidden absolute bottom-2 right-2 p-2.5 bg-white shadow-lg rounded-full text-black hover:bg-neutral-50 border border-neutral-100"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col gap-1">
        {/* Color Swatches */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex gap-1.5 mb-0.5">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedColor(color.name);
                }}
                className={`w-3 h-3 rounded-full border border-neutral-200 transition-all ${
                  selectedColor === color.name
                    ? "ring-[2.5px] ring-black ring-offset-[1px]"
                    : ""
                } ${color.class}`}
                title={color.name}
              />
            ))}
          </div>
        )}

        {/* Name */}
        <h3 className="text-[11px] font-semibold tracking-[0.05em] text-neutral-900 line-clamp-2 leading-snug group-hover:underline underline-offset-2">
          {product.name}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-2 mt-0.5">
          <p className="text-sm font-bold text-neutral-900">
            ${product.price.toFixed(2)}
          </p>
          {product.originalPrice && (
            <p className="text-xs text-neutral-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </p>
          )}
          {product.sale && (
            <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider">
              Save ${(product.originalPrice! - product.price).toFixed(2)}
            </span>
          )}
        </div>

        {/* Reviews */}
        <div className="flex items-center gap-1 mt-0.5">
          <Eye className="w-3 h-3 text-neutral-300" />
          <span className="text-[10px] font-medium text-neutral-400">
            {product.reviews}
          </span>
          <span className="text-[10px] font-bold text-neutral-900 ml-1">
            ★ {product.rating}
          </span>
        </div>
      </div>
    </div>
  );
};
