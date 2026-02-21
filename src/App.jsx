import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Leaf,
  Flame,
  Clock,
  Truck,
  ShieldCheck,
  Recycle,
  IndianRupee,
  Star,
  ChevronRight,
  MapPin,
  UtensilsCrossed,
  Sparkles,
} from "lucide-react";

// A HelloFresh-style, India-first meal-kit UI/UX concept.
// Single-file React component designed for ChatGPT preview.
// Uses Tailwind classes + Framer Motion.

const cx = (...c) => c.filter(Boolean).join(" ");

const money = (n) => {
  // Simple INR formatter (no Intl dependency assumptions)
  const s = Math.round(n).toString();
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  const withCommas = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + (rest ? "," : "") + last3;
  return `₹${withCommas}`;
};

const CITIES = [
  "Bengaluru",
  "Delhi NCR",
  "Mumbai",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Kolkata",
];

const DIETS = [
  { key: "veg", label: "Veg", icon: Leaf },
  { key: "nonveg", label: "Non‑Veg", icon: UtensilsCrossed },
  { key: "eggetarian", label: "Eggetarian", icon: Sparkles },
];

const CUISINES = [
  "North Indian",
  "South Indian",
  "Coastal",
  "Punjabi",
  "Bengali",
  "Gujarati",
  "Maharashtrian",
  "Indo‑Chinese",
  "Street Food",
];

const TAGS = [
  { key: "quick", label: "Quick", icon: Clock },
  { key: "spicy", label: "Spicy", icon: Flame },
  { key: "healthy", label: "Fit & Wholesome", icon: ShieldCheck },
  { key: "family", label: "Family‑Friendly", icon: Star },
];

const RECIPES = [
  {
    id: "r1",
    name: "Paneer Butter Masala + Jeera Rice",
    cuisine: "North Indian",
    diet: "veg",
    tags: ["family"],
    mins: 30,
    spice: 2,
    rating: 4.7,
    price: 179,
    badge: "Bestseller",
    desc: "Restaurant‑style gravy, pre‑portioned spices, and buttery finish—without the hassle.",
  },
  {
    id: "r2",
    name: "Hyderabadi Chicken Biryani (Stovetop)",
    cuisine: "South Indian",
    diet: "nonveg",
    tags: ["spicy", "family"],
    mins: 45,
    spice: 4,
    rating: 4.8,
    price: 229,
    badge: "Chef’s Pick",
    desc: "Basmati + whole spices + marinated chicken; layered dum‑style on a standard gas stove.",
  },
  {
    id: "r3",
    name: "Masala Dosa Kit + Sambar",
    cuisine: "South Indian",
    diet: "veg",
    tags: ["quick"],
    mins: 25,
    spice: 2,
    rating: 4.6,
    price: 169,
    badge: "Breakfast Hero",
    desc: "Ready batter, crisp results, and a comforting sambar base with fresh veggies.",
  },
  {
    id: "r4",
    name: "Chole + Bhatura (Air‑fryer option)",
    cuisine: "Punjabi",
    diet: "veg",
    tags: ["family", "spicy"],
    mins: 35,
    spice: 3,
    rating: 4.5,
    price: 189,
    badge: "Weekend Special",
    desc: "Slow‑simmer taste in less time—smart spice blends and quick‑rise dough.",
  },
  {
    id: "r5",
    name: "Egg Curry + Paratha",
    cuisine: "North Indian",
    diet: "eggetarian",
    tags: ["quick", "healthy"],
    mins: 20,
    spice: 3,
    rating: 4.4,
    price: 159,
    badge: "20‑min",
    desc: "Protein‑forward comfort with a tomato‑onion masala and flaky parathas.",
  },
  {
    id: "r6",
    name: "Kolkata‑Style Fish Curry + Steamed Rice",
    cuisine: "Bengali",
    diet: "nonveg",
    tags: ["healthy"],
    mins: 30,
    spice: 2,
    rating: 4.6,
    price: 249,
    badge: "Coastal",
    desc: "Mustard notes, gentle heat, and fresh herbs—balanced for everyday cooking.",
  },
  {
    id: "r7",
    name: "Mumbai Pav Bhaji (Street‑Style)",
    cuisine: "Street Food",
    diet: "veg",
    tags: ["quick", "family"],
    mins: 20,
    spice: 3,
    rating: 4.7,
    price: 149,
    badge: "Street Classic",
    desc: "Smoky bhaji with buttered pav—pre‑chopped veggies, iconic masala.",
  },
  {
    id: "r8",
    name: "Hakka Veg Noodles + Chilli Paneer",
    cuisine: "Indo‑Chinese",
    diet: "veg",
    tags: ["spicy"],
    mins: 25,
    spice: 4,
    rating: 4.5,
    price: 199,
    badge: "Takeout‑At‑Home",
    desc: "Wok‑style sauces, crisp veggies, and a paneer toss that hits like a Friday night.",
  },
];

