import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Search, Shirt, Footprints, Star, Trash2, Sparkles, Globe2 } from "lucide-react";

const PRODUCTS = [
  {
    id: "jersey-arsenal-home",
    name: "Arsenal Home Jersey 24/25",
    price: 119.0,
    category: "jerseys",
    team: "Arsenal",
    league: "EPL",
    rating: 4.7,
    sizes: ["S", "M", "L", "XL"],
    img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1400&auto=format&fit=crop",
    badge: "New"
  },
  {
    id: "jersey-madrid-away",
    name: "Real Madrid Away Jersey 24/25",
    price: 129.0,
    category: "jerseys",
    team: "Real Madrid",
    league: "LaLiga",
    rating: 4.8,
    sizes: ["S", "M", "L", "XL"],
    img: "https://images.unsplash.com/photo-1521417531039-94b927bdf0a4?q=80&w=1400&auto=format&fit=crop",
    badge: "Bestseller"
  },
  {
    id: "jersey-inter-miami",
    name: "Inter Miami Home Jersey 24/25",
    price: 119.0,
    category: "jerseys",
    team: "Inter Miami",
    league: "MLS",
    rating: 4.6,
    sizes: ["S", "M", "L", "XL"],
    img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1400&auto=format&fit=crop",
    badge: "Limited"
  },
  {
    id: "cleat-phantom-gx",
    name: "Phantom GX Elite FG Cleats",
    price: 289.0,
    category: "cleats",
    brand: "Nike",
    rating: 4.9,
    sizes: ["7", "8", "9", "10", "11"],
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1400&auto=format&fit=crop",
    badge: "Pro"
  },
  {
    id: "cleat-adidas-predator",
    name: "Predator Elite FG",
    price: 299.0,
    category: "cleats",
    brand: "adidas",
    rating: 4.8,
    sizes: ["7", "8", "9", "10", "11"],
    img: "https://images.unsplash.com/photo-1605649487211-d1643dc29df1?q=80&w=1400&auto=format&fit=crop",
    badge: "Icon"
  },
  {
    id: "cleat-puma-ultimate",
    name: "PUMA Ultra Ultimate FG",
    price: 259.0,
    category: "cleats",
    brand: "Puma",
    rating: 4.5,
    sizes: ["7", "8", "9", "10", "11"],
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop",
    badge: "Lightweight"
  },
  {
    id: "jersey-bayern-third",
    name: "FC Bayern Third Jersey 24/25",
    price: 125.0,
    category: "jerseys",
    team: "Bayern Munich",
    league: "Bundesliga",
    rating: 4.4,
    sizes: ["S", "M", "L", "XL"],
    img: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=1400&auto=format&fit=crop",
    badge: "EU Nights"
  }
];

function currency(n) {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(n);
}

