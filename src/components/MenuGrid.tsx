import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import menuData from '../data/menu.json';

const categories = [
  'All',
  'Red Sauce Pizzas',
  'White Pizzas',
  'Specials',
  'Antipasti',
  'Drinks',
];

const filters = [
  { key: 'halal', label: 'Halal ✓' },
  { key: 'vegetarian', label: 'Vegetarian' },
  { key: 'spicy', label: 'Spicy 🔥' },
  { key: 'signature', label: 'Signature' },
];

export default function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (key: string) => {
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((f) => f !== key) : [...prev, key]
    );
  };

  const filteredItems = useMemo(() => {
    let items = menuData;
    if (activeCategory !== 'All') {
      items = items.filter((item) => item.category === activeCategory);
    }
    if (activeFilters.includes('halal')) {
      items = items.filter((item) => item.tags.includes('halal'));
    }
    if (activeFilters.includes('vegetarian')) {
      items = items.filter((item) => item.isVegetarian);
    }
    if (activeFilters.includes('spicy')) {
      items = items.filter((item) => item.isSpicy);
    }
    if (activeFilters.includes('signature')) {
      items = items.filter((item) => item.isSignature);
    }
    return items;
  }, [activeCategory, activeFilters]);

  return (
    <section className="bg-charred-black pb-20 pt-8 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Tabs */}
        <div className="sticky top-[72px] z-30 -mx-4 border-b border-stone-grey/20 bg-charred-black/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative whitespace-nowrap px-4 py-2 font-body text-sm font-medium uppercase tracking-wider transition-colors ${
                  activeCategory === cat
                    ? 'text-ember-orange'
                    : 'text-stone-grey hover:text-flour-cream'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-ember-orange"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const isActive = activeFilters.includes(filter.key);
            return (
              <button
                key={filter.key}
                onClick={() => toggleFilter(filter.key)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-all ${
                  isActive
                    ? 'border-ember-orange bg-ember-orange text-charred-black'
                    : 'border-stone-grey/30 text-stone-grey hover:border-ember-orange hover:text-ember-orange'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="group relative overflow-hidden bg-warm-paper text-charred-black transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_-12px_rgba(229,91,30,0.35)]"
              >
                {item.image && (
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    {item.isSignature && (
                      <span className="absolute left-3 top-3 bg-ember-orange px-2 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-charred-black">
                        🔥 Signature
                      </span>
                    )}
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl uppercase tracking-tight">
                      {item.name}
                    </h3>
                    <span className="shrink-0 font-mono text-lg font-semibold text-ember-orange">
                      RM {item.price}
                    </span>
                  </div>
                  {item.ingredients.length > 0 && (
                    <p className="mt-1 font-italic text-sm italic text-stone-grey">
                      {item.ingredients.join(', ')}
                    </p>
                  )}
                  {item.description && (
                    <p className="mt-2 font-body text-sm leading-relaxed text-stone-grey">
                      {item.description}
                    </p>
                  )}
                  {item.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-charred-black/5 px-2.5 py-0.5 font-mono text-xs uppercase tracking-wider text-charred-black/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="mt-20 text-center">
            <p className="font-body text-stone-grey">
              No items match your filters. Try adjusting your selection.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
