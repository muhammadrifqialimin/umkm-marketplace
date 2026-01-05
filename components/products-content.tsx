"use client";

import {
  ShoppingCart,
  Search,
  Filter,
  Star,
  Package,
  Truck,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { useCartStore } from "@/lib/store";
import Image from "next/image";

const PRODUCTS = [
  {
    id: "1",
    name: "Tepung Terigu Premium",
    category: "Tepung",
    price: 45000,
    image:
      "https://via.placeholder.com/600x400/1e3a8a/ffffff?text=Tepung+Terigu",
    description: "Tepung terigu berkualitas tinggi untuk roti, kue, dan pasta",
    stock: 150,
    rating: 4.8,
    supplier: "PT. Sumber Makmur",
    delivery: "1-2 hari",
  },
  {
    id: "2",
    name: "Gula Pasir Putih Premium",
    category: "Gula",
    price: 12000,
    image:
      "https://images.unsplash.com/photo-1620308627457-b06c86ae2a2e?w-600&auto=format&fit=crop",
    description: "Gula pasir putih murni, halus dan lembut",
    stock: 200,
    rating: 4.5,
    supplier: "Gula Nusantara",
    delivery: "1-3 hari",
  },
  {
    id: "3",
    name: "Minyak Goreng Kelapa Sawit",
    category: "Minyak",
    price: 28000,
    image:
      "https://images.unsplash.com/photo-1581092160569-68d5d8c5d79b?w=600&auto=format&fit=crop",
    description: "Minyak kelapa sawit food grade untuk penggorengan",
    stock: 100,
    rating: 4.7,
    supplier: "Minyak Sehat",
    delivery: "2-3 hari",
  },
  {
    id: "4",
    name: "Ragi Tape & Tempe Premium",
    category: "Ragi",
    price: 15000,
    image:
      "https://images.unsplash.com/photo-1515010137531-0f8cf6a7e9b4?w=600&auto=format&fit=crop",
    description: "Ragi berkualitas untuk fermentasi tape dan tempe",
    stock: 80,
    rating: 4.9,
    supplier: "Bibit Unggul",
    delivery: "3-4 hari",
  },
  {
    id: "5",
    name: "Butter Almond Import",
    category: "Butter",
    price: 85000,
    image:
      "https://images.unsplash.com/photo-1583249596790-2d073b0c0f5e?w=600&auto=format&fit=crop",
    description: "Butter almond murni tanpa additif berbahaya",
    stock: 60,
    rating: 4.9,
    supplier: "Importir Premium",
    delivery: "5-7 hari",
  },
  {
    id: "6",
    name: "Telur Ayam Segar Grade A",
    category: "Protein",
    price: 32000,
    image:
      "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600&auto=format&fit=crop",
    description: "Telur ayam segar grade A, packaging aman",
    stock: 250,
    rating: 4.6,
    supplier: "Peternakan Sehat",
    delivery: "1-2 hari",
  },
  {
    id: "7",
    name: "Baking Powder Food Grade",
    category: "Aditif",
    price: 22000,
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&auto=format&fit=crop",
    description: "Baking powder food grade untuk hasil maksimal",
    stock: 120,
    rating: 4.7,
    supplier: "Kimia Food",
    delivery: "2-3 hari",
  },
  {
    id: "8",
    name: "Susu Bubuk Full Cream",
    category: "Susu",
    price: 95000,
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&auto=format&fit=crop",
    description: "Susu bubuk full cream dengan nutrisi lengkap",
    stock: 90,
    rating: 4.8,
    supplier: "Dairy Premium",
    delivery: "3-4 hari",
  },
  {
    id: "9",
    name: "Coklat Bubuk Premium",
    category: "Coklat",
    price: 65000,
    image:
      "https://images.unsplash.com/photo-1548907043-6c9c49b02101?w=600&auto=format&fit=crop",
    description: "Coklat bubuk premium untuk minuman dan kue",
    stock: 75,
    rating: 4.9,
    supplier: "Coklat Nusantara",
    delivery: "2-3 hari",
  },
  {
    id: "10",
    name: "Keju Mozzarella Import",
    category: "Keju",
    price: 125000,
    image:
      "https://images.unsplash.com/photo-1452195100486-9cc805987862?w=600&auto=format&fit=crop",
    description: "Keju mozzarella import kualitas restoran",
    stock: 45,
    rating: 5.0,
    supplier: "Cheese Import",
    delivery: "5-7 hari",
  },
  {
    id: "11",
    name: "Kacang Almond Kupas",
    category: "Kacang",
    price: 95000,
    image:
      "https://images.unsplash.com/photo-1518756131217-31eb79b20e8f?w=600&auto=format&fit=crop",
    description: "Kacang almond kupas kualitas premium",
    stock: 65,
    rating: 4.8,
    supplier: "Nut Supplier",
    delivery: "3-4 hari",
  },
  {
    id: "12",
    name: "Vanilla Extract Murni",
    category: "Essence",
    price: 55000,
    image:
      "https://images.unsplash.com/photo-1592921870789-04563d55041c?w=600&auto=format&fit=crop",
    description: "Vanilla extract murni untuk aroma maksimal",
    stock: 40,
    rating: 4.9,
    supplier: "Essence Premium",
    delivery: "4-5 hari",
  },
];

export function ProductsContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [sortBy, setSortBy] = useState("default");
  const addItem = useCartStore((state) => state.addItem);

  const categories = ["Semua", ...new Set(PRODUCTS.map((p) => p.category))];

  let filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "Semua" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Sorting logic
  if (sortBy === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "stock") {
    filteredProducts.sort((a, b) => b.stock - a.stock);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Katalog Bahan Baku
          </span>
        </h1>
        <p className="text-gray-400 text-lg">
          Temukan bahan baku berkualitas untuk bisnis UMKM Anda
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          {
            icon: <Package className="w-5 h-5" />,
            value: PRODUCTS.length,
            label: "Total Produk",
          },
          {
            icon: <Truck className="w-5 h-5" />,
            value: "1-7 hari",
            label: "Pengiriman",
          },
          {
            icon: <Shield className="w-5 h-5" />,
            value: "100%",
            label: "Terjamin",
          },
          {
            icon: <Star className="w-5 h-5" />,
            value: "4.8/5",
            label: "Rating",
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-4"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg">
                <div className="text-blue-400">{stat.icon}</div>
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
            </div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="space-y-6 mb-12">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500"
              size={20}
            />
            <input
              type="text"
              placeholder="Cari produk, supplier, atau kategori..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-gray-900/50 border border-gray-700 text-gray-100 placeholder:text-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-gray-900/50 border border-gray-700 text-gray-100 px-4 py-3.5 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
              >
                <option value="default">Urutkan: Default</option>
                <option value="price-low">Harga: Terendah</option>
                <option value="price-high">Harga: Tertinggi</option>
                <option value="rating">Rating Tertinggi</option>
                <option value="stock">Stok Terbanyak</option>
              </select>
              <Filter
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none"
                size={18}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2.5 rounded-xl font-medium transition-all border ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-lg shadow-blue-500/20"
                  : "bg-gray-900/50 text-gray-300 hover:text-white hover:border-gray-600 border-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden hover:border-gray-600/50 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col"
          >
            {/* Product Image */}
            <div className="relative h-48 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 z-10" />
              <div className="w-full h-full relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/80 z-10" />

                {/* Menggunakan Image dari next/image */}
                <div className="relative w-full h-full">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    unoptimized={true}
                  />
                </div>

                {/* Fallback jika gambar gagal load */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <span className="text-4xl">📦</span>
                </div>

                {/* Badge dan rating */}
                <div className="absolute top-3 left-3 z-20">
                  <span className="px-2 py-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-green-400 text-xs rounded-lg">
                    Stok: {product.stock}
                  </span>
                </div>
                <div className="absolute top-3 right-3 z-20 flex items-center gap-1 bg-gray-900/80 backdrop-blur-sm px-2 py-1 rounded-lg">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-semibold text-white">
                    {product.rating}
                  </span>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-5 flex flex-col flex-1">
              <div className="mb-2">
                <span className="text-xs font-semibold text-blue-400 bg-blue-500/10 px-2 py-1 rounded-lg">
                  {product.category}
                </span>
              </div>

              <h3 className="font-bold text-gray-100 mb-2 line-clamp-2 group-hover:text-blue-300 transition-colors">
                {product.name}
              </h3>

              <p className="text-sm text-gray-400 mb-4 line-clamp-2 flex-1">
                {product.description}
              </p>

              {/* Supplier & Delivery */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="truncate">Supplier: {product.supplier}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-gray-400">
                    <Truck className="w-3 h-3" />
                    <span>{product.delivery}</span>
                  </div>
                  <span className="text-gray-500">Min. order: 1kg</span>
                </div>
              </div>

              <div className="mt-auto space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-2xl font-bold text-white">
                      Rp {product.price.toLocaleString("id-ID")}
                    </span>
                    <span className="text-xs text-gray-500 ml-2">/kg</span>
                  </div>
                </div>

                <button
                  onClick={() =>
                    addItem({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      quantity: 1,
                      image: product.image,
                      category: product.category,
                    })
                  }
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2 group/btn"
                >
                  <ShoppingCart
                    size={18}
                    className="group-hover/btn:scale-110 transition-transform"
                  />
                  <span>Tambah ke Keranjang</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center">
            <Search className="w-12 h-12 text-gray-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-300 mb-2">
            Produk tidak ditemukan
          </h3>
          <p className="text-gray-500 max-w-md mx-auto">
            Coba gunakan kata kunci lain atau pilih kategori yang berbeda
          </p>
        </div>
      )}

      {/* Pagination */}
      {filteredProducts.length > 0 && (
        <div className="mt-12 flex justify-center">
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 bg-gray-800/50 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-colors">
              ←
            </button>
            <button className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg flex items-center justify-center font-semibold">
              1
            </button>
            <button className="w-10 h-10 bg-gray-800/50 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-colors">
              2
            </button>
            <button className="w-10 h-10 bg-gray-800/50 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-colors">
              3
            </button>
            <button className="w-10 h-10 bg-gray-800/50 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-colors">
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
