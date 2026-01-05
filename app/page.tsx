"use client";

import Link from "next/link";
import { useAuthStore } from "@/lib/store";
import {
  ArrowRight,
  CheckCircle,
  Truck,
  Shield,
  Package,
  TrendingUp,
  Users,
  Award,
} from "lucide-react";

export default function Home() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-gray-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 blur-3xl" />
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30">
                  <span className="text-sm font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    #1 Platform Bahan Baku UMKM
                  </span>
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Bahan Baku Premium
                  </span>
                  <br />
                  <span className="text-gray-100">
                    Untuk Bisnis yang Berkembang
                  </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Koneklokal menghubungkan UMKM dengan supplier terpercaya
                  melalui platform modern. Dapatkan bahan baku berkualitas
                  dengan harga terbaik dan pengiriman super cepat.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={isLoggedIn ? "/products" : "/register"}
                  className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 flex items-center justify-center gap-2"
                >
                  {isLoggedIn ? "Jelajahi Produk" : "Mulai Sekarang Gratis"}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="px-8 py-4 border-2 border-gray-700 text-gray-300 rounded-xl font-semibold hover:border-gray-600 hover:bg-gray-800/50 transition-all duration-300 backdrop-blur-sm">
                  <span className="flex items-center gap-2">
                    <span>Live Demo</span>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                  </span>
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-800">
                {[
                  { value: "500+", label: "Supplier Terverifikasi" },
                  { value: "10K+", label: "UMKM Terhubung" },
                  { value: "24/7", label: "Support" },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image/Graphics */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8 shadow-2xl">
                <div className="absolute -top-3 -right-3 w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-50" />
                <div className="relative z-10">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {["📦", "🚚", "💎", "⚡"].map((emoji, i) => (
                      <div
                        key={i}
                        className="bg-gray-800/80 border border-gray-700 rounded-xl p-4 flex items-center justify-center text-3xl hover:border-blue-500/50 transition-colors"
                      >
                        {emoji}
                      </div>
                    ))}
                  </div>
                  <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                        <Truck className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-100">
                          Pengiriman Express
                        </div>
                        <div className="text-sm text-gray-400">
                          1-3 hari kerja
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -bottom-6 -left-6 bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold">Kualitas Terjamin</div>
                    <div className="text-gray-400">100% terverifikasi</div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold">Harga Terbaik</div>
                    <div className="text-gray-400">Bandingkan harga</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Mengapa{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Koneklokal?
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Platform revolusioner yang mengubah cara UMKM mendapatkan bahan
              baku berkualitas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Harga Kompetitif",
                description:
                  "Dapatkan harga terbaik dengan sistem negosiasi otomatis dan volume discount eksklusif",
                gradient: "from-blue-500 to-cyan-500",
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Kualitas Premium",
                description:
                  "Semua supplier melalui proses verifikasi ketat dengan sertifikasi mutu internasional",
                gradient: "from-purple-500 to-pink-500",
              },
              {
                icon: <Truck className="w-8 h-8" />,
                title: "Logistik Pintar",
                description:
                  "Pengiriman real-time tracking dengan estimasi waktu sampai yang akurat",
                gradient: "from-green-500 to-emerald-500",
              },
              {
                icon: <Package className="w-8 h-8" />,
                title: "Variasi Lengkap",
                description:
                  "Ribuan jenis bahan baku dari berbagai kategori untuk semua kebutuhan UMKM",
                gradient: "from-orange-500 to-red-500",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Komunitas Eksklusif",
                description:
                  "Akses ke forum diskusi dan networking dengan UMKM lainnya",
                gradient: "from-yellow-500 to-amber-500",
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: "Garansi Kepuasan",
                description:
                  "100% garansi uang kembali jika produk tidak sesuai dengan pesanan",
                gradient: "from-indigo-500 to-blue-500",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-gray-600/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <div className="text-white">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-100 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
                <div className="mt-6 pt-6 border-t border-gray-800/50">
                  <span className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
                    Pelajari lebih lanjut →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-12 lg:p-16 text-center shadow-2xl">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-bold mb-8">
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Transformasi Bisnis Anda
                </span>
                <br />
                <span className="text-gray-100">Hari Ini Juga!</span>
              </h2>
              <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                Bergabung dengan ribuan UMKM sukses yang telah mengoptimalkan
                produksi mereka dengan Koneklokal. Mulai hemat hingga 40% biaya
                bahan baku mulai dari sekarang.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Link
                  href={isLoggedIn ? "/products" : "/register"}
                  className="group px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 flex items-center gap-3"
                >
                  {isLoggedIn ? "Akses Dashboard" : "Daftar Sekarang"}
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </Link>

                <div className="flex items-center gap-4 text-gray-400">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-2 border-gray-900 flex items-center justify-center text-sm font-bold"
                      >
                        UMKM
                      </div>
                    ))}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-300">
                      10,000+ UMKM
                    </div>
                    <div className="text-sm">Sudah bergabung bulan ini</div>
                  </div>
                </div>
              </div>

              <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-gray-800/50">
                {[
                  { value: "0%", label: "Biaya Pendaftaran" },
                  { value: "30 Hari", label: "Trial Gratis" },
                  { value: "24/7", label: "Support" },
                  { value: "100%", label: "Garansi" },
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-bold text-gray-100">
                      {item.value}
                    </div>
                    <div className="text-sm text-gray-400 mt-2">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900/50 backdrop-blur-xl border-t border-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Koneklokal
                </span>
              </div>
              <p className="text-gray-400 max-w-md">
                Platform bahan baku modern untuk UMKM Indonesia. Menghubungkan
                bisnis dengan supplier terpercaya melalui teknologi terkini.
              </p>
              <div className="flex gap-4">
                {["twitter", "linkedin", "instagram", "facebook"].map(
                  (social) => (
                    <div
                      key={social}
                      className="w-10 h-10 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <span className="text-gray-400">📱</span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-8">
              {[
                {
                  title: "Produk",
                  links: ["Katalog", "Promo", "Kategori", "Supplier"],
                },
                {
                  title: "Perusahaan",
                  links: ["Tentang", "Karir", "Blog", "Partner"],
                },
                {
                  title: "Bantuan",
                  links: ["FAQ", "Kontak", "Support", "Komunitas"],
                },
              ].map((column, i) => (
                <div key={i}>
                  <h4 className="font-bold text-gray-100 mb-6 text-lg">
                    {column.title}
                  </h4>
                  <ul className="space-y-4">
                    {column.links.map((link, j) => (
                      <li key={j}>
                        <a
                          href="#"
                          className="text-gray-400 hover:text-gray-300 hover:translate-x-2 transition-all duration-300 block"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} Koneklokal. Semua hak
                dilindungi.
              </div>
              <div className="flex gap-8 text-sm text-gray-500">
                <a href="#" className="hover:text-gray-400 transition-colors">
                  Kebijakan Privasi
                </a>
                <a href="#" className="hover:text-gray-400 transition-colors">
                  Syarat Layanan
                </a>
                <a href="#" className="hover:text-gray-400 transition-colors">
                  Cookie
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
