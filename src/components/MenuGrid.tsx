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
    <section className="tex-linen pb-24 pt-10 sm:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Tabs */}
        <div
          className="sticky top-[72px] z-30 -mx-4 px-4 py-3 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
          style={{
            background: 'rgba(243,232,210,0.92)',
            backdropFilter: 'blur(8px)',
            borderBottom: '1px solid rgba(193,77,44,0.25)',
          }}
        >
          <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative whitespace-nowrap px-4 py-2 font-cinzel text-[0.7rem] font-semibold uppercase tracking-[0.22em] transition-colors ${
                  activeCategory === cat
                    ? 'text-terracotta'
                    : 'text-char/60 hover:text-char'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-2 right-2 h-[2px] bg-terracotta"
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
                className={`border px-4 py-1.5 font-cinzel text-[0.65rem] uppercase tracking-[0.22em] transition-all ${
                  isActive
                    ? 'border-terracotta-deep bg-terracotta text-semolina'
                    : 'border-char/25 bg-semolina-warm/40 text-char/65 hover:border-terracotta hover:text-terracotta'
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
          className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.article
                key={item.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="paper-card embossed group relative overflow-hidden text-char"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-semolina-warm">
                  {/* rustic pizza-wheel SVG fallback */}
                  <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" aria-hidden="true">
                    <rect width="400" height="300" fill="#ead8b3" />
                    <g transform="translate(200,150)">
                      <circle r="108" fill="#e6c382" />
                      <circle r="98" fill="#c14d2c" opacity="0.8" />
                      <path d="M0,0 L 105,-30 A 110,110 0 0,1 105,30 Z" fill="#ead8b3" stroke="#2a221c" strokeWidth="1" strokeOpacity="0.2" />
                      <circle cx="-30" cy="-40" r="9" fill="#a83423" />
                      <circle cx="20" cy="-50" r="7" fill="#a83423" />
                      <circle cx="-50" cy="20" r="8" fill="#a83423" />
                      <circle cx="40" cy="40" r="9" fill="#a83423" />
                      <ellipse cx="55" cy="-15" rx="6" ry="4" fill="#87967a" transform="rotate(40 55 -15)" />
                      <ellipse cx="-25" cy="30" rx="5" ry="3" fill="#5d6c52" />
                      <circle r="108" fill="none" stroke="#2a221c" strokeWidth="2" strokeOpacity="0.35" />
                    </g>
                  </svg>
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="relative h-full w-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      style={{ filter: 'sepia(0.18) saturate(1.05) contrast(1.02)' }}
                    />
                  )}
                  {item.isSignature && (
                    <div className="absolute left-3 top-3">
                      <span className="stamp h-14 w-14 -rotate-[8deg] bg-tomato/95 text-semolina shadow-md">
                        <span className="font-cinzel text-[0.55rem] uppercase leading-tight tracking-[0.15em] text-center">
                          Della
                          <br />
                          Casa
                        </span>
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl tracking-tight">
                      {item.name}
                    </h3>
                    <span className="ribbon shrink-0 -translate-y-1 px-3 py-1 text-[0.7rem]">
                      RM {item.price}
                    </span>
                  </div>
                  {item.ingredients.length > 0 && (
                    <p className="mt-2 font-body text-sm italic text-char/70">
                      {item.ingredients.join(' · ')}
                    </p>
                  )}
                  {item.description && (
                    <p className="mt-2 font-body text-sm leading-relaxed text-char/75">
                      {item.description}
                    </p>
                  )}
                  {item.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-char/25 bg-semolina-warm/60 px-2.5 py-0.5 font-cinzel text-[0.6rem] uppercase tracking-[0.18em] text-char/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="mt-20 text-center">
            <p className="font-body italic text-char/60">
              No items match your filters. Try adjusting your selection.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
