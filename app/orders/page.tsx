"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowRight,
  Filter,
  Search,
  Download,
  Eye,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/lib/store";

// Mock order data
const ORDERS = [
  {
    id: "ORD-001",
    date: "2024-01-15",
    total: 450000,
    items: 5,
    status: "delivered",
    statusText: "Terkirim",
    supplier: "PT. Sumber Makmur",
    deliveryDate: "2024-01-18",
    trackingNumber: "TRK-7890123456",
    itemsList: [
      { name: "Tepung Terigu Premium", quantity: 2, price: 45000 },
      { name: "Gula Pasir Putih", quantity: 3, price: 12000 },
    ],
  },
  {
    id: "ORD-002",
    date: "2024-01-10",
    total: 1250000,
    items: 8,
    status: "processing",
    statusText: "Diproses",
    supplier: "Importir Premium",
    deliveryDate: "2024-01-20",
    trackingNumber: "TRK-7890123457",
    itemsList: [
      { name: "Butter Almond Import", quantity: 2, price: 85000 },
      { name: "Keju Mozzarella", quantity: 1, price: 125000 },
    ],
  },
  {
    id: "ORD-003",
    date: "2024-01-05",
    total: 320000,
    items: 3,
    status: "shipped",
    statusText: "Dikirim",
    supplier: "Peternakan Sehat",
    deliveryDate: "2024-01-09",
    trackingNumber: "TRK-7890123458",
    itemsList: [{ name: "Telur Ayam Segar", quantity: 10, price: 32000 }],
  },
  {
    id: "ORD-004",
    date: "2023-12-28",
    total: 950000,
    items: 4,
    status: "cancelled",
    statusText: "Dibatalkan",
    supplier: "Dairy Premium",
    deliveryDate: "-",
    trackingNumber: "-",
    itemsList: [{ name: "Susu Bubuk Full Cream", quantity: 10, price: 95000 }],
  },
  {
    id: "ORD-005",
    date: "2023-12-20",
    total: 280000,
    items: 2,
    status: "delivered",
    statusText: "Terkirim",
    supplier: "Minyak Sehat",
    deliveryDate: "2023-12-23",
    trackingNumber: "TRK-7890123459",
    itemsList: [{ name: "Minyak Goreng Sawit", quantity: 10, price: 28000 }],
  },
  {
    id: "ORD-006",
    date: "2023-12-15",
    total: 150000,
    items: 1,
    status: "delivered",
    statusText: "Terkirim",
    supplier: "Bibit Unggul",
    deliveryDate: "2023-12-18",
    trackingNumber: "TRK-7890123460",
    itemsList: [{ name: "Ragi Tape & Tempe", quantity: 10, price: 15000 }],
  },
];

const STATUS_COLORS = {
  delivered:
    "bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-400",
  processing:
    "bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400",
  shipped:
    "bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400",
  cancelled:
    "bg-gradient-to-r from-red-500/20 to-orange-500/20 border-red-500/30 text-red-400",
};

const STATUS_ICONS = {
  delivered: CheckCircle,
  processing: Clock,
  shipped: Truck,
  cancelled: AlertCircle,
};

