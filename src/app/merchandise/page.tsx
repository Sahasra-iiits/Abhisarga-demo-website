"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Sparkles, X } from "lucide-react";
import { MERCH_ITEMS } from "@/data/abhisarga";
import { MarqueeHeading } from "@/components/MarqueeHeading";
import type { MerchItem } from "@/types";

interface CartEntry {
  item: MerchItem;
  size: string;
  qty: number;
}

const CATEGORIES = ["All", "T-Shirts", "Hoodies", "Totes", "Posters", "Accessories"];

export default function MerchandisePage() {
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [rotateDeg, setRotateDeg] = useState(14);
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const items =
    cat === "All" ? MERCH_ITEMS : MERCH_ITEMS.filter((m) => m.category === cat);

  const addToCart = (item: MerchItem) => {
    const size = selectedSizes[item.id] ?? item.sizes[0];
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.item.id === item.id && c.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { item, size, qty: 1 }];
    });
    setDrawerOpen(true);
  };

  const updateQty = (idx: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((c, i) => (i === idx ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const totalCount = cart.reduce((s, c) => s + c.qty, 0);
  const totalPrice = cart.reduce((s, c) => s + c.item.price * c.qty, 0);

  return (
    <div className="relative min-h-screen overflow-hidden bg-cinema-dark pt-28 pb-24 text-cream">
      {/* Subtle vintage studio desk ambiance */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[440px] overflow-hidden" aria-hidden="true">
        <Image
          src="/images/cinematic/about/studio-desk.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140f0d]/55 via-[#140f0d]/75 to-[#140f0d]" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Cart Button */}
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <MarqueeHeading
              title="OFFICIAL MERCH STORE"
              subtitle="Sample Vintage Drops"
              compact
            />
            <p className="mt-3 max-w-xl font-serif text-sm text-cream/75">
              Collectible cinema-inspired apparel &amp; keepsakes. Sample catalog
              preview — live checkout activates once payment infrastructure is configured.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="ticket-btn bg-gradient-to-r from-gold via-gold-bright to-gold px-6 py-3.5 text-xs text-charcoal shadow-xl"
          >
            <ShoppingBag className="h-4 w-4" />
            Cart ({totalCount})
          </button>
        </div>

        {/* Interactive 3D Rotating Featured Drop */}
        <div className="mt-12 grid items-center gap-8 rounded-sm border-2 border-gold/40 bg-burgundy-textured p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.25em] text-gold-bright uppercase">
              <Sparkles className="h-3.5 w-3.5" /> Interactive 3D Showcase
            </span>
            <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl">
              {MERCH_ITEMS[0].name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/80">
              {MERCH_ITEMS[0].description}
            </p>
            <div className="mt-5">
              <label className="text-[10px] font-bold tracking-[0.2em] text-champagne uppercase">
                Rotate 3D Display ({rotateDeg}°)
              </label>
              <input
                type="range"
                min={-35}
                max={35}
                value={rotateDeg}
                onChange={(e) => setRotateDeg(Number(e.target.value))}
                className="mt-2 block w-full max-w-xs accent-gold"
              />
            </div>
            <div className="mt-6 flex items-center gap-4">
              <span className="font-display text-3xl text-gold-bright">
                ₹{MERCH_ITEMS[0].price}
              </span>
              <button
                type="button"
                onClick={() => addToCart(MERCH_ITEMS[0])}
                className="ticket-btn bg-gold px-6 py-3 text-xs text-charcoal hover:bg-gold-bright"
              >
                Add to Cart
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-6" style={{ perspective: 1000 }}>
            <div
              className="relative h-72 w-60 overflow-hidden rounded-sm border-4 border-gold/65 bg-charcoal shadow-[0_28px_60px_rgba(0,0,0,0.65)] transition-transform duration-200 sm:h-80 sm:w-64"
              style={{ transform: `rotateY(${rotateDeg}deg) rotateX(4deg)` }}
            >
              <Image
                src={MERCH_ITEMS[0].image}
                alt={MERCH_ITEMS[0].name}
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-center">
                <span className="text-[10px] font-bold tracking-[0.22em] text-gold-bright uppercase">
                  Abhisarga ’27 Edition
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-1.5 text-[11px] font-bold tracking-wider uppercase transition ${
                cat === c
                  ? "border-gold-bright bg-gold text-charcoal"
                  : "border-gold/30 text-champagne hover:border-gold"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const activeSize = selectedSizes[item.id] ?? item.sizes[0];
            return (
              <motion.article
                key={item.id}
                layout
                whileHover={{ y: -6 }}
                className="flex flex-col overflow-hidden rounded-sm border border-gold/35 bg-[#1a1112] shadow-xl transition hover:border-gold-bright"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-burgundy/90 px-2.5 py-1 text-[9px] font-bold tracking-widest text-gold-bright uppercase">
                    {item.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-xl font-bold text-cream">
                      {item.name}
                    </h3>
                    <span className="font-display text-lg text-gold-bright">
                      ₹{item.price}
                    </span>
                  </div>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-cream/70">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() =>
                          setSelectedSizes((p) => ({ ...p, [item.id]: s }))
                        }
                        className={`rounded-sm border px-2.5 py-1 text-[10px] font-bold transition ${
                          activeSize === s
                            ? "border-gold-bright bg-gold text-charcoal"
                            : "border-gold/30 text-cream/75 hover:border-gold"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="mt-4 w-full rounded-sm bg-burgundy py-2.5 text-xs font-bold tracking-[0.2em] text-gold-bright uppercase transition hover:bg-maroon-light"
                  >
                    Add to Cart
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Cart Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[160] flex justify-end bg-black/75 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col border-l-2 border-gold/45 bg-[#160d0e] p-6 text-cream shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-gold/25 pb-4">
                <h2 className="font-serif text-2xl font-bold text-gold-bright">
                  Your Merch Bag
                </h2>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-full border border-gold/40 p-1.5 text-champagne hover:border-gold"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 flex-1 space-y-4 overflow-y-auto">
                {cart.length === 0 ? (
                  <p className="py-16 text-center font-serif text-cream/60">
                    Your bag is empty. Add a piece of Abhisarga ’27!
                  </p>
                ) : (
                  cart.map((entry, idx) => (
                    <div
                      key={`${entry.item.id}-${entry.size}`}
                      className="flex items-center gap-3 rounded-sm border border-gold/25 bg-[#1f1315] p-3"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-sm">
                        <Image
                          src={entry.item.image}
                          alt={entry.item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="truncate font-serif text-sm font-bold">
                          {entry.item.name}
                        </h4>
                        <p className="text-[10px] text-gold">
                          Size: {entry.size} • ₹{entry.item.price}
                        </p>
                        <div className="mt-1.5 inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQty(idx, -1)}
                            className="rounded border border-gold/30 p-0.5 hover:border-gold"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold">{entry.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(idx, 1)}
                            className="rounded border border-gold/30 p-0.5 hover:border-gold"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-gold/25 pt-4">
                <div className="mb-4 flex items-center justify-between text-base">
                  <span className="text-cream/80">Estimated Total</span>
                  <span className="font-display text-2xl text-gold-bright">
                    ₹{totalPrice}
                  </span>
                </div>
                {checkoutNotice ? (
                  <p className="rounded-sm border border-gold/40 bg-burgundy/50 p-3 text-center text-xs text-champagne">
                    Checkout integration placeholder: payment gateway will be connected
                    once official merch sales open.
                  </p>
                ) : (
                  <button
                    type="button"
                    disabled={cart.length === 0}
                    onClick={() => setCheckoutNotice(true)}
                    className="ticket-btn w-full bg-gradient-to-r from-gold via-gold-bright to-gold py-3.5 text-xs text-charcoal disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Proceed to Checkout (Placeholder)
                  </button>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
