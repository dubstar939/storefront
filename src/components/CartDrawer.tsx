import React, { useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle } from "lucide-react";
import { CartItem } from "../types";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: number, qty: number) => void;
  onRemoveItem: (id: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const freeShippingThreshold = 75;
  const delivery = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 5.95;
  const totalCost = subtotal + delivery;
  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setCheckingOut(true);
    setTimeout(() => {
      setCheckingOut(false);
      setOrderComplete(true);
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
      });
      setTimeout(() => {
        setOrderComplete(false);
        onClearCart();
        onClose();
      }, 3000);
    }, 1500);
  };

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
                <ShoppingBag className="w-5 h-5 text-black" />
                <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-neutral-900">
                  Your Bag ({cartItemCount})
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-neutral-400 hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Shipping Progress */}
            {subtotal > 0 && subtotal < freeShippingThreshold && (
              <div className="px-5 py-3 bg-neutral-50 border-b border-neutral-100">
                <div className="flex justify-between text-[10px] font-bold tracking-[0.12em] uppercase text-neutral-600 mb-2">
                  <span>Free Shipping</span>
                  <span>${(freeShippingThreshold - subtotal).toFixed(2)} away</span>
                </div>
                <div className="w-full h-1 bg-neutral-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-black transition-all duration-500"
                    style={{ width: `${(subtotal / freeShippingThreshold) * 100}%` }}
                  />
                </div>
              </div>
            )}
            {subtotal >= freeShippingThreshold && (
              <div className="bg-green-50 px-5 py-3 text-[10px] font-bold tracking-[0.12em] uppercase text-green-700 border-b border-green-100 flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5" /> Free Shipping Unlocked!
              </div>
            )}

            {orderComplete ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4"
                >
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </motion.div>
                <h3 className="text-xl font-black text-neutral-900 uppercase tracking-wider">
                  Order Confirmed
                </h3>
                <p className="mt-2 text-sm text-neutral-500 max-w-xs">
                  Thanks for your order! We'll get it ready within 24 hours.
                </p>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-neutral-400">
                <ShoppingBag className="w-10 h-10 mb-3 stroke-1 text-neutral-200" />
                <p className="text-sm font-semibold uppercase tracking-[0.15em]">
                  Your bag is empty
                </p>
                <button
                  onClick={onClose}
                  className="mt-5 bg-black text-white text-[10px] font-bold uppercase tracking-[0.15em] py-3 px-8 hover:bg-neutral-800 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto">
                  {cartItems.map((item, index) => (
                    <div
                      key={`${item.id}-${index}`}
                      className="flex gap-4 p-5 border-b border-neutral-50 last:border-0"
                    >
                      {/* Item Image */}
                      <div
                        className={`w-[80px] aspect-[3/4] bg-gradient-to-br ${item.gradient} shrink-0 bg-neutral-100`}
                      />

                      <div className="flex-1 flex flex-col">
                        <div className="flex-1">
                          <h4 className="text-[11px] font-bold text-neutral-900 uppercase tracking-wider line-clamp-1">
                            {item.name}
                          </h4>
                          <p className="text-[10px] text-neutral-400 mt-0.5 uppercase tracking-wider">
                            {item.category}
                          </p>
                          {(item.selectedSize || item.selectedColor) && (
                            <div className="flex gap-2 mt-1.5 text-[10px] font-medium text-neutral-500 uppercase tracking-wider">
                              {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                              {item.selectedColor && <span>· {item.selectedColor}</span>}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-neutral-200">
                            <button
                              onClick={() =>
                                onUpdateQuantity(item.id, item.quantity - 1)
                              }
                              className="p-2 hover:bg-neutral-50 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs font-bold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                onUpdateQuantity(item.id, item.quantity + 1)
                              }
                              className="p-2 hover:bg-neutral-50 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <p className="text-sm font-bold text-neutral-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="self-start text-[10px] font-bold tracking-[0.15em] uppercase text-neutral-400 hover:text-red-500 transition-colors mt-2 flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t border-neutral-100 p-5 bg-neutral-50">
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-neutral-500">Subtotal</span>
                      <span className="font-bold">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-neutral-500">Shipping</span>
                      <span className="font-bold">
                        {delivery === 0 ? "FREE" : `$${delivery.toFixed(2)}`}
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-neutral-200 pt-3 mb-4 flex justify-between items-baseline">
                    <span className="text-sm font-bold uppercase tracking-[0.15em]">
                      Total
                    </span>
                    <span className="text-xl font-black">${totalCost.toFixed(2)}</span>
                  </div>
                  <button
                    disabled={checkingOut}
                    onClick={handleCheckout}
                    className="w-full bg-black hover:bg-neutral-800 text-white font-bold text-[11px] uppercase tracking-[0.18em] py-4 transition-all disabled:bg-neutral-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {checkingOut ? (
                      <span className="animate-pulse">Processing...</span>
                    ) : (
                      "Checkout"
                    )}
                  </button>
                  <p className="text-center text-[10px] text-neutral-400 mt-2 uppercase tracking-wider">
                    Taxes calculated at checkout
                  </p>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
