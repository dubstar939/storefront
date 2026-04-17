import React, { useState } from "react";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  wishlistCount: number;
  cartCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  categories: string[];
  selectedCategory: string[];
  onToggleCategory: (cat: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  wishlistCount,
  cartCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onToggleCategory,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <div className="w-full">
      {/* Promo Banner */}
      <div className="bg-black text-white text-[10px] py-2 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap justify-center gap-8 font-bold tracking-[0.2em] uppercase">
          <span>Free Shipping On Orders $75+</span>
          <span className="opacity-30">✦</span>
          <span>New Drop: Summer 2026 Collection</span>
          <span className="opacity-30">✦</span>
          <span className="text-amber-300">Members Get 15% Off — Sign Up</span>
          <span className="opacity-30">✦</span>
          <span>Free Shipping On Orders $75+</span>
          <span className="opacity-30">✦</span>
          <span>New Drop: Summer 2026 Collection</span>
          <span className="opacity-30">✦</span>
          <span className="text-amber-300">Members Get 15% Off — Sign Up</span>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-neutral-100">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 md:h-16 items-center justify-between gap-4">
            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 -ml-2 text-neutral-700"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Logo */}
            <button
              onClick={() => onToggleCategory("")}
              className="flex items-center gap-0 select-none"
            >
              <span className="text-lg md:text-xl font-black tracking-[0.15em] text-black uppercase">
                TCT
              </span>
              <span className="hidden sm:block w-px h-5 bg-neutral-200 mx-2" />
              <span className="hidden sm:block text-[10px] font-bold tracking-[0.3em] text-neutral-400 uppercase">
                Third Coast Threads
              </span>
            </button>

            {/* Desktop Nav Categories */}
            <nav className="hidden md:flex items-center gap-8 flex-1 justify-center">
              <button
                onClick={() => onToggleCategory("")}
                className={`text-[11px] font-bold tracking-[0.18em] uppercase pb-1 border-b-2 transition-all duration-200 ${
                  selectedCategory.length === 0
                    ? "border-black text-black"
                    : "border-transparent text-neutral-400 hover:text-black"
                }`}
              >
                New Arrivals
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => onToggleCategory(cat)}
                  className={`text-[11px] font-bold tracking-[0.18em] uppercase pb-1 border-b-2 transition-all duration-200 ${
                    selectedCategory.includes(cat)
                      ? "border-black text-black"
                      : "border-transparent text-neutral-400 hover:text-black"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1 md:gap-2">
              {/* Mobile Search Toggle */}
              <button
                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                className="md:hidden p-2 text-neutral-700"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Desktop Search */}
              <div className="hidden md:block relative w-52 lg:w-64">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                  <Search className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search..."
                  className="w-full rounded-none bg-neutral-50 border-0 border-b border-neutral-200 py-2 pl-9 pr-3 text-[11px] uppercase tracking-widest text-neutral-900 placeholder-neutral-400 focus:border-black focus:outline-none focus:ring-0 transition-colors"
                />
              </div>

              {/* Wishlist */}
              <button
                onClick={onOpenWishlist}
                className="relative p-2 text-neutral-600 hover:text-black transition-colors"
              >
                <Heart className="h-[18px] w-[18px]" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[9px] font-bold text-white">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart */}
              <button
                onClick={onOpenCart}
                className="relative p-2 text-neutral-600 hover:text-black transition-colors"
              >
                <ShoppingBag className="h-[18px] w-[18px]" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[9px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <AnimatePresence>
          {mobileSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-neutral-100 overflow-hidden"
            >
              <div className="px-4 py-3">
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                    <Search className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search products..."
                    autoFocus
                    className="w-full rounded-none bg-neutral-50 border-0 border-b border-neutral-200 py-2 pl-9 pr-3 text-[11px] uppercase tracking-widest text-neutral-900 placeholder-neutral-400 focus:border-black focus:outline-none"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Category Scroll */}
        <div className="flex md:hidden items-center gap-4 overflow-x-auto px-4 py-2.5 border-t border-neutral-100 text-[10px] font-bold tracking-[0.15em] uppercase text-neutral-400 hide-scrollbar">
          <button
            onClick={() => onToggleCategory("")}
            className={`whitespace-nowrap ${
              selectedCategory.length === 0
                ? "text-black underline underline-offset-4"
                : ""
            }`}
          >
            New
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onToggleCategory(cat)}
              className={`whitespace-nowrap ${
                selectedCategory.includes(cat)
                  ? "text-black underline underline-offset-4"
                  : ""
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-neutral-100">
                <span className="text-lg font-black tracking-[0.15em] text-black uppercase">
                  Menu
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-neutral-400 hover:text-black"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5 space-y-1">
                <button
                  onClick={() => {
                    onToggleCategory("");
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left text-[12px] font-bold tracking-[0.18em] uppercase py-3 border-b border-neutral-50 ${
                    selectedCategory.length === 0
                      ? "text-black"
                      : "text-neutral-500"
                  }`}
                >
                  New Arrivals
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      onToggleCategory(cat);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left text-[12px] font-bold tracking-[0.18em] uppercase py-3 border-b border-neutral-50 ${
                      selectedCategory.includes(cat)
                        ? "text-black"
                        : "text-neutral-500"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
