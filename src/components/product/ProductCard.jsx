import { Heart, ShoppingCart, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import Rating from "../common/Rating";
import { useCart } from "../../context/CartContext";
import { money } from "../../utils/helpers";

export default function ProductCard({ product, onToast }) {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const wished = wishlist.some(x => x.id === product.id);

  const add = () => { addToCart(product); onToast?.(`${product.name} added to cart`); };

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
        <span className="absolute left-3 top-3 rounded-full bg-rose-500 px-2.5 py-1 text-xs font-bold text-white">-{product.discount}%</span>
        <button onClick={()=>toggleWishlist(product)} className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow hover:bg-white" aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}>
          <Heart size={18} fill={wished ? "currentColor" : "none"} className={wished ? "text-rose-500" : ""}/>
        </button>
        <Link to={`/products/${product.id}`} className="absolute bottom-3 right-3 flex translate-y-10 items-center gap-1 rounded-lg bg-white px-3 py-2 text-xs font-bold opacity-0 shadow transition group-hover:translate-y-0 group-hover:opacity-100">
          <Eye size={15}/> Quick view
        </Link>
      </div>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">{product.brand}</p>
        <Link to={`/products/${product.id}`} className="mt-1 block min-h-12 font-bold leading-6 text-slate-900 hover:text-indigo-600">{product.name}</Link>
        <div className="mt-2"><Rating value={product.rating} reviews={product.reviewCount}/></div>
        <div className="mt-3 flex items-end gap-2"><span className="text-xl font-black">{money(product.price)}</span><span className="text-sm text-slate-400 line-through">{money(product.originalPrice)}</span></div>
        <button onClick={add} className="btn-primary mt-4 w-full gap-2"><ShoppingCart size={17}/> Add to cart</button>
      </div>
    </article>
  );
}