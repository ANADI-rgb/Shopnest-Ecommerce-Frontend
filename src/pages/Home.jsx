import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Truck, RotateCcw, Sparkles } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "../components/product/ProductCard";
import { useState } from "react";

export default function Home() {
  const [toast,setToast]=useState("");
  const show = m => { setToast(m); setTimeout(()=>setToast(""),2200); };
  const trending = products.slice(0,8);
  const newArrivals = products.slice(12,20);
  const cats = [
    ["Electronics","Tech that fits your life","https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=700&q=80"],
    ["Clothing","Everyday essentials","https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80"],
    ["Shoes","Move in comfort","https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"],
    ["Home & Kitchen","Make home better","https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=80"]
  ];
  return (
    <main>
      <section className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-950 text-white">
        <div className="container-page grid min-h-[520px] items-center gap-10 py-16 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm"><Sparkles size={15}/> Summer collection 2026</span>
            <h1 className="mt-6 max-w-2xl text-5xl font-black leading-tight sm:text-6xl">Better products. <span className="text-indigo-300">Better everyday.</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-indigo-100">Discover curated tech, fashion, footwear and home essentials with offers made for modern shoppers.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link className="btn-primary bg-white text-indigo-700 hover:bg-indigo-50" to="/products">Shop collection <ArrowRight size={18}/></Link><Link className="rounded-xl border border-white/30 px-4 py-2.5 font-semibold hover:bg-white/10" to="/products?category=Electronics">Explore tech</Link></div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 text-sm"><div><b className="block text-xl">20+</b><span className="text-indigo-200">Products</span></div><div><b className="block text-xl">4.6/5</b><span className="text-indigo-200">Avg. rating</span></div><div><b className="block text-xl">24/7</b><span className="text-indigo-200">Support</span></div></div>
          </div>
          <div className="hidden lg:block"><img className="h-[430px] w-full rounded-[2rem] object-cover shadow-2xl" src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85" alt="Modern shopping collection"/></div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="mb-7 flex items-end justify-between"><div><p className="text-sm font-bold uppercase tracking-widest text-indigo-600">Browse</p><h2 className="mt-1 text-3xl font-black">Shop by category</h2></div><Link className="hidden items-center gap-1 font-semibold text-indigo-600 sm:flex" to="/products">View all <ArrowRight size={17}/></Link></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cats.map(([name,desc,image])=><Link to={`/products?category=${encodeURIComponent(name)}`} key={name} className="group relative h-64 overflow-hidden rounded-2xl"><img src={image} alt={name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"/><div className="absolute bottom-5 left-5 text-white"><h3 className="text-xl font-bold">{name}</h3><p className="text-sm text-white/80">{desc}</p></div></Link>)}
        </div>
      </section>

      <section className="bg-white py-14"><div className="container-page"><div className="mb-7 flex items-end justify-between"><div><p className="text-sm font-bold uppercase tracking-widest text-indigo-600">Trending now</p><h2 className="mt-1 text-3xl font-black">Popular picks</h2></div><Link className="font-semibold text-indigo-600" to="/products">Shop all</Link></div><div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{trending.map(p=><ProductCard key={p.id} product={p} onToast={show}/>)}</div></div></section>

      <section className="container-page py-14"><div className="grid gap-4 md:grid-cols-3"><div className="card p-6"><Truck className="text-indigo-600"/><h3 className="mt-4 font-bold">Fast delivery</h3><p className="mt-2 text-sm text-slate-500">Reliable delivery updates from checkout to doorstep.</p></div><div className="card p-6"><ShieldCheck className="text-indigo-600"/><h3 className="mt-4 font-bold">Secure shopping</h3><p className="mt-2 text-sm text-slate-500">A clean frontend architecture ready for secure backend APIs.</p></div><div className="card p-6"><RotateCcw className="text-indigo-600"/><h3 className="mt-4 font-bold">Easy returns</h3><p className="mt-2 text-sm text-slate-500">Clear return information displayed before purchase.</p></div></div></section>

      <section className="bg-indigo-50 py-14"><div className="container-page"><div className="mb-7"><p className="text-sm font-bold uppercase tracking-widest text-indigo-600">Fresh drops</p><h2 className="mt-1 text-3xl font-black">New arrivals</h2></div><div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{newArrivals.map(p=><ProductCard key={p.id} product={p} onToast={show}/>)}</div></div></section>
      <div aria-live="polite" className="fixed bottom-5 right-5 z-50">{toast && <div className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl">{toast}</div>}</div>
    </main>
  );
}