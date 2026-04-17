import React from "react";
import { X, Heart, ShoppingBag, Trash } from "lucide-react";
import { Product } from "../types";
import { motion, AnimatePresence } from "framer-motion";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onAddToCart: (product: Product) => void;
  onRemoveWishlist: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  onAddToCart,
  onRemoveWishlist,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-neutral-100">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-neutral-900">
                  Wishlist ({wishlist.length})
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-neutral-400 hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {wishlist.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-neutral-400 p-8">
                  <Heart className="w-12 h-12 stroke-1 text-neutral-200 mb-4" />
                  <p className="text-sm font-semibold uppercase tracking-[0.15em]">
                    Nothing saved yet
                  </p>
                  <p className="text-xs text-neutral-400 mt-1 text-center">
                    Tap the heart on any product to save it for later.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-neutral-50">
                  {wishlist.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-5"
                    >
                      <div
                        className={`w-20 aspect-[3/4] bg-gradient-to-br ${item.gradient} shrink-0 bg-neutral-100`}
                      />

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-[11px] font-bold text-neutral-900 uppercase tracking-wider line-clamp-1">
                            {item.name}
                          </h4>
                          <p className="text-[10px] text-neutral-400 mt-0.5 uppercase tracking-wider">
                            {item.category}
                          </p>
                          <p className="text-sm font-bold text-neutral-900 mt-2">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 mt-3">
                          <button
                            onClick={() => onAddToCart(item)}
                            disabled={!item.inStock}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[10px] font-bold uppercase tracking-[0.15em] transition-all ${
                              item.inStock
                                ? "bg-black text-white hover:bg-neutral-800"
                                : "bg-neutral-200 text-neutral-400 cursor-not-allowed"
                            }`}
                          >
                            <ShoppingBag className="w-3 h-3" />
                            {item.inStock ? "Add To Bag" : "Sold Out"}
                          </button>
                          <button
                            onClick={() => onRemoveWishlist(item)}
                            className="p-2.5 border border-neutral-200 text-neutral-400 hover:text-red-500 hover:border-red-200 transition-all"
                          >
                            <Trash className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
