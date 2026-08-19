import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";

const Home=lazy(()=>import("./pages/Home"));
const Products=lazy(()=>import("./pages/Products"));
const ProductDetails=lazy(()=>import("./pages/ProductDetails"));
const Cart=lazy(()=>import("./pages/Cart"));
const Wishlist=lazy(()=>import("./pages/Wishlist"));
const Checkout=lazy(()=>import("./pages/Checkout"));
const Profile=lazy(()=>import("./pages/Profile"));
const Orders=lazy(()=>import("./pages/Orders"));
const NotFound=lazy(()=>import("./pages/NotFound"));
const Login = lazy(() => import("./pages/Auth").then((m) => ({ default: m.Login })));
const Register = lazy(() => import("./pages/Auth").then((m) => ({ default: m.Register })));

function Loading(){return <div className="container-page flex min-h-[60vh] items-center justify-center"><div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"/></div>}

export default function App(){return <><Navbar/><Suspense fallback={<Loading/>}><Routes><Route path="/" element={<Home/>}/><Route path="/products" element={<Products/>}/><Route path="/products/:id" element={<ProductDetails/>}/><Route path="/cart" element={<Cart/>}/><Route path="/wishlist" element={<Wishlist/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/profile" element={<Profile/>}/><Route path="/orders" element={<Orders/>}/><Route path="*" element={<NotFound/>}/></Routes></Suspense><Footer/></>}
