"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShoppingCart,
  LogOut,
  User,
  Package,
  Home,
  Menu,
  X,
  ChevronDown,
  Bell,
} from "lucide-react";
import { useAuthStore, useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export function Header() {
  const router = useRouter();
  const { isLoggedIn, user, logout } = useAuthStore();
  const { items } = useCartStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    useCartStore.getState().clearCart();
    router.push("/");
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-gray-900/95 backdrop-blur-xl border-b border-gray-800/50 shadow-2xl shadow-black/20"
            : "bg-gradient-to-b from-gray-900/95 to-gray-900/80 backdrop-blur-xl border-b border-gray-800/30"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-blue-500/20">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Koneklokal
                </span>
                <span className="text-[10px] text-gray-500 font-medium">
                  Bahan Baku UMKM
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link
                href="/"
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
              >
                <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="font-medium">Beranda</span>
              </Link>
              {isLoggedIn && (
                <>
                  <Link
                    href="/products"
                    className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
                  >
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Package className="w-3 h-3 text-blue-400" />
                    </div>
                    <span className="font-medium">Produk</span>
                  </Link>
                  <Link
                    href="/orders"
                    className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
                  >
                    <div className="w-6 h-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <span className="text-xs font-bold text-green-400">
                        📦
                      </span>
                    </div>
                    <span className="font-medium">Pesanan</span>
                  </Link>
                </>
              )}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              {isLoggedIn ? (
                <>
                  {/* Cart with Indicator */}
                  <Link href="/cart" className="relative p-2 group">
                    <div className="relative">
                      <div className="w-9 h-9 bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <ShoppingCart className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors" />
                      </div>
                      {items.length > 0 && (
                        <>
                          <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg shadow-red-500/30">
                            {items.length}
                          </span>
                          <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-600 rounded-full animate-ping opacity-20"></span>
                        </>
                      )}
                    </div>
                  </Link>

                  {/* Notifications */}
                  <button className="relative p-2 group">
                    <div className="w-9 h-9 bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Bell className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors" />
                    </div>
                    <span className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  </button>

                  {/* User Profile */}
                  <div className="relative group">
                    <div className="flex items-center gap-3 pl-4 border-l border-gray-800">
                      <div className="hidden md:block text-right">
                        <p className="text-sm font-semibold text-white">
                          {user?.name}
                        </p>
                        <p className="text-xs text-gray-400 truncate max-w-[120px]">
                          {user?.email}
                        </p>
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-2 border-blue-500/30 rounded-xl flex items-center justify-center group-hover:border-blue-400 transition-colors">
                        <User className="w-5 h-5 text-blue-400" />
                      </div>
                      <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-300 transition-colors" />
                    </div>

                    {/* Dropdown Menu */}
                    <div className="absolute right-0 top-full mt-2 w-56 bg-gradient-to-b from-gray-800 to-gray-900 backdrop-blur-xl border border-gray-700/50 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0">
                      <div className="p-4 border-b border-gray-800">
                        <p className="text-sm font-semibold text-white">
                          {user?.name}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                          {user?.email}
                        </p>
                      </div>
                      <div className="p-2">
                        <Link
                          href="/profile"
                          className="flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors"
                        >
                          <User className="w-4 h-4" />
                          <span>Profil Saya</span>
                        </Link>
                        <Link
                          href="/orders"
                          className="flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors"
                        >
                          <span className="w-4 h-4">📦</span>
                          <span>Riwayat Pesanan</span>
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors mt-2"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Keluar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    asChild
                    className="text-gray-300 hover:text-white hover:bg-gray-800/50 border border-gray-700"
                  >
                    <Link href="/login" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>Masuk</span>
                    </Link>
                  </Button>
                  <Button
                    asChild
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/20"
                  >
                    <Link href="/register" className="flex items-center gap-2">
                      <span>Daftar Gratis</span>
                      <ChevronDown className="w-4 h-4 rotate-270" />
                    </Link>
                  </Button>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-lg flex items-center justify-center"
              >
                {isMenuOpen ? (
                  <X className="w-5 h-5 text-gray-300" />
                ) : (
                  <Menu className="w-5 h-5 text-gray-300" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bg-gradient-to-b from-gray-900 to-gray-950 border-b border-gray-800/50 backdrop-blur-xl z-40 animate-in slide-in-from-top-5">
          <div className="px-4 py-6 space-y-4">
            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <Home className="w-5 h-5" />
              <span className="font-medium">Beranda</span>
            </Link>

            {isLoggedIn ? (
              <>
                <Link
                  href="/products"
                  className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Package className="w-5 h-5" />
                  <span className="font-medium">Produk</span>
                </Link>
                <Link
                  href="/orders"
                  className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>📦</span>
                  <span className="font-medium">Pesanan</span>
                </Link>
                <Link
                  href="/cart"
                  className="flex items-center justify-between px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="w-5 h-5" />
                    <span className="font-medium">Keranjang</span>
                  </div>
                  {items.length > 0 && (
                    <span className="px-2 py-1 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs rounded-full font-bold">
                      {items.length}
                    </span>
                  )}
                </Link>
                <Link
                  href="/profile"
                  className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <User className="w-5 h-5" />
                  <span className="font-medium">Profil</span>
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Keluar</span>
                </button>
              </>
            ) : (
              <div className="space-y-3 pt-4 border-t border-gray-800">
                <Button
                  variant="ghost"
                  asChild
                  className="w-full justify-start text-gray-300 hover:text-white hover:bg-gray-800/50 border border-gray-700"
                >
                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                    Masuk ke Akun
                  </Link>
                </Button>
                <Button
                  asChild
                  className="w-full justify-start bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                >
                  <Link href="/register" onClick={() => setIsMenuOpen(false)}>
                    Daftar Gratis
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
