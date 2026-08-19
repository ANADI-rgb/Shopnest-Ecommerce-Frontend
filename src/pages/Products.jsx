import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import { products, categories } from "../data/products";
import ProductCard from "../components/product/ProductCard";

export default function Products() {
  const [params] = useSearchParams();
  const [category,setCategory] = useState(params.get("category") || "All");
  const [brand,setBrand] = useState("All");
  const [rating,setRating] = useState("All");
  const [sort,setSort] = useState("popular");
  const [maxPrice,setMaxPrice] = useState(1000);
  const [search,setSearch] = useState(params.get("search") || "");
  const [toast,setToast] = useState("");

  const brands = ["All", ...new Set(products.map(p=>p.brand))];

  const filtered = useMemo(() => {
    let list = products.filter(p =>
      (category==="All" || p.category===category) &&
      (brand==="All" || p.brand===brand) &&
      (rating==="All" || p.rating >= Number(rating)) &&
      p.price <= maxPrice &&
      `${p.name} ${p.category} ${p.brand}`.toLowerCase().includes(search.toLowerCase())
    );
    if(sort==="low") list.sort((a,b)=>a.price-b.price);
    if(sort==="high") list.sort((a,b)=>b.price-a.price);
    if(sort==="rating") list.sort((a,b)=>b.rating-a.rating);
    if(sort==="newest") list.sort((a,b)=>b.id-a.id);
    return list;
  },[category,brand,rating,sort,maxPrice,search]);

  const clear=()=>{setCategory("All");setBrand("All");setRating("All");setMaxPrice(1000);setSearch("");setSort("popular");};

  return <main className="container-page py-10">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-bold uppercase tracking-widest text-indigo-600">Store</p><h1 className="text-4xl font-black">All products</h1><p className="mt-2 text-slate-500">{filtered.length} products available</p></div><div className="flex gap-2"><input value={search} onChange={e=>setSearch(e.target.value)} className="input w-56" placeholder="Search products..."/><select value={sort} onChange={e=>setSort(e.target.value)} className="input w-44"><option value="popular">Popularity</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="rating">Rating</option><option value="newest">Newest</option></select></div></div>

    <div className="mt-8 grid gap-7 lg:grid-cols-[250px_1fr]">
      <aside className="card h-fit p-5"><div className="flex items-center justify-between"><h2 className="font-bold">Filters</h2><button onClick={clear} className="text-xs font-bold text-indigo-600">Clear all</button></div>
        <label className="mt-6 block text-sm font-semibold">Category<select value={category} onChange={e=>setCategory(e.target.value)} className="input mt-2">{categories.map(c=><option key={c}>{c}</option>)}</select></label>
        <label className="mt-5 block text-sm font-semibold">Brand<select value={brand} onChange={e=>setBrand(e.target.value)} className="input mt-2">{brands.map(b=><option key={b}>{b}</option>)}</select></label>
        <label className="mt-5 block text-sm font-semibold">Minimum rating<select value={rating} onChange={e=>setRating(e.target.value)} className="input mt-2"><option value="All">All ratings</option><option value="4.5">4.5+</option><option value="4">4+</option><option value="3">3+</option></select></label>
        <label className="mt-5 block text-sm font-semibold">Max price: ${maxPrice}<input type="range" min="20" max="1000" step="10" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} className="mt-3 w-full"/></label>
      </aside>
      <section>
        {filtered.length===0 ? <div className="card flex min-h-80 flex-col items-center justify-center p-8 text-center"><SlidersHorizontal size={42} className="text-slate-300"/><h2 className="mt-4 text-xl font-bold">No products found</h2><p className="mt-2 text-slate-500">Try changing your filters or search term.</p><button onClick={clear} className="btn-primary mt-5">Reset filters</button></div> :
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">{filtered.map(p=><ProductCard key={p.id} product={p} onToast={m=>{setToast(m);setTimeout(()=>setToast(""),2000)}}/>)}</div>}
      </section>
    </div>
    {toast && <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl"><X size={15}/>{toast}</div>}
  </main>;
}