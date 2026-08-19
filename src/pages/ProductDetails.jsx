import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, Minus, Plus, ShoppingCart, Truck, RotateCcw } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { money } from "../utils/helpers";
import Rating from "../components/common/Rating";
import ProductCard from "../components/product/ProductCard";

export default function ProductDetails() {
  const {id}=useParams();
  const product=products.find(p=>p.id===Number(id));
  const {addToCart,toggleWishlist,wishlist}=useCart();
  const [qty,setQty]=useState(1);
  const [color,setColor]=useState(product?.colors?.[0]);
  const [size,setSize]=useState(product?.sizes?.[0]);
  const [toast,setToast]=useState("");
  if(!product) return <div className="container-page py-20 text-center"><h1 className="text-3xl font-black">Product not found</h1><Link className="btn-primary mt-5" to="/products">Back to shop</Link></div>;
  const wished=wishlist.some(x=>x.id===product.id);
  const add=()=>{addToCart(product,qty);setToast("Added to cart");setTimeout(()=>setToast(""),2000);};
  return <main className="container-page py-10">
    <div className="mb-6 text-sm text-slate-500"><Link to="/products" className="hover:text-indigo-600">Products</Link> / {product.name}</div>
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="overflow-hidden rounded-3xl bg-slate-100"><img src={product.image} alt={product.name} className="aspect-square h-full w-full object-cover"/></div>
      <div>
        <p className="font-bold uppercase tracking-widest text-indigo-600">{product.brand}</p><h1 className="mt-2 text-4xl font-black">{product.name}</h1><div className="mt-4"><Rating value={product.rating} reviews={product.reviewCount}/></div>
        <div className="mt-5 flex items-end gap-3"><span className="text-4xl font-black">{money(product.price)}</span><span className="text-lg text-slate-400 line-through">{money(product.originalPrice)}</span><span className="rounded-full bg-rose-50 px-3 py-1 text-sm font-bold text-rose-600">{product.discount}% OFF</span></div>
        <p className="mt-5 leading-7 text-slate-600">{product.description}</p>
        {product.colors.length>0 && <div className="mt-6"><h3 className="font-bold">Color</h3><div className="mt-2 flex flex-wrap gap-2">{product.colors.map(c=><button key={c} onClick={()=>setColor(c)} className={`rounded-xl border px-4 py-2 text-sm ${color===c?"border-indigo-600 bg-indigo-50 text-indigo-700":"border-slate-300"}`}>{c}</button>)}</div></div>}
        {product.sizes.length>0 && <div className="mt-5"><h3 className="font-bold">Size</h3><div className="mt-2 flex flex-wrap gap-2">{product.sizes.map(s=><button key={s} onClick={()=>setSize(s)} className={`rounded-xl border px-4 py-2 text-sm ${size===s?"border-indigo-600 bg-indigo-50 text-indigo-700":"border-slate-300"}`}>{s}</button>)}</div></div>}
        <div className="mt-6 flex flex-wrap gap-3"><div className="flex items-center rounded-xl border border-slate-300"><button onClick={()=>setQty(q=>Math.max(1,q-1))} className="p-3"><Minus size={17}/></button><span className="w-10 text-center font-bold">{qty}</span><button onClick={()=>setQty(q=>Math.min(product.stock,q+1))} className="p-3"><Plus size={17}/></button></div><button onClick={add} className="btn-primary flex-1 gap-2"><ShoppingCart size={18}/> Add to cart</button><button onClick={()=>toggleWishlist(product)} className="btn-secondary" aria-label="Wishlist"><Heart fill={wished?"currentColor":"none"} className={wished?"text-rose-500":""}/></button></div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-slate-50 p-4"><Truck size={20} className="text-indigo-600"/><p className="mt-2 font-bold">Fast delivery</p><p className="text-sm text-slate-500">Estimated 2–5 business days.</p></div><div className="rounded-2xl bg-slate-50 p-4"><RotateCcw size={20} className="text-indigo-600"/><p className="mt-2 font-bold">Easy returns</p><p className="text-sm text-slate-500">30-day return policy.</p></div></div>
      </div>
    </div>
    <section className="mt-14"><h2 className="text-2xl font-black">Customer reviews</h2><div className="mt-5 grid gap-4 md:grid-cols-3">{["Great quality and exactly as described.","Fast delivery and excellent packaging.","Really happy with this purchase."].map((r,i)=><div className="card p-5" key={i}><Rating value={product.rating}/><p className="mt-3 text-sm leading-6 text-slate-600">{r}</p><p className="mt-4 text-xs font-bold text-slate-400">Verified buyer</p></div>)}</div></section>
    <section className="mt-14"><h2 className="text-2xl font-black">You may also like</h2><div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{products.filter(p=>p.category===product.category&&p.id!==product.id).slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
    {toast && <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl">{toast}</div>}
  </main>;
}