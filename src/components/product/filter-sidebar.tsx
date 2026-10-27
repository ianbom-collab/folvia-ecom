"use client";

import { X } from "lucide-react";

export interface FilterState {
  category: string;
  material: string;
  capacity: string;
  priceBand: string;
  inStockOnly: boolean;
}

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (newFilters: FilterState) => void;
  onReset: () => void;
  totalCount: number;
}

export function FilterSidebar({
  filters,
  onChange,
  onReset,
  totalCount,
}: FilterSidebarProps) {
  const categories = [
    { label: "All Categories", value: "all" },
    { label: "Everyday Bottles", value: "everyday-bottles" },
    { label: "Steel Collection", value: "steel-collection" },
    { label: "Compact Bottles", value: "compact-collection" },
    { label: "Travel Essentials", value: "travel-essentials" },
    { label: "Carry Accessories", value: "carry-accessories" },
    { label: "Gift Sets", value: "gift-sets" },
  ];

  const materials = [
    { label: "All Materials", value: "all" },
    { label: "Tritan", value: "Tritan" },
    { label: "304 Stainless Steel", value: "304 Stainless Steel" },
    { label: "Silicone", value: "Silicone" },
    { label: "Organic Canvas", value: "Organic Canvas" },
    { label: "Leather & Brass", value: "Vegetable-Tanned Leather" },
  ];

  const capacities = [
    { label: "All Capacities", value: "all" },
    { label: "Pocket (180ml - 350ml)", value: "compact" },
    { label: "Daily (500ml - 750ml)", value: "mid" },
    { label: "Carafe (900ml - 1000ml)", value: "large" },
  ];

  const priceBands = [
    { label: "All Prices", value: "all" },
    { label: "Under Rp350.000", value: "under-350" },
    { label: "Rp350.000 – Rp600.000", value: "350-600" },
    { label: "Above Rp600.000", value: "above-600" },
  ];

  const hasActiveFilters =
    filters.category !== "all" ||
    filters.material !== "all" ||
    filters.capacity !== "all" ||
    filters.priceBand !== "all" ||
    filters.inStockOnly;

  return (
    <aside className="w-full space-y-8">
      {/* Active Filters Clear Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
          Filters ({totalCount})
        </span>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-xs text-neutral-500 hover:text-neutral-900 underline flex items-center gap-1"
          >
            Clear All <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Categories */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
          Category
        </h4>
        <div className="space-y-1.5">
          {categories.map((c) => (
            <label
              key={c.value}
              className="flex items-center gap-2.5 text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer"
            >
              <input
                type="radio"
                name="category"
                checked={filters.category === c.value}
                onChange={() => onChange({ ...filters, category: c.value })}
                className="w-3.5 h-3.5 accent-neutral-900"
              />
              <span>{c.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Material */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
          Material
        </h4>
        <div className="space-y-1.5">
          {materials.map((m) => (
            <label
              key={m.value}
              className="flex items-center gap-2.5 text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer"
            >
              <input
                type="radio"
                name="material"
                checked={filters.material === m.value}
                onChange={() => onChange({ ...filters, material: m.value })}
                className="w-3.5 h-3.5 accent-neutral-900"
              />
              <span>{m.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Capacity */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
          Capacity
        </h4>
        <div className="space-y-1.5">
          {capacities.map((cap) => (
            <label
              key={cap.value}
              className="flex items-center gap-2.5 text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer"
            >
              <input
                type="radio"
                name="capacity"
                checked={filters.capacity === cap.value}
                onChange={() => onChange({ ...filters, capacity: cap.value })}
                className="w-3.5 h-3.5 accent-neutral-900"
              />
              <span>{cap.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Band */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
          Price Band
        </h4>
        <div className="space-y-1.5">
          {priceBands.map((p) => (
            <label
              key={p.value}
              className="flex items-center gap-2.5 text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer"
            >
              <input
                type="radio"
                name="priceBand"
                checked={filters.priceBand === p.value}
                onChange={() => onChange({ ...filters, priceBand: p.value })}
                className="w-3.5 h-3.5 accent-neutral-900"
              />
              <span>{p.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Stock Availability Toggle */}
      <div className="pt-2 border-t border-neutral-100">
        <label className="flex items-center gap-2.5 text-xs text-neutral-900 font-medium cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onChange({ ...filters, inStockOnly: e.target.checked })}
            className="w-3.5 h-3.5 accent-neutral-900 rounded-none"
          />
          <span>In Stock Only</span>
        </label>
      </div>
    </aside>
  );
}
