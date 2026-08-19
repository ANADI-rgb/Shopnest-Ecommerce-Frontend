import { Link } from "react-router-dom";
import { ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { money } from "../utils/helpers";

export default function Wishlist() {
 const {wishlist,toggleWishlist,addToCart}=useCart();
 return <main className="container-page py-10"><h1 className="text-4xl font-black">Wishlist</h1><p className="mt-2 text-slate-500">{wishlist.length} saved items</p>{!wishlist.length?<div className="card mt-8 flex min-h-72 flex-col items-center justify-center text-center"><h2 className="text-xl font-bold">Your wishlist is empty</h2><p className="mt-2 text-slate-500">Save products you want to revisit later.</p><Link className="btn-primary mt-5" to="/products">Explore products</Link></div>:<div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{wishlist.map(p=><div key={p.id} className="overflow-hidden rounded-2xl border bg-white"><img src={p.image} alt={p.name} className="aspect-square w-full object-cover"/><div className="p-4"><Link to={`/products/${p.id}`} className="font-bold hover:text-indigo-600">{p.name}</Link><p className="mt-2 font-black">{money(p.price)}</p><div className="mt-4 flex gap-2"><button onClick={()=>{addToCart(p);toggleWishlist(p)}} className="btn-primary flex-1 gap-1"><ShoppingCart size={16}/> Cart</button><button onClick={()=>toggleWishlist(p)} className="btn-secondary px-3" aria-label="Remove"><Trash2 size={16}/></button></div></div></div>)}</div>}</main>;
}