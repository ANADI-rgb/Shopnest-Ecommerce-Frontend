import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, Search, ShoppingCart, Heart, X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const { cartCount, wishlistCount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const submit = e => {
    e.preventDefault();
    navigate(`/products?search=${encodeURIComponent(search)}`);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center gap-4">
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X/> : <Menu/>}
        </button>
        <Link to="/" className="shrink-0 text-2xl font-black tracking-tight text-indigo-600">ShopNest</Link>

        <nav className="hidden items-center gap-6 md:flex">
          {["/","/products","/wishlist"].map((path,i) => (
            <NavLink key={path} to={path} className={({isActive}) => `text-sm font-semibold ${isActive ? "text-indigo-600" : "text-slate-600 hover:text-slate-900"}`}>
              {i===0 ? "Home" : i===1 ? "Shop" : "Wishlist"}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={submit} className="mx-auto hidden w-full max-w-xl md:flex">
          <div className="relative w-full">
            <Search className="absolute left-3 top-3 text-slate-400" size={19}/>
            <input value={search} onChange={e=>setSearch(e.target.value)} className="input pl-10" placeholder="Search products, brands, categories..." aria-label="Search products"/>
          </div>
        </form>

        <div className="ml-auto flex items-center gap-2">
          <Link to="/wishlist" className="relative rounded-xl p-2 hover:bg-slate-100" aria-label="Wishlist">
            <Heart size={21}/>
            {wishlistCount > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">{wishlistCount}</span>}
          </Link>
          <Link to="/cart" className="relative rounded-xl p-2 hover:bg-slate-100" aria-label="Cart">
            <ShoppingCart size={21}/>
            {cartCount > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-indigo-600 px-1.5 text-[10px] font-bold text-white">{cartCount}</span>}
          </Link>
          {user ? (
            <Link to="/profile" className="hidden rounded-xl px-3 py-2 text-sm font-semibold hover:bg-slate-100 sm:block">Hi, {user.name.split(" ")[0]}</Link>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link to="/login" className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">Login</Link>
              <Link to="/register" className="btn-primary px-3 py-2 text-sm">Register</Link>
            </div>
          )}
        </div>
      </div>

      <form onSubmit={submit} className="container-page pb-3 md:hidden">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={18}/>
          <input value={search} onChange={e=>setSearch(e.target.value)} className="input pl-10" placeholder="Search products..." aria-label="Search products"/>
        </div>
      </form>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            <Link onClick={()=>setOpen(false)} to="/" className="rounded-lg px-3 py-2 hover:bg-slate-50">Home</Link>
            <Link onClick={()=>setOpen(false)} to="/products" className="rounded-lg px-3 py-2 hover:bg-slate-50">Shop</Link>
            <Link onClick={()=>setOpen(false)} to="/orders" className="rounded-lg px-3 py-2 hover:bg-slate-50">Orders</Link>
            <Link onClick={()=>setOpen(false)} to={user ? "/profile" : "/login"} className="rounded-lg px-3 py-2 hover:bg-slate-50">{user ? "Profile" : "Login"}</Link>
          </div>
        </div>
      )}
    </header>
  );
}