import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 bg-slate-950 text-slate-300">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="text-2xl font-black text-white">ShopNest</div>
          <p className="mt-3 text-sm leading-6 text-slate-400">A polished e-commerce frontend built with React, Vite and Tailwind CSS.</p>
          <div className="mt-5 flex gap-3"><Facebook size={18}/><Instagram size={18}/><Twitter size={18}/></div>
        </div>
        <div><h3 className="font-bold text-white">Shop</h3><div className="mt-4 space-y-2 text-sm"><Link className="block hover:text-white" to="/products">All Products</Link><Link className="block hover:text-white" to="/wishlist">Wishlist</Link><Link className="block hover:text-white" to="/cart">Cart</Link></div></div>
        <div><h3 className="font-bold text-white">Account</h3><div className="mt-4 space-y-2 text-sm"><Link className="block hover:text-white" to="/profile">Profile</Link><Link className="block hover:text-white" to="/orders">Orders</Link><Link className="block hover:text-white" to="/login">Login</Link></div></div>
        <div><h3 className="font-bold text-white">Stay updated</h3><p className="mt-3 text-sm text-slate-400">Get product launches and offers.</p><div className="mt-4 flex"><input className="min-w-0 flex-1 rounded-l-xl bg-white px-3 py-2 text-sm text-slate-900 outline-none" placeholder="Email"/><button className="rounded-r-xl bg-indigo-600 px-3 text-white" aria-label="Subscribe"><Mail size={18}/></button></div></div>
      </div>
      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">© 2026 ShopNest. Portfolio project.</div>
    </footer>
  );
}