const PLANS = [
  {
    id: "p1",
    title: "Quick & Easy",
    subtitle: "20–25 min meals",
    perks: ["Pre‑chopped add‑ons", "Minimal cookware", "Perfect for weekdays"],
    accent: "from-emerald-500/15 to-emerald-500/0",
    icon: Clock,
  },
  {
    id: "p2",
    title: "Family Feast",
    subtitle: "Kid‑friendly + bigger portions",
    perks: ["Mild spice options", "Combo mains + sides", "Less prep, more servings"],
    accent: "from-amber-500/15 to-amber-500/0",
    icon: Star,
  },
  {
    id: "p3",
    title: "Fit & Wholesome",
    subtitle: "Balanced macros",
    perks: ["High‑protein picks", "Less oil guidance", "Seasonal produce"],
    accent: "from-sky-500/15 to-sky-500/0",
    icon: ShieldCheck,
  },
];

function Pill({ active, onClick, icon: Icon, children }) {
  return (
    <button
      onClick={onClick}
      className={cx(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition",
        active
          ? "border-zinc-900 bg-zinc-900 text-white"
          : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50"
      )}
    >
      {Icon ? <Icon className="h-4 w-4" /> : null}
      <span className="whitespace-nowrap">{children}</span>
    </button>
  );
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-zinc-900 px-2 py-0.5 text-xs font-medium text-white">
      {children}
    </span>
  );
}