export default function App() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [cart, setCart] = useState([]);
  const [sizeChoice, setSizeChoice] = useState({});
  const [drawer, setDrawer] = useState(false);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter(p => (tab === "all" ? true : p.category === tab));
    if (q.trim()) {
      const t = q.toLowerCase();
      list = list.filter(p =>
        [p.name, p.team, p.league, p.brand].filter(Boolean).some(s => s.toLowerCase().includes(t))
      );
    }
    switch (sortBy) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        list = [...list].sort((a, b) => a.category.localeCompare(b.category));
    }
    return list;
  }, [q, tab, sortBy]);

  const subtotal = useMemo(() => cart.reduce((s, it) => s + it.price * it.qty, 0), [cart]);

  function addToCart(p) {
    const sel = sizeChoice[p.id] || (p.sizes ? p.sizes[0] : undefined);
    const key = p.id + (sel ? `-${sel}` : "");
    setCart(prev => {
      const ex = prev.find(i => i.key === key);
      if (ex) return prev.map(i => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { key, id: p.id, name: p.name, price: p.price, img: p.img, size: sel, qty: 1 }];
    });
  }

  function removeFromCart(key) {
    setCart(prev => prev.filter(i => i.key !== key));
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/75 border-b">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6" />
            <div>
              <div className="text-xl font-extrabold tracking-tight">JXT ELITE</div>
              <div className="text-xs text-slate-500 flex items-center gap-1"><Globe2 className="h-3 w-3"/> jxtelite.ca</div>
            </div>
          </div>

          <div className="flex-1" />

          <div className="hidden md:flex items-center gap-2">
            <div className="rounded-xl bg-slate-100 p-1">
              <button onClick={() => setTab('all')} className={`px-3 py-1 rounded-lg text-sm ${tab==='all'?'bg-white shadow':''}`}>All</button>
              <button onClick={() => setTab('jerseys')} className={`px-3 py-1 rounded-lg text-sm ${tab==='jerseys'?'bg-white shadow':''}`}><span className="inline-flex items-center gap-1"><Shirt className="h-4 w-4"/>Jerseys</span></button>
              <button onClick={() => setTab('cleats')} className={`px-3 py-1 rounded-lg text-sm ${tab==='cleats'?'bg-white shadow':''}`}><span className="inline-flex items-center gap-1"><Footprints className="h-4 w-4"/>Cleats</span></button>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 max-w-md w-full">
            <div className="relative w-full">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search teams, leagues, brands..." className="pl-9 w-full rounded-lg border px-3 py-2" />
            </div>
            <select value={sortBy} onChange={e=>setSortBy(e.target.value)} className="border rounded-lg px-3 py-2">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          <button onClick={()=>setDrawer(true)} className="border rounded-lg px-3 py-2 flex items-center gap-2"><ShoppingCart className="h-4 w-4" /> Cart ({cart.reduce((a,c)=>a+c.qty,0)})</button>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-[radial-gradient(ellipse_at_top_left,rgba(14,165,233,0.12),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(99,102,241,0.12),transparent_45%)]">
        <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">Elite Soccer Gear for Every Player</h1>
            <p className="mt-3 text-slate-600 max-w-xl">Premium jerseys and pro‑level cleats. Authentic quality. Fast Canadian shipping. Custom name & number available on request.</p>
            <div className="mt-6 flex gap-3">
              <a href="#catalog"><button className="bg-slate-900 text-white rounded-lg px-4 py-2">Shop Now</button></a>
              <button className="border rounded-lg px-4 py-2">Team Orders</button>
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-slate-500">
              <span className="rounded-full bg-slate-100 px-2 py-1">Authorized</span>
              <span>30‑day returns</span>
              <span>•</span>
              <span>Free pickup in Surrey</span>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative">
            <div className="aspect-[5/4] rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1521417531039-94b927bdf0a4?q=80&w=1600&auto=format&fit=crop" alt="Jerseys" className="h-full w-full object-cover"/>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white shadow-lg rounded-2xl p-3 flex items-center gap-2">
              <Star className="h-4 w-4"/>
              <div className="text-xs"><span className="font-semibold">4.8/5</span> from 1,200+ shoppers</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mobile filters */}
      <section className="md:hidden px-4 mt-4">
        <div className="w-full grid grid-cols-3 rounded-xl bg-slate-100 p-1">
          <button onClick={()=>setTab('all')} className={`px-3 py-1 rounded-lg text-sm ${tab==='all'?'bg-white shadow':''}`}>All</button>
          <button onClick={()=>setTab('jerseys')} className={`px-3 py-1 rounded-lg text-sm ${tab==='jerseys'?'bg-white shadow':''}`}>Jerseys</button>
          <button onClick={()=>setTab('cleats')} className={`px-3 py-1 rounded-lg text-sm ${tab==='cleats'?'bg-white shadow':''}`}>Cleats</button>
        </div>
        <div className="mt-3 flex gap-2">
          <div className="relative flex-1">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search" className="pl-9 w-full rounded-lg border px-3 py-2" />
          </div>
          <select value={sortBy} onChange={e=>setSortBy(e.target.value)} className="border rounded-lg px-3 py-2">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold">Featured Gear</h2>
            <p className="text-slate-500 text-sm">Shop authentic jerseys & elite cleats.</p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="rounded-full bg-slate-100 px-2 py-1 text-sm">CAD</span>
            <span className="rounded-full bg-slate-100 px-2 py-1 text-sm">Ships from BC</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map(p => (
              <motion.div key={p.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <div className="overflow-hidden rounded-2xl shadow-sm border bg-white">
                  <div className="relative">
                    <img src={p.img} alt={p.name} className="h-56 w-full object-cover"/>
                    {p.badge && (
                      <span className="absolute left-3 top-3 bg-black/80 text-white px-2 py-1 rounded-lg text-xs">{p.badge}</span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="font-semibold leading-tight line-clamp-2">{p.name}</div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="font-semibold">{currency(p.price)}</div>
                      <div className="flex items-center gap-1 text-sm text-slate-500"><Star className="h-4 w-4"/>{p.rating}</div>
                    </div>
                    {p.sizes && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {p.sizes.map(s => (
                          <button
                            key={s}
                            onClick={() => setSizeChoice(prev => ({ ...prev, [p.id]: s }))}
                            className={`px-2 py-1 rounded-lg border text-sm ${ (sizeChoice[p.id] || p.sizes[0]) === s ? "bg-slate-900 text-white" : "bg-white" }`}
                          >{s}</button>
                        ))}
                      </div>
                    )}
                    <button onClick={() => addToCart(p)} className="w-full mt-4 bg-slate-900 text-white rounded-lg px-4 py-2">Add to Cart</button>
                    <div className="mt-2 text-xs text-slate-500">
                      {p.category === "jerseys" ? "Custom name/number available" : "Includes boot bag"}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Promise strip */}
      <section className="border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 grid md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-slate-900 text-white grid place-items-center">✓</div>
            <div>
              <div className="font-semibold">Authentic & Premium</div>
              <div className="text-sm text-slate-500">Official-quality jerseys, pro‑level cleats.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-slate-900 text-white grid place-items-center">🚚</div>
            <div>
              <div className="font-semibold">Fast Canada Shipping</div>
              <div className="text-sm text-slate-500">Dispatch within 24–48h from BC.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-slate-900 text-white grid place-items-center">↺</div>
            <div>
              <div className="font-semibold">30‑Day Easy Returns</div>
              <div className="text-sm text-slate-500">Hassle‑free exchanges on all orders.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl font-bold">Join the JXT Elite Club</h3>
            <p className="text-slate-600 mt-1">Get drops, Canada‑exclusive deals, and pre‑orders in your inbox.</p>
          </div>
          <form className="flex gap-2" onSubmit={(e)=>{e.preventDefault(); alert('Subscribed! (Hook this to Brevo/Mailchimp)')}}>
            <input type="email" placeholder="Enter your email" required className="flex-1 border rounded-lg px-3 py-2" />
            <button type="submit" className="bg-slate-900 text-white rounded-lg px-4 py-2">Subscribe</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="text-lg font-extrabold">JXT ELITE</div>
            <p className="text-slate-500 mt-2">Soccer jerseys & cleats. Surrey‑based, shipping Canada‑wide.</p>
          </div>
          <div>
            <div className="font-semibold">Shop</div>
            <ul className="mt-2 space-y-1 text-slate-600">
              <li><a href="#catalog">Jerseys</a></li>
              <li><a href="#catalog">Cleats</a></li>
              <li>Team Orders</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Support</div>
            <ul className="mt-2 space-y-1 text-slate-600">
              <li>Shipping & Returns</li>
              <li>Size Guide</li>
              <li>Contact: hello@jxtelite.ca</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Follow</div>
            <ul className="mt-2 space-y-1 text-slate-600">
              <li>@jxtelite (Instagram/TikTok)</li>
              <li>Facebook Marketplace</li>
              <li>WhatsApp Orders</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-10 text-xs text-slate-400">© {new Date().getFullYear()} JXT ELITE • All rights reserved.</div>
      </footer>

      {/* Cart Drawer */}
      <div className={`fixed inset-0 z-40 ${drawer ? "" : "pointer-events-none"}`}>
        {/* Backdrop */}
        <div onClick={()=>setDrawer(false)} className={`absolute inset-0 bg-black/30 transition-opacity ${drawer ? "opacity-100" : "opacity-0"}`}></div>
        {/* Panel */}
        <div className={`absolute right-0 top-0 h-full w-[90%] sm:w-[480px] bg-white shadow-xl transition-transform ${drawer ? "translate-x-0" : "translate-x-full"}`}>
          <div className="p-4 border-b font-semibold text-lg">Your Cart</div>
          <div className="p-4 space-y-3 overflow-y-auto h-[calc(100%-200px)]">
            {cart.length === 0 && (<div className="text-sm text-slate-500">Your cart is empty.</div>)}
            {cart.map(item => (
              <div key={item.key} className="flex items-center gap-3 border rounded-xl p-3">
                <img src={item.img} alt={item.name} className="h-16 w-16 rounded-lg object-cover"/>
                <div className="flex-1">
                  <div className="font-medium leading-tight">{item.name}</div>
                  <div className="text-xs text-slate-500">{item.size ? `Size: ${item.size}` : null}</div>
                  <div className="text-sm mt-1">{currency(item.price)} × {item.qty}</div>
                </div>
                <button onClick={()=>removeFromCart(item.key)} title="Remove" className="p-2 rounded-lg hover:bg-slate-100"><Trash2 className="h-4 w-4"/></button>
              </div>
            ))}
          </div>
          <div className="p-4 border-t">
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-500">Subtotal</div>
              <div className="text-lg font-semibold">{currency(subtotal)}</div>
            </div>
            <button className="w-full mt-4 bg-slate-900 text-white rounded-lg px-4 py-2" onClick={()=>alert('Checkout coming soon (Stripe)')}>Checkout (Coming Soon)</button>
            <p className="text-xs text-slate-500 mt-2">Secure payments, express shipping across Canada.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
