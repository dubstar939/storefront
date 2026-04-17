import React from "react";
import { SlidersHorizontal, ArrowDownWideNarrow, Check } from "lucide-react";

interface FiltersSidebarProps {
  categories: string[];
  selectedCategories: string[];
  onToggleCategory: (category: string) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  onReset: () => void;
}

export const FiltersSidebar: React.FC<FiltersSidebarProps> = ({
  categories,
  selectedCategories,
  onToggleCategory,
  priceRange,
  onPriceChange,
  sortBy,
  onSortChange,
  onReset,
}) => {
  const hasActiveFilters =
    selectedCategories.length > 0 ||
    sortBy !== "featured" ||
    priceRange[1] !== 200;

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
        <div className="flex items-center gap-2 font-bold text-[11px] uppercase tracking-[0.2em] text-neutral-900">
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </div>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-400 hover:text-red-500 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Sort */}
      <div>
        <label className="flex items-center gap-2 text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">
          <ArrowDownWideNarrow className="w-3.5 h-3.5" />
          Sort By
        </label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="mt-2.5 block w-full border border-neutral-200 bg-white py-2.5 px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-neutral-800 focus:border-black focus:outline-none cursor-pointer"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating-desc">Highest Rated</option>
          <option value="newest">Newest First</option>
        </select>
      </div>

      {/* Categories */}
      <div>
        <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">
          Shop By Category
        </label>
        <div className="mt-3 flex flex-col gap-1.5">
          {categories.map((cat) => {
            const isSelected = selectedCategories.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => onToggleCategory(cat)}
                className={`flex items-center justify-between px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-all border ${
                  isSelected
                    ? "bg-black border-black text-white"
                    : "border-neutral-100 bg-white text-neutral-600 hover:border-neutral-300 hover:text-black"
                }`}
              >
                <span>{cat}</span>
                {isSelected && <Check className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div>
        <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em] flex justify-between">
          <span>Max Price</span>
          <span className="text-neutral-900">${priceRange[1]}</span>
        </label>
        <input
          type="range"
          min={0}
          max={200}
          step={5}
          value={priceRange[1]}
          onChange={(e) =>
            onPriceChange([priceRange[0], parseFloat(e.target.value)])
          }
          className="mt-3 h-1 w-full cursor-pointer bg-neutral-200"
        />
        <div className="mt-1.5 flex justify-between text-[10px] font-bold text-neutral-400 uppercase tracking-[0.15em]">
          <span>$0</span>
          <span>$200</span>
        </div>
      </div>
    </div>
  );
};