export default function OrdersPage() {
  const router = useRouter();
  const { isLoggedIn } = useAuthStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) {
    return null;
  }

  const filteredOrders = ORDERS.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    if (sortBy === "newest")
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (sortBy === "oldest")
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    if (sortBy === "highest") return b.total - a.total;
    if (sortBy === "lowest") return a.total - b.total;
    return 0;
  });

  const getStatusIcon = (status: keyof typeof STATUS_ICONS) => {
    const Icon = STATUS_ICONS[status];
    return <Icon className="w-4 h-4" />;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const totalSpent = ORDERS.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = ORDERS.length;
  const deliveredOrders = ORDERS.filter(
    (order) => order.status === "delivered"
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold">
                  <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Riwayat Pesanan
                  </span>
                </h1>
                <p className="text-gray-400 mt-1">
                  Kelola dan lacak semua pesanan Anda
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            <span>Buat Pesanan Baru</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-white">
                  {totalOrders}
                </div>
                <div className="text-sm text-gray-400 mt-1">Total Pesanan</div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-white">
                  Rp {totalSpent.toLocaleString("id-ID")}
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  Total Pengeluaran
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-white">
                  {deliveredOrders}
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  Pesanan Terkirim
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center">
                <Truck className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="space-y-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500"
                size={20}
              />
              <input
                type="text"
                placeholder="Cari ID pesanan, supplier, atau tracking number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-900/50 border border-gray-700 text-gray-100 placeholder:text-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none bg-gray-900/50 border border-gray-700 text-gray-100 px-4 py-3.5 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
              >
                <option value="all">Semua Status</option>
                <option value="delivered">Terkirim</option>
                <option value="processing">Diproses</option>
                <option value="shipped">Dikirim</option>
                <option value="cancelled">Dibatalkan</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-gray-900/50 border border-gray-700 text-gray-100 px-4 py-3.5 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
              >
                <option value="newest">Terbaru</option>
                <option value="oldest">Terlama</option>
                <option value="highest">Total Tertinggi</option>
                <option value="lowest">Total Terendah</option>
              </select>

              <button className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filter
              </button>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {sortedOrders.length === 0 ? (
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-12 text-center">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center">
                <Package className="w-12 h-12 text-gray-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-300 mb-3">
                Tidak ada pesanan ditemukan
              </h3>
              <p className="text-gray-500 max-w-md mx-auto mb-6">
                {searchTerm
                  ? "Coba gunakan kata kunci lain"
                  : "Mulai buat pesanan pertama Anda"}
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Belanja Sekarang</span>
              </Link>
            </div>
          ) : (
            sortedOrders.map((order) => {
              const StatusIcon =
                STATUS_ICONS[order.status as keyof typeof STATUS_ICONS];
              const isExpanded = expandedOrder === order.id;

              return (
                <div
                  key={order.id}
                  className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden hover:border-gray-600/50 hover:shadow-xl transition-all duration-300"
                >
                  <div className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      {/* Order Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-lg">
                            <span className="font-bold text-white">
                              {order.id}
                            </span>
                          </div>
                          <span
                            className={`px-3 py-1.5 rounded-lg border text-sm font-medium flex items-center gap-2 ${
                              STATUS_COLORS[
                                order.status as keyof typeof STATUS_COLORS
                              ]
                            }`}
                          >
                            <StatusIcon className="w-4 h-4" />
                            {order.statusText}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <div className="text-sm text-gray-400">Tanggal</div>
                            <div className="font-semibold text-white">
                              {formatDate(order.date)}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-400">
                              Supplier
                            </div>
                            <div className="font-semibold text-white truncate">
                              {order.supplier}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-400">
                              Total Items
                            </div>
                            <div className="font-semibold text-white">
                              {order.items} item
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-400">
                              Total Harga
                            </div>
                            <div className="text-xl font-bold text-white">
                              Rp {order.total.toLocaleString("id-ID")}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            setExpandedOrder(isExpanded ? null : order.id)
                          }
                          className="px-4 py-2.5 border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 rounded-xl font-medium transition-all flex items-center gap-2"
                        >
                          <Eye className="w-4 h-4" />
                          <span>{isExpanded ? "Tutup" : "Detail"}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <button className="p-2.5 border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 rounded-xl transition-colors">
                          <Download className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {isExpanded && (
                      <div className="mt-6 pt-6 border-t border-gray-700/50 animate-in slide-in-from-top-5">
                        <div className="grid md:grid-cols-2 gap-6">
                          {/* Items List */}
                          <div>
                            <h4 className="font-semibold text-gray-100 mb-4">
                              Detail Items
                            </h4>
                            <div className="space-y-3">
                              {order.itemsList.map((item, index) => (
                                <div
                                  key={index}
                                  className="flex items-center justify-between p-3 bg-gray-900/30 rounded-lg"
                                >
                                  <div>
                                    <div className="font-medium text-gray-100">
                                      {item.name}
                                    </div>
                                    <div className="text-sm text-gray-400">
                                      Qty: {item.quantity}
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <div className="font-semibold text-white">
                                      Rp{" "}
                                      {(
                                        item.price * item.quantity
                                      ).toLocaleString("id-ID")}
                                    </div>
                                    <div className="text-sm text-gray-400">
                                      @ Rp {item.price.toLocaleString("id-ID")}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Shipping Info */}
                          <div>
                            <h4 className="font-semibold text-gray-100 mb-4">
                              Info Pengiriman
                            </h4>
                            <div className="space-y-4 p-4 bg-gray-900/30 rounded-lg">
                              <div className="flex items-center gap-3">
                                <Truck className="w-5 h-5 text-blue-400" />
                                <div>
                                  <div className="text-sm text-gray-400">
                                    Estimasi Tiba
                                  </div>
                                  <div className="font-semibold text-white">
                                    {order.deliveryDate === "-"
                                      ? "-"
                                      : formatDate(order.deliveryDate)}
                                  </div>
                                </div>
                              </div>
                              <div>
                                <div className="text-sm text-gray-400">
                                  Tracking Number
                                </div>
                                <div className="font-semibold text-white font-mono">
                                  {order.trackingNumber}
                                </div>
                              </div>
                              {order.status === "shipped" && (
                                <button className="w-full py-2.5 border border-blue-500/30 text-blue-400 hover:text-blue-300 hover:border-blue-400/50 rounded-lg transition-colors">
                                  Lacak Pengiriman
                                </button>
                              )}
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 mt-4">
                              <button className="flex-1 py-2.5 border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 rounded-lg transition-colors">
                                Pesan Ulang
                              </button>
                              {order.status === "delivered" && (
                                <button className="flex-1 py-2.5 border border-green-500/30 text-green-400 hover:text-green-300 hover:border-green-400/50 rounded-lg transition-colors">
                                  Beri Rating
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Help Section */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-6">
            <h3 className="font-semibold text-blue-400 mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Butuh Bantuan?
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Punya masalah dengan pesanan Anda? Tim support kami siap membantu.
            </p>
            <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all">
              Hubungi Support
            </button>
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
            <h3 className="font-semibold text-gray-100 mb-3">
              Download Laporan
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Unduh laporan pesanan Anda dalam format Excel untuk keperluan
              pembukuan.
            </p>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 rounded-lg font-medium transition-colors">
              <Download className="w-4 h-4" />
              Export Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Import ShoppingCart untuk tombol Belanja
import { ShoppingCart } from "lucide-react";