function SpiceMeter({ n }) {
  return (
    <div className="flex items-center gap-1" aria-label={`Spice level ${n} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={cx(
            "h-1.5 w-4 rounded-full",
            i < n ? "bg-zinc-900" : "bg-zinc-200"
          )}
        />
      ))}
    </div>
  );
}

function SectionTitle({ kicker, title, desc }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {kicker ? (
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
          {kicker}
        </div>
      ) : null}
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
        {title}
      </h2>
      {desc ? <p className="mt-3 text-base text-zinc-600">{desc}</p> : null}
    </div>
  );
}

function TopNav({ city, setCity }) {
  return (
    <div className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-zinc-900 text-white shadow-sm">
            <span className="text-sm font-semibold">GF</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-zinc-900">GharFresh</div>
            <div className="text-xs text-zinc-500">Meal kits made for India</div>
          </div>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700">
            <MapPin className="h-4 w-4" />
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="bg-transparent outline-none"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <a
            href="#plans"
            className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            Plans
          </a>
          <a
            href="#menu"
            className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            Weekly Menu
          </a>
          <button className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800">
            See pricing
          </button>
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <button className="rounded-full border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700">
            Menu
          </button>
          <button className="rounded-full bg-zinc-900 px-3 py-2 text-sm font-semibold text-white">
            Pricing
          </button>
        </div>
      </div>
    </div>
  );
}

function Hero({ city }) {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-amber-400/20 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700"
          >
            <Truck className="h-4 w-4" />
            Delivering this week in <span className="font-semibold">{city}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-5xl"
          >
            Home‑cooked Indian meals,
            <span className="text-zinc-500"> without the prep chaos.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600"
          >
            Pick recipes, get pre‑portioned ingredients with step‑by‑step cards, and cook
            in 20–45 minutes. Fresh produce, honest spices, and Indian tastes—built for
            Indian kitchens.
          </motion.p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800">
              See pricing & plans <ChevronRight className="h-4 w-4" />
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 hover:bg-zinc-50">
              Browse this week’s menu <Search className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-zinc-200 bg-white p-3">
              <div className="text-xs text-zinc-500">Avg cook time</div>
              <div className="mt-1 text-sm font-semibold text-zinc-900">30 mins</div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-3">
              <div className="text-xs text-zinc-500">New recipes weekly</div>
              <div className="mt-1 text-sm font-semibold text-zinc-900">35+</div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-3">
              <div className="text-xs text-zinc-500">Skip anytime</div>
              <div className="mt-1 text-sm font-semibold text-zinc-900">1 tap</div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-3">
              <div className="text-xs text-zinc-500">Waste reduced</div>
              <div className="mt-1 text-sm font-semibold text-zinc-900">Pre‑portioned</div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative"
        >
          <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-zinc-900">This week’s top picks</div>
                <div className="mt-1 text-xs text-zinc-500">Handpicked for your city</div>
              </div>
              <div className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-700">
                <IndianRupee className="h-3.5 w-3.5" /> Starting {money(149)}/serving
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {[RECIPES[1], RECIPES[0], RECIPES[6]].map((r) => (
                <div key={r.id} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-semibold text-zinc-900">{r.name}</div>
                        <Badge>{r.badge}</Badge>
                      </div>
                      <div className="mt-1 text-xs text-zinc-600">{r.cuisine} • {r.mins} min</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-zinc-900">{money(r.price)}/serving</div>
                      <div className="mt-1 flex items-center justify-end gap-1 text-xs text-zinc-600">
                        <Star className="h-3.5 w-3.5" /> {r.rating}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <SpiceMeter n={r.spice} />
                    <button className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 shadow-sm ring-1 ring-zinc-200 hover:bg-zinc-50">
                      Add to box
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-zinc-200 bg-white p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-900 text-white">
                  <Recycle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-zinc-900">Sustainable by default</div>
                  <div className="mt-1 text-sm text-zinc-600">
                    Pre‑portioned ingredients reduce food waste. Recyclable packaging and
                    temperature‑safe delivery.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-7 -left-6 hidden rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm lg:block">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-700">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-zinc-900">Quality guarantee</div>
                <div className="text-xs text-zinc-600">Freshness or instant credit</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Choose recipes",
      desc: "Pick from Indian classics, regional favourites, and quick weekday meals.",
      icon: SlidersHorizontal,
    },
    {
      title: "Get a chilled box",
      desc: "Pre‑portioned ingredients + spice blends delivered in temperature‑safe packaging.",
      icon: Truck,
    },
    {
      title: "Cook with cards",
      desc: "Step‑by‑step instructions, Hindi + English, designed for Indian cookware.",
      icon: UtensilsCrossed,
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionTitle
        kicker="How it works"
        title="Cook Indian food like you mean it"
        desc="No hunting for ingredients, no guessing spices—just open the box and start cooking."
      />

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {steps.map((s, idx) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-900 text-white">
              <s.icon className="h-6 w-6" />
            </div>
            <div className="mt-4 text-lg font-semibold text-zinc-900">{s.title}</div>
            <div className="mt-2 text-sm leading-relaxed text-zinc-600">{s.desc}</div>
            <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
              Step {idx + 1} <ChevronRight className="h-4 w-4" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-zinc-900">What’s inside a box?</div>
            <div className="mt-1 text-sm text-zinc-600">
              Fresh produce • Measured spices • Sauces • Grains • Proteins • Recipe cards
            </div>
          </div>
          <button className="rounded-2xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800">
            See sample box
          </button>
        </div>
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section id="plans" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionTitle
        kicker="Plans"
        title="Pick a plan that fits your week"
        desc="Mix & match recipes across cuisines. Skip weeks anytime. Change servings in seconds."
      />

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {PLANS.map((p, idx) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className={cx(
              "group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
            )}
          >
            <div className={cx("pointer-events-none absolute inset-0 bg-gradient-to-b", p.accent)} />
            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-lg font-semibold text-zinc-900">{p.title}</div>
                  <div className="mt-1 text-sm text-zinc-600">{p.subtitle}</div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-900 text-white">
                  <p.icon className="h-6 w-6" />
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-zinc-700">
                {p.perks.map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-zinc-900" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="text-sm text-zinc-600">
                  From <span className="font-semibold text-zinc-900">{money(149)}</span>/serving
                </div>
                <button className="rounded-2xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800">
                  Choose
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FiltersBar({
  query,
  setQuery,
  diet,
  setDiet,
  cuisine,
  setCuisine,
  tag,
  setTag,
  servings,
  setServings,
  meals,
  setMeals,
}) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 items-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-3 py-2">
          <Search className="h-4 w-4 text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search recipes (e.g., biryani, dosa, paneer)"
            className="w-full bg-transparent text-sm text-zinc-800 outline-none placeholder:text-zinc-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <Pill active={diet === "all"} onClick={() => setDiet("all")}>All</Pill>
          {DIETS.map((d) => (
            <Pill
              key={d.key}
              icon={d.icon}
              active={diet === d.key}
              onClick={() => setDiet(d.key)}
            >
              {d.label}
            </Pill>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-3">
          <div className="text-xs font-semibold text-zinc-700">Cuisine</div>
          <select
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
            className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-800 outline-none"
          >
            <option value="all">All cuisines</option>
            {CUISINES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-3">
          <div className="text-xs font-semibold text-zinc-700">Focus</div>
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-800 outline-none"
          >
            <option value="all">Any</option>
            {TAGS.map((t) => (
              <option key={t.key} value={t.key}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-3">
          <div className="text-xs font-semibold text-zinc-700">Box settings</div>
          <div className="mt-2 flex items-center justify-between gap-3">
            <div className="text-sm text-zinc-700">Servings</div>
            <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-50">
              {[2, 4].map((s) => (
                <button
                  key={s}
                  onClick={() => setServings(s)}
                  className={cx(
                    "px-3 py-1.5 text-sm font-semibold",
                    servings === s ? "bg-zinc-900 text-white" : "text-zinc-700"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between gap-3">
            <div className="text-sm text-zinc-700">Meals/week</div>
            <div className="inline-flex rounded-xl border border-zinc-200 bg-zinc-50">
              {[3, 5].map((m) => (
                <button
                  key={m}
                  onClick={() => setMeals(m)}
                  className={cx(
                    "px-3 py-1.5 text-sm font-semibold",
                    meals === m ? "bg-zinc-900 text-white" : "text-zinc-700"
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecipeCard({ r, servings, onAdd }) {
  const dietLabel = DIETS.find((d) => d.key === r.diet)?.label || r.diet;
  const DietIcon = DIETS.find((d) => d.key === r.diet)?.icon || Sparkles;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.25 }}
      className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm"
    >
      <div className="relative">
        {/* Visual placeholder (no external images) */}
        <div className="h-36 bg-gradient-to-br from-zinc-900/5 via-amber-500/10 to-emerald-500/10" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <Badge>{r.badge}</Badge>
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-xs font-medium text-zinc-700 shadow-sm ring-1 ring-zinc-200">
            <DietIcon className="h-3.5 w-3.5" /> {dietLabel}
          </span>
        </div>
        <div className="absolute bottom-3 left-4 right-4">
          <div className="rounded-2xl bg-white/80 p-3 backdrop-blur ring-1 ring-zinc-200">
            <div className="flex items-start justify-between gap-3">
              <div className="text-sm font-semibold text-zinc-900">{r.name}</div>
              <div className="text-right">
                <div className="text-sm font-semibold text-zinc-900">{money(r.price)}</div>
                <div className="text-[11px] text-zinc-600">per serving</div>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <div className="text-xs text-zinc-600">{r.cuisine} • {r.mins} min</div>
              <div className="flex items-center gap-2 text-xs text-zinc-600">
                <Star className="h-3.5 w-3.5" /> {r.rating}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="text-sm leading-relaxed text-zinc-600">{r.desc}</div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-zinc-700">Spice</div>
            <SpiceMeter n={r.spice} />
          </div>
          <button
            onClick={() => onAdd(r)}
            className="rounded-2xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Add for {servings} servings
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function WeeklyMenu() {
  const [query, setQuery] = useState("");
  const [diet, setDiet] = useState("all");
  const [cuisine, setCuisine] = useState("all");
  const [tag, setTag] = useState("all");
  const [servings, setServings] = useState(2);
  const [meals, setMeals] = useState(3);

  const [box, setBox] = useState([]); // {id, qty}

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RECIPES.filter((r) => {
      const matchesQuery =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.desc.toLowerCase().includes(q);
      const matchesDiet = diet === "all" || r.diet === diet;
      const matchesCuisine = cuisine === "all" || r.cuisine === cuisine;
      const matchesTag = tag === "all" || r.tags.includes(tag);
      return matchesQuery && matchesDiet && matchesCuisine && matchesTag;
    });
  }, [query, diet, cuisine, tag]);

  const addToBox = (r) => {
    setBox((prev) => {
      const found = prev.find((x) => x.id === r.id);
      if (found) return prev.map((x) => (x.id === r.id ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { id: r.id, qty: 1 }];
    });
  };

  const removeFromBox = (id) => {
    setBox((prev) => {
      const found = prev.find((x) => x.id === id);
      if (!found) return prev;
      if (found.qty <= 1) return prev.filter((x) => x.id !== id);
      return prev.map((x) => (x.id === id ? { ...x, qty: x.qty - 1 } : x));
    });
  };

  const boxCount = box.reduce((a, b) => a + b.qty, 0);
  const required = meals;

  const subtotal = useMemo(() => {
    let total = 0;
    for (const item of box) {
      const r = RECIPES.find((x) => x.id === item.id);
      if (!r) continue;
      total += r.price * servings * item.qty;
    }
    return total;
  }, [box, servings]);

  const shipping = subtotal > 0 ? 49 : 0;
  const discount = subtotal > 0 ? Math.round(subtotal * 0.1) : 0; // 10% welcome
  const total = subtotal + shipping - discount;

  return (
    <section id="menu" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionTitle
        kicker="Weekly menu"
        title="Choose meals for your next box"
        desc="Filter by diet, cuisine, and focus. Add recipes to hit your meals/week target."
      />

      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <FiltersBar
            query={query}
            setQuery={setQuery}
            diet={diet}
            setDiet={setDiet}
            cuisine={cuisine}
            setCuisine={setCuisine}
            tag={tag}
            setTag={setTag}
            servings={servings}
            setServings={setServings}
            meals={meals}
            setMeals={setMeals}
          />

          <div className="mt-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-zinc-700">
                Showing <span className="font-semibold">{filtered.length}</span> recipes
              </div>
              <div className="text-xs text-zinc-500">
                Tip: try “dosa”, “biryani”, “paneer”, “street”
              </div>
            </div>

            <div className="mt-4">
              <AnimatePresence>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {filtered.map((r) => (
                    <RecipeCard key={r.id} r={r} servings={servings} onAdd={addToBox} />
                  ))}
                </div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="sticky top-20 space-y-4">
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-zinc-900">Your box</div>
                  <div className="mt-1 text-sm text-zinc-600">
                    {boxCount}/{required} meals selected
                  </div>
                </div>
                <div className={cx(
                  "inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold",
                  boxCount >= required ? "bg-emerald-500/15 text-emerald-700" : "bg-zinc-100 text-zinc-700"
                )}>
                  {boxCount >= required ? "Ready" : "In progress"}
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {box.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-4 text-sm text-zinc-600">
                    Add recipes from the menu to build your box.
                  </div>
                ) : (
                  box.map((item) => {
                    const r = RECIPES.find((x) => x.id === item.id);
                    if (!r) return null;
                    return (
                      <div key={item.id} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-sm font-semibold text-zinc-900">{r.name}</div>
                            <div className="mt-1 text-xs text-zinc-600">{r.mins} min • {money(r.price)}/serving</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-semibold text-zinc-700">Qty</div>
                            <div className="mt-1 inline-flex rounded-xl border border-zinc-200 bg-white">
                              <button
                                onClick={() => removeFromBox(item.id)}
                                className="px-3 py-1.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
                              >
                                −
                              </button>
                              <div className="px-3 py-1.5 text-sm font-semibold text-zinc-900">
                                {item.qty}
                              </div>
                              <button
                                onClick={() => addToBox(r)}
                                className="px-3 py-1.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="mt-4 rounded-2xl border border-zinc-200 bg-white p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-600">Subtotal</span>
                  <span className="font-semibold text-zinc-900">{money(subtotal)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-zinc-600">Shipping</span>
                  <span className="font-semibold text-zinc-900">{money(shipping)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-zinc-600">Welcome discount</span>
                  <span className="font-semibold text-zinc-900">−{money(discount)}</span>
                </div>
                <div className="mt-3 h-px bg-zinc-200" />
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-zinc-900">Total</span>
                  <span className="text-lg font-semibold text-zinc-900">{money(total)}</span>
                </div>
                <button
                  disabled={boxCount < required}
                  className={cx(
                    "mt-4 w-full rounded-2xl px-4 py-3 text-sm font-semibold",
                    boxCount < required
                      ? "cursor-not-allowed bg-zinc-200 text-zinc-500"
                      : "bg-zinc-900 text-white hover:bg-zinc-800"
                  )}
                >
                  Checkout
                </button>
                <div className="mt-2 text-xs text-zinc-500">
                  Change or skip anytime. No long‑term contract.
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-900 text-white">
                  <Truck className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-zinc-900">Delivery slots</div>
                  <div className="mt-1 text-sm text-zinc-600">
                    Choose morning or evening. Track your rider live.
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["Sat AM", "Sat PM", "Sun AM", "Sun PM"].map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-700">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-zinc-900">India‑first support</div>
                  <div className="mt-1 text-sm text-zinc-600">
                    WhatsApp help, missing item credit, and region‑specific substitutions.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-zinc-900 text-white">
                <span className="text-sm font-semibold">GF</span>
              </div>
              <div>
                <div className="text-sm font-semibold text-zinc-900">GharFresh</div>
                <div className="text-xs text-zinc-500">Meal kits made for India</div>
              </div>
            </div>
            <div className="mt-3 text-sm text-zinc-600">
              A UI/UX concept inspired by modern meal‑kit flows—tailored for Indian cuisines, pricing,
              and delivery expectations.
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold text-zinc-900">Popular categories</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {TAGS.map((t) => (
                <span
                  key={t.key}
                  className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700"
                >
                  <t.icon className="h-3.5 w-3.5" /> {t.label}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold text-zinc-900">Trust & sustainability</div>
            <div className="mt-3 space-y-2 text-sm text-zinc-600">
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Freshness guarantee</div>
              <div className="flex items-center gap-2"><Recycle className="h-4 w-4" /> Recyclable packaging</div>
              <div className="flex items-center gap-2"><Truck className="h-4 w-4" /> Temperature‑safe delivery</div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-zinc-200 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} GharFresh — concept UI</div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-zinc-100 px-3 py-1.5">Privacy</span>
            <span className="rounded-full bg-zinc-100 px-3 py-1.5">Terms</span>
            <span className="rounded-full bg-zinc-100 px-3 py-1.5">Help</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function IndiaMealKitHelloFreshStyle() {
  const [city, setCity] = useState(CITIES[0]);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <TopNav city={city} setCity={setCity} />
      <Hero city={city} />
      <HowItWorks />
      <Plans />
      <WeeklyMenu />

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-semibold text-zinc-900">Launch offer (concept)</div>
              <div className="mt-1 text-sm text-zinc-600">
                10% off your first box + free delivery for 2 weeks.
              </div>
            </div>
            <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800">
              Start cooking <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
