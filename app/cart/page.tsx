"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Package,
  Truck,
  CreditCard,
  Shield,
} from "lucide-react";
import Link from "next/link";
import { useCartStore, useAuthStore } from "@/lib/store";

export default function CartPage() {
  const router = useRouter();
  const { isLoggedIn } = useAuthStore();
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) {
    return null;
  }

  const totalPrice = getTotalPrice();
  const tax = Math.round(totalPrice * 0.1);
  const shipping = 0; // Gratis
  const total = totalPrice + tax + shipping;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors group mb-4"
            >
              <ArrowLeft
                size={20}
                className="group-hover:-translate-x-1 transition-transform"
              />
              <span>Kembali ke Produk</span>
            </Link>
            <h1 className="text-4xl lg:text-5xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Keranjang Belanja
              </span>
            </h1>
            <p className="text-gray-400 mt-2">
              Kelola produk dan lanjutkan ke checkout
            </p>
          </div>

          {items.length > 0 && (
            <div className="flex items-center gap-4">
              <button
                onClick={clearCart}
                className="px-4 py-2.5 border border-gray-700 text-gray-400 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10 rounded-xl font-medium transition-all flex items-center gap-2"
              >
                <Trash2 size={18} />
                Kosongkan Keranjang
              </button>
              <div className="px-4 py-2.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-xl">
                <div className="text-sm text-gray-400">Total Items</div>
                <div className="text-xl font-bold text-white">
                  {items.reduce((sum, item) => sum + item.quantity, 0)}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Cart Content */}
        {items.length === 0 ? (
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-12 text-center">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-16 h-16 text-gray-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-100 mb-4">
                Keranjang Anda Kosong
              </h2>
              <p className="text-gray-400 mb-8 max-w-md mx-auto">
                Tambahkan bahan baku berkualitas untuk memulai perjalanan bisnis
                Anda
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/20"
              >
                <ShoppingBag size={20} />
                Jelajahi Katalog Produk
              </Link>

              {/* Benefits */}
              <div className="grid grid-cols-3 gap-4 mt-12 pt-12 border-t border-gray-800/50">
                {[
                  {
                    icon: <Package className="w-5 h-5" />,
                    text: "Gratis Ongkir",
                  },
                  {
                    icon: <Truck className="w-5 h-5" />,
                    text: "Pengiriman Cepat",
                  },
                  {
                    icon: <Shield className="w-5 h-5" />,
                    text: "Garansi 100%",
                  },
                ].map((benefit, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                      <div className="text-blue-400">{benefit.icon}</div>
                    </div>
                    <span className="text-sm text-gray-400">
                      {benefit.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-gray-600/50 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center gap-6">
                    {/* Product Image/Icon */}
                    <div className="w-20 h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center text-3xl">
                      {item.image || "📦"}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-bold text-gray-100 group-hover:text-blue-300 transition-colors">
                              {item.name}
                            </h3>
                            <span className="px-2 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-400 text-xs rounded-lg">
                              {item.category}
                            </span>
                          </div>
                          <p className="text-2xl font-bold text-white">
                            Rp {item.price.toLocaleString("id-ID")}
                          </p>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors group/delete"
                        >
                          <Trash2
                            size={20}
                            className="group-hover/delete:scale-110 transition-transform"
                          />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-6">
                        <div className="flex items-center gap-6">
                          {/* Quantity Control */}
                          <div className="flex items-center border border-gray-700 rounded-xl overflow-hidden">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  Math.max(1, item.quantity - 1)
                                )
                              }
                              className="w-10 h-10 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition-colors flex items-center justify-center"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="w-12 h-10 bg-gray-900/50 text-center font-semibold text-white flex items-center justify-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="w-10 h-10 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition-colors flex items-center justify-center"
                            >
                              <Plus size={16} />
                            </button>
                          </div>

                          {/* Subtotal */}
                          <div className="text-right">
                            <div className="text-sm text-gray-400">
                              Subtotal
                            </div>
                            <div className="text-lg font-bold text-white">
                              Rp{" "}
                              {(item.price * item.quantity).toLocaleString(
                                "id-ID"
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 sticky top-24">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-100">
                      Ringkasan Pesanan
                    </h2>
                    <p className="text-sm text-gray-400">
                      {items.length} item dalam keranjang
                    </p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal Produk:</span>
                    <span className="font-semibold">
                      Rp {totalPrice.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>PPN (10%):</span>
                    <span className="font-semibold">
                      Rp {tax.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-green-400" />
                      Biaya Pengiriman:
                    </span>
                    <span className="font-semibold text-green-400">Gratis</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Asuransi:</span>
                    <span className="font-semibold">Rp 5.000</span>
                  </div>
                </div>

                <div className="border-t border-gray-700/50 pt-4 mb-6">
                  <div className="flex justify-between text-xl font-bold">
                    <span className="text-gray-100">Total Pembayaran:</span>
                    <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      Rp {(total + 5000).toLocaleString("id-ID")}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Sudah termasuk PPN 10%
                  </p>
                </div>

                {/* Promo Code */}
                <div className="mb-6">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Kode promo"
                      className="flex-1 px-4 py-3 bg-gray-900/50 border border-gray-700 text-gray-100 placeholder:text-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                    />
                    <button className="px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all">
                      Gunakan
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <Link
                    href="/checkout"
                    className="block w-full py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-3 group/checkout"
                  >
                    <CreditCard className="w-5 h-5 group-hover/checkout:scale-110 transition-transform" />
                    Lanjut ke Pembayaran
                  </Link>

                  <Link
                    href="/products"
                    className="block w-full py-3.5 border-2 border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 rounded-xl font-semibold transition-all text-center"
                  >
                    Tambah Produk Lain
                  </Link>
                </div>

                {/* Security Badge */}
                <div className="mt-6 pt-6 border-t border-gray-700/50">
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                    <Shield className="w-4 h-4" />
                    <span>Pembayaran 100% Aman & Terenkripsi</span>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="mt-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-6">
                <h3 className="font-semibold text-blue-400 mb-3">
                  Mengapa Belanja di Koneklokal?
                </h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span>Harga supplier langsung tanpa markup</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span>Garansi uang kembali 30 hari</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span>Support 24/7 untuk UMKM</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
