"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Building,
  CreditCard,
  Shield,
  Bell,
  Key,
  Download,
  Edit2,
  Save,
  Camera,
  Package,
  Truck,
  Star,
  History,
} from "lucide-react";
import { useAuthStore } from "@/lib/store";

export default function ProfilePage() {
  const router = useRouter();
  const { isLoggedIn, user, updateProfile } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    businessName: "",
    businessType: "",
    businessSize: "",
  });
  const [stats, setStats] = useState({
    totalOrders: 12,
    totalSpent: 4500000,
    successfulOrders: 10,
    averageRating: 4.8,
  });

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }

    // Load user data
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "+62 812-3456-7890",
        address: user.address || "Jl. Contoh No. 123, Jakarta Selatan",
        businessName: user.businessName || "UD. Sinar Jaya",
        businessType: user.businessType || "Food & Beverage",
        businessSize: user.businessSize || "Small (1-10 employees)",
      });
    }

    // Mock stats - in real app, fetch from API
    setStats({
      totalOrders: 12,
      totalSpent: 4500000,
      successfulOrders: 10,
      averageRating: 4.8,
    });
  }, [isLoggedIn, router, user]);

  const handleSave = () => {
    // In real app, save to API
    updateProfile(formData);
    setIsEditing(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold">
                  <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Profil Saya
                  </span>
                </h1>
                <p className="text-gray-400 mt-1">
                  Kelola informasi profil dan preferensi Anda
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => router.push("/orders")}
              className="px-6 py-3 border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 rounded-xl font-medium transition-all flex items-center gap-2"
            >
              <History className="w-5 h-5" />
              <span>Riwayat Pesanan</span>
            </button>
            <button
              onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center gap-2"
            >
              {isEditing ? (
                <Save className="w-5 h-5" />
              ) : (
                <Edit2 className="w-5 h-5" />
              )}
              <span>{isEditing ? "Simpan Perubahan" : "Edit Profil"}</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-white">
                  {stats.totalOrders}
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
                  Rp {stats.totalSpent.toLocaleString("id-ID")}
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  Total Pengeluaran
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-white">
                  {stats.successfulOrders}
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  Pesanan Berhasil
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center">
                <Truck className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-white">
                  {stats.averageRating}
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  Rating Rata-rata
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500/20 to-amber-500/20 rounded-xl flex items-center justify-center">
                <Star className="w-6 h-6 text-yellow-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Personal Info Card */}
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-100">
                  Informasi Pribadi
                </h2>
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center">
                    <User className="w-12 h-12 text-gray-400" />
                  </div>
                  <button className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <Camera className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Nama Lengkap
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                      />
                    ) : (
                      <div className="text-lg font-semibold text-white">
                        {formData.name}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                      />
                    ) : (
                      <div className="text-lg font-semibold text-white">
                        {formData.email}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Nomor Telepon
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                      />
                    ) : (
                      <div className="text-lg font-semibold text-white">
                        {formData.phone}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Alamat
                    </label>
                    {isEditing ? (
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={(e) => handleChange(e as any)}
                        rows={3}
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-none"
                      />
                    ) : (
                      <div className="text-lg font-semibold text-white">
                        {formData.address}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-400 mb-2">
                      Member Sejak
                    </label>
                    <div className="text-lg font-semibold text-white">
                      Januari 2024
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Info Card */}
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center">
                  <Building className="w-6 h-6 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-100">
                  Informasi Bisnis
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-400 mb-2">
                      Nama Bisnis/UMKM
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                      />
                    ) : (
                      <div className="text-lg font-semibold text-white">
                        {formData.businessName}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-400 mb-2">
                      Jenis Bisnis
                    </label>
                    {isEditing ? (
                      <select
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                      >
                        <option value="Food & Beverage">Food & Beverage</option>
                        <option value="Retail">Retail</option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="Services">Services</option>
                        <option value="Agriculture">Agriculture</option>
                        <option value="Others">Lainnya</option>
                      </select>
                    ) : (
                      <div className="text-lg font-semibold text-white">
                        {formData.businessType}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-400 mb-2">
                      Ukuran Bisnis
                    </label>
                    {isEditing ? (
                      <select
                        name="businessSize"
                        value={formData.businessSize}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                      >
                        <option value="Micro (1-5 employees)">
                          Micro (1-5 karyawan)
                        </option>
                        <option value="Small (1-10 employees)">
                          Small (1-10 karyawan)
                        </option>
                        <option value="Medium (11-50 employees)">
                          Medium (11-50 karyawan)
                        </option>
                        <option value="Large (51+ employees)">
                          Large (51+ karyawan)
                        </option>
                      </select>
                    ) : (
                      <div className="text-lg font-semibold text-white">
                        {formData.businessSize}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-400 mb-2">
                      Tipe Pembeli
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-400 rounded-lg text-sm font-medium">
                        Regular Buyer
                      </span>
                      <span className="px-3 py-1.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-green-400 rounded-lg text-sm font-medium">
                        Verified UMKM
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Quick Actions & Preferences */}
          <div className="space-y-8">
            {/* Account Security */}
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-100 mb-6">
                Keamanan Akun
              </h3>
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-4 bg-gray-900/30 hover:bg-gray-800/50 rounded-xl transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                      <Key className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-100">
                        Ubah Password
                      </div>
                      <div className="text-sm text-gray-400">
                        Perbarui password akun Anda
                      </div>
                    </div>
                  </div>
                  <div className="text-gray-400 group-hover:text-white transition-colors">
                    →
                  </div>
                </button>

                <button className="w-full flex items-center justify-between p-4 bg-gray-900/30 hover:bg-gray-800/50 rounded-xl transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg flex items-center justify-center">
                      <Shield className="w-5 h-5 text-green-400" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-100">
                        Verifikasi Akun
                      </div>
                      <div className="text-sm text-gray-400">
                        Verifikasi identitas bisnis
                      </div>
                    </div>
                  </div>
                  <div className="text-gray-400 group-hover:text-white transition-colors">
                    →
                  </div>
                </button>

                <button className="w-full flex items-center justify-between p-4 bg-gray-900/30 hover:bg-gray-800/50 rounded-xl transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center">
                      <Bell className="w-5 h-5 text-purple-400" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-100">
                        Notifikasi
                      </div>
                      <div className="text-sm text-gray-400">
                        Kelola preferensi notifikasi
                      </div>
                    </div>
                  </div>
                  <div className="text-gray-400 group-hover:text-white transition-colors">
                    →
                  </div>
                </button>
              </div>
            </div>

            {/* Download Documents */}
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-100 mb-6">
                Dokumen & Laporan
              </h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 bg-gray-900/30 hover:bg-gray-800/50 rounded-lg transition-all group">
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-gray-400" />
                    <span className="font-medium text-gray-200">
                      Invoice Tahun 2024
                    </span>
                  </div>
                  <span className="text-sm text-gray-400 group-hover:text-white">
                    PDF
                  </span>
                </button>

                <button className="w-full flex items-center justify-between p-3 bg-gray-900/30 hover:bg-gray-800/50 rounded-lg transition-all group">
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-gray-400" />
                    <span className="font-medium text-gray-200">
                      Laporan Pembelian
                    </span>
                  </div>
                  <span className="text-sm text-gray-400 group-hover:text-white">
                    Excel
                  </span>
                </button>

                <button className="w-full flex items-center justify-between p-3 bg-gray-900/30 hover:bg-gray-800/50 rounded-lg transition-all group">
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-gray-400" />
                    <span className="font-medium text-gray-200">
                      Sertifikat UMKM
                    </span>
                  </div>
                  <span className="text-sm text-gray-400 group-hover:text-white">
                    PDF
                  </span>
                </button>
              </div>
            </div>

            {/* Membership Status */}
            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-blue-400">Member Premium</h3>
                  <p className="text-sm text-blue-300">
                    Aktif hingga 31 Des 2024
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-blue-300">Status Member</span>
                  <span className="font-semibold text-white">Premium</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-300">Diskon</span>
                  <span className="font-semibold text-white">10% - 25%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-300">Prioritas Support</span>
                  <span className="font-semibold text-white">✓</span>
                </div>
              </div>
              <button className="w-full mt-6 py-2.5 border border-blue-500/30 text-blue-400 hover:text-blue-300 hover:border-blue-400/50 rounded-lg transition-colors">
                Upgrade Membership
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
