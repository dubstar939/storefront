import React, { useState, useEffect } from "react";
import { X, Star, ShoppingBag, Heart, Truck, RotateCcw } from "lucide-react";
import { Product } from "../types";
import { motion, AnimatePresence } from "framer-motion";

interface ProductQuickViewProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  isWishlisted: boolean;
  onAddToCart: (product: Product, size?: string, color?: string) => void;
  onToggleWishlist: (product: Product) => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  isOpen,
  onClose,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [sizeError, setSizeError] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.[0] || "");
      setSelectedColor(product.colors?.[0]?.name || "");
      setSizeError(false);
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes && product.sizes.length > 1) {
      setSizeError(true);
      return;
    }
    onAddToCart(product, selectedSize, selectedColor);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-8">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ type: "tween", duration: 0.25 }}
              className="relative w-full max-w-4xl bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[95vh] md:max-h-[85vh]"
            >
              {/* Close Button - Mobile */}
              <button
                onClick={onClose}
                className="md:hidden absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image */}
              <div className="md:w-1/2 aspect-square md:aspect-auto relative bg-neutral-100">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className={`h-full w-full bg-gradient-to-br ${product.gradient} flex items-center justify-center`}
                  >
                    <span className="text-white/25 text-5xl md:text-6xl font-black uppercase tracking-[0.2em] select-none">
                      {product.category.split(" ")[0]}
                    </span>
                  </div>
                )}

                {/* Wishlist */}
                <button
                  onClick={() => onToggleWishlist(product)}
                  className="hidden md:flex absolute top-4 right-4 p-2.5 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white transition-all items-center gap-2"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isWishlisted
                        ? "fill-rose-500 text-rose-500"
                        : "text-neutral-500"
                    }`}
                  />
                  <span className="text-[10px] font-bold tracking-wider uppercase pr-1">
                    {isWishlisted ? "Saved" : "Save"}
                  </span>
                </button>
              </div>

              {/* Product Info */}
              <div className="p-6 md:p-8 md:w-1/2 flex flex-col overflow-y-auto">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">
                    {product.category}
                  </span>
                  {product.isNew && (
                    <span className="bg-black text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5">
                      New
                    </span>
                  )}
                </div>

                <h2 className="text-xl md:text-2xl font-black text-neutral-900 uppercase tracking-tight mt-2 leading-tight">
                  {product.name}
                </h2>

                {/* Rating */}
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(product.rating)
                            ? "text-amber-500 fill-amber-500"
                            : "text-neutral-200"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-neutral-700">
                    {product.rating}
                  </span>
                  <span className="text-xs text-neutral-400">
                    ({product.reviews} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-3 mt-5">
                  <p className="text-2xl font-black text-neutral-900">
                    ${product.price.toFixed(2)}
                  </p>
                  {product.originalPrice && (
                    <p className="text-base text-neutral-400 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </p>
                  )}
                  {product.sale && (
                    <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 uppercase tracking-wider">
                      {Math.round(
                        ((product.originalPrice! - product.price) /
                          product.originalPrice!) *
                          100
                      )}
                      % Off
                    </span>
                  )}
                </div>

                <p className="mt-5 text-sm text-neutral-600 leading-relaxed">
                  {product.description}
                </p>

                {/* Color */}
                {product.colors && product.colors.length > 0 && (
                  <div className="mt-6">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">
                      Color:{" "}
                      <span className="text-neutral-800">{selectedColor}</span>
                    </span>
                    <div className="flex gap-2 mt-2.5">
                      {product.colors.map((color) => (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(color.name)}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${
                            selectedColor === color.name
                              ? "border-black ring-2 ring-offset-2 ring-black/20"
                              : "border-neutral-200 hover:border-neutral-400"
                          } ${color.class}`}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Size */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">
                        Size:{" "}
                        <span className="text-neutral-800">
                          {selectedSize || "Select"}
                        </span>
                      </span>
                      {sizeError && (
                        <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider">
                          Please select a size
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-4 gap-2 mt-2.5">
                      {product.sizes.map((sz) => (
                        <button
                          key={sz}
                          onClick={() => {
                            setSelectedSize(sz);
                            setSizeError(false);
                          }}
                          className={`text-xs font-bold py-3 border tracking-[0.1em] uppercase transition-all ${
                            selectedSize === sz
                              ? "border-black bg-black text-white"
                              : "border-neutral-200 text-neutral-700 hover:border-black"
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add to Bag */}
                <div className="mt-8">
                  {product.inStock ? (
                    <button
                      onClick={handleAddToCart}
                      className="w-full bg-black text-white text-[11px] font-bold tracking-[0.18em] py-4 hover:bg-neutral-800 transition-colors uppercase flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" /> Add To Bag
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full bg-neutral-100 text-neutral-400 text-[11px] font-bold tracking-[0.18em] py-4 uppercase cursor-not-allowed"
                    >
                      Sold Out
                    </button>
                  )}
                </div>

                {/* Shipping Info */}
                <div className="mt-6 flex flex-col gap-3 pt-5 border-t border-neutral-100">
                  <div className="flex items-center gap-3 text-neutral-600">
                    <Truck className="w-4 h-4 text-neutral-400" />
                    <span className="text-[11px] font-medium">
                      Free shipping on orders $75+
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-neutral-600">
                    <RotateCcw className="w-4 h-4 text-neutral-400" />
                    <span className="text-[11px] font-medium">
                      30-day returns on unworn items
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
