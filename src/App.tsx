import { useState, useMemo } from "react";
import { products } from "./data/products";
import { Product, CartItem, FilterState } from "./types";
import { Navbar } from "./components/Navbar";
import { ProductCard } from "./components/ProductCard";
import { FiltersSidebar } from "./components/FiltersSidebar";
import { CartDrawer } from "./components/CartDrawer";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { ProductQuickView } from "./components/ProductQuickView";
import { Sparkles, ArrowRight, Zap, Mail, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [emailInput, setEmailInput] = useState("");
  const [emailSubscribed, setEmailSubscribed] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    search: "",
    category: [],
    priceRange: [0, 200],
    sortBy: "featured",
  });

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.category)));
  }, []);

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSearch =
          product.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          product.description.toLowerCase().includes(filters.search.toLowerCase()) ||
          product.tags.some((t) => t.toLowerCase().includes(filters.search.toLowerCase()));

        const matchesCategory =
          filters.category.length === 0 || filters.category.includes(product.category);

        const matchesPrice =
          product.price >= filters.priceRange[0] &&
          product.price <= filters.priceRange[1];

        return matchesSearch && matchesCategory && matchesPrice;
      })
      .sort((a, b) => {
        if (filters.sortBy === "price-asc") return a.price - b.price;
        if (filters.sortBy === "price-desc") return b.price - a.price;
        if (filters.sortBy === "rating-desc") return b.rating - a.rating;
        if (filters.sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
      });
  }, [filters]);

  const newDrops = useMemo(() => products.filter((p) => p.isNew), []);

  const handleAddToCart = (product: Product, size?: string, color?: string) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
      );

      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        { ...product, quantity: 1, selectedSize: size, selectedColor: color },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const isExist = prev.some((p) => p.id === product.id);
      if (isExist) return prev.filter((p) => p.id !== product.id);
      return [...prev, product];
    });
  };

  const handleToggleCategoryFilter = (cat: string) => {
    if (cat === "") {
      setFilters((prev) => ({ ...prev, category: [] }));
      return;
    }
    setFilters((prev) => ({
      ...prev,
      category: prev.category.includes(cat)
        ? prev.category.filter((c) => c !== cat)
        : [...prev.category, cat],
    }));
  };

  const handleEmailSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.includes("@")) {
      setEmailSubscribed(true);
      setEmailInput("");
      setTimeout(() => setEmailSubscribed(false), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar
        wishlistCount={wishlist.length}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        searchQuery={filters.search}
        onSearchChange={(search) => setFilters((prev) => ({ ...prev, search }))}
        categories={categories}
        selectedCategory={filters.category}
        onToggleCategory={handleToggleCategoryFilter}
      />

      {/* Hero Section */}
      <section className="relative bg-neutral-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-amber-500/10 via-rose-500/5 to-transparent blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-sky-400/10 via-emerald-400/5 to-transparent blur-[100px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.4)_100%)]" />
        </div>

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-20 md:py-32 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Summer 2026 Collection — Now Live
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-[0.05em] leading-[0.9] max-w-5xl"
          >
            Wear The{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-rose-300 to-sky-300">
              Coast
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 max-w-xl text-sm md:text-base text-neutral-400 tracking-wide leading-relaxed"
          >
            Premium streetwear inspired by coastal culture. Heavyweight cotton tees,
            premium fleece, and relaxed-fit essentials built for the everyday.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-col sm:flex-row gap-3"
          >
            <button
              onClick={() => {
                setFilters((prev) => ({ ...prev, category: [] }));
                window.scrollTo({ top: 800, behavior: "smooth" });
              }}
              className="bg-white text-black font-bold uppercase text-[11px] px-8 py-4 tracking-[0.18em] hover:bg-neutral-200 transition-colors flex items-center gap-2 justify-center"
            >
              Shop All <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setFilters((prev) => ({ ...prev, category: ["Tanks & Tees", "Graphic Tanks"] }));
                window.scrollTo({ top: 800, behavior: "smooth" });
              }}
              className="border border-white/30 text-white font-bold uppercase text-[11px] px-8 py-4 tracking-[0.18em] hover:bg-white hover:text-black transition-all flex items-center gap-2 justify-center"
            >
              Shop Tanks
            </button>
          </motion.div>
        </div>
      </section>

      {/* Feature Bar */}
      <section className="bg-neutral-50 border-b border-neutral-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { icon: Zap, title: "Premium Quality", desc: "240gsm+ fabrics" },
              { icon: Sparkles, title: "Limited Drops", desc: "Exclusive designs" },
              { icon: Mail, title: "Members First", desc: "Early access + 15% off" },
              { icon: ChevronRight, title: "Free Returns", desc: "30-day policy" },
            ].map((feat) => (
              <div key={feat.title} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-neutral-900 flex items-center justify-center shrink-0">
                  <feat.icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em]">
                    {feat.title}
                  </p>
                  <p className="text-[10px] text-neutral-400">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Drops Carousel */}
      {newDrops.length > 0 && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                Just In
              </p>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mt-1">
                New Drops
              </h2>
            </div>
            <button
              onClick={() => setFilters((prev) => ({ ...prev, sortBy: "newest" }))}
              className="text-[11px] font-bold uppercase tracking-[0.15em] text-neutral-400 hover:text-black flex items-center gap-1 transition-colors"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
            {newDrops.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.some((p) => p.id === product.id)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Main Product Grid */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Section Header + Mobile Filter Toggle */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
              Collection
            </p>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mt-1">
              {filters.category.length > 0
                ? filters.category.join(", ")
                : "All Products"}
            </h2>
            <p className="text-xs text-neutral-400 mt-1 font-medium">
              {filteredProducts.length} item{filteredProducts.length !== 1 && "s"}
            </p>
          </div>
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 border border-neutral-200 text-[10px] font-bold uppercase tracking-[0.15em] px-4 py-2.5 hover:border-black transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" /> Filters
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <FiltersSidebar
                categories={categories}
                selectedCategories={filters.category}
                onToggleCategory={handleToggleCategoryFilter}
                priceRange={filters.priceRange}
                onPriceChange={(price) =>
                  setFilters((prev) => ({ ...prev, priceRange: price }))
                }
                sortBy={filters.sortBy}
                onSortChange={(sortBy) =>
                  setFilters((prev) => ({ ...prev, sortBy }))
                }
                onReset={() =>
                  setFilters({
                    search: "",
                    category: [],
                    priceRange: [0, 200],
                    sortBy: "featured",
                  })
                }
              />
            </div>
          </div>

          {/* Product Grid */}
          <div>
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-16 text-neutral-400 bg-neutral-50/50 border border-neutral-100">
                <p className="text-sm font-bold uppercase tracking-[0.15em] text-neutral-600">
                  No items matched your filters
                </p>
                <button
                  onClick={() =>
                    setFilters({
                      search: "",
                      category: [],
                      priceRange: [0, 200],
                      sortBy: "featured",
                    })
                  }
                  className="mt-4 underline text-[11px] font-bold uppercase text-neutral-900 tracking-[0.15em]"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10"
              >
                <AnimatePresence>
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ProductCard
                        product={product}
                        isWishlisted={wishlist.some((p) => p.id === product.id)}
                        onAddToCart={handleAddToCart}
                        onToggleWishlist={handleToggleWishlist}
                        onQuickView={(p) => setQuickViewProduct(p)}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      {/* Newsletter Section */}
      <section className="bg-neutral-950 text-white py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Mail className="w-8 h-8 text-amber-400 mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
            Join The Movement
          </h2>
          <p className="mt-2 text-sm text-neutral-400 max-w-md mx-auto">
            Sign up for early access to drops, exclusive discounts, and 15% off
            your first order.
          </p>
          <form
            onSubmit={handleEmailSubscribe}
            className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder-neutral-500 text-sm py-3 px-4 focus:outline-none focus:border-white/50 transition-colors"
            />
            <button
              type="submit"
              className="bg-white text-black text-[11px] font-bold uppercase tracking-[0.15em] px-6 py-3 hover:bg-neutral-200 transition-colors whitespace-nowrap"
            >
              {emailSubscribed ? "✓ Subscribed!" : "Sign Up"}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-50 border-t border-neutral-100 py-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div>
              <p className="text-lg font-black tracking-[0.15em] text-black uppercase mb-4">
                TCT
              </p>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Third Coast Threads — premium coastal streetwear for those who
                live by the sun, sea, and sand.
              </p>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-900 mb-3">
                Shop
              </h4>
              <ul className="space-y-2">
                {["Tanks & Tees", "Graphic Tanks", "Hoodies & Fleece", "Denim & Pants", "Accessories"].map(
                  (cat) => (
                    <li key={cat}>
                      <button
                        onClick={() => {
                          setFilters((prev) => ({ ...prev, category: [cat] }));
                          window.scrollTo({ top: 600, behavior: "smooth" });
                        }}
                        className="text-xs text-neutral-400 hover:text-black transition-colors"
                      >
                        {cat}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-900 mb-3">
                Help
              </h4>
              <ul className="space-y-2 text-xs text-neutral-400">
                <li>
                  <a href="#" className="hover:text-black transition-colors">
                    Shipping & Returns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors">
                    Size Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-900 mb-3">
                Legal
              </h4>
              <ul className="space-y-2 text-xs text-neutral-400">
                <li>
                  <a href="#" className="hover:text-black transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors">
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-400">
              © 2026 Third Coast Threads. All Rights Reserved.
            </p>
            <p className="text-[10px] text-neutral-300">
              Built with passion for coastal culture.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-black"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl shadow-2xl max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between p-5 border-b border-neutral-100">
                <h3 className="text-sm font-bold uppercase tracking-[0.15em]">
                  Filters
                </h3>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1 text-neutral-400 hover:text-black"
                >
                  <span className="text-lg leading-none">×</span>
                </button>
              </div>
              <div className="p-5">
                <FiltersSidebar
                  categories={categories}
                  selectedCategories={filters.category}
                  onToggleCategory={handleToggleCategoryFilter}
                  priceRange={filters.priceRange}
                  onPriceChange={(price) =>
                    setFilters((prev) => ({ ...prev, priceRange: price }))
                  }
                  sortBy={filters.sortBy}
                  onSortChange={(sortBy) =>
                    setFilters((prev) => ({ ...prev, sortBy }))
                  }
                  onReset={() => {
                    setFilters({
                      search: "",
                      category: [],
                      priceRange: [0, 200],
                      sortBy: "featured",
                    });
                    setMobileFiltersOpen(false);
                  }}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={() => setCartItems([])}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onAddToCart={(p) => handleAddToCart(p, p.sizes?.[0], p.colors?.[0]?.name)}
        onRemoveWishlist={handleToggleWishlist}
      />

      <ProductQuickView
        isOpen={quickViewProduct !== null}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        isWishlisted={wishlist.some((p) => p?.id === quickViewProduct?.id)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />
    </div>
  );
}
