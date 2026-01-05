"use client";

import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuthStore } from "@/lib/store";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Building,
  CheckCircle,
  Crown,
  Key,
  Users,
} from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isAdminRegister, setIsAdminRegister] = useState(false);
  const router = useRouter();
  const register = useAuthStore((state) => state.register);

  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordCriteria, setPasswordCriteria] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
  });

  // Admin registration info
  const ADMIN_INFO = {
    emailDomain: "@koneklokal.com",
    code: "ADMIN2024",
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);

    // Check password criteria
    const criteria = {
      length: value.length >= 6,
      uppercase: /[A-Z]/.test(value),
      lowercase: /[a-z]/.test(value),
      number: /[0-9]/.test(value),
    };

    setPasswordCriteria(criteria);

    // Calculate strength
    const strength = Object.values(criteria).filter(Boolean).length;
    setPasswordStrength(strength);
  };

  const getPasswordStrengthColor = (strength: number) => {
    if (strength === 0) return "bg-gray-700";
    if (strength === 1) return "bg-red-500";
    if (strength === 2) return "bg-orange-500";
    if (strength === 3) return "bg-yellow-500";
    return "bg-green-500";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      // Validate input
      if (!name || !email || !password || !confirmPassword) {
        setError("Semua field harus diisi");
        setIsLoading(false);
        return;
      }

      if (password !== confirmPassword) {
        setError("Password tidak sama");
        setIsLoading(false);
        return;
      }

      if (password.length < 6) {
        setError("Password minimal 6 karakter");
        setIsLoading(false);
        return;
      }

      // Check if email already exists
      if (localStorage.getItem(`user_${email}`)) {
        setError("Email sudah terdaftar");
        setIsLoading(false);
        return;
      }

      // Register user
      const userData = {
        email,
        password,
        name,
        role: isAdminRegister ? "admin" : "user",
      };

      register(email, password, name);

      // Redirect based on role
      if (isAdminRegister) {
        router.push("/admin/dashboard");
      } else {
        router.push("/products");
      }
    } catch {
      setError("Terjadi kesalahan saat mendaftar");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminToggle = () => {
    setIsAdminRegister(!isAdminRegister);
    if (!isAdminRegister) {
      // Auto-fill admin email suggestion
      if (!email.includes("@")) {
        setEmail(`admin${ADMIN_INFO.emailDomain}`);
      }
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 p-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

      <div className="relative z-10 w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Building className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Koneklokal
              </div>
              <div className="text-sm text-gray-500">
                Bergabung dengan komunitas UMKM
              </div>
            </div>
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Side - Benefits */}
          <div className="hidden lg:block space-y-6">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-100 mb-6">
                {isAdminRegister ? "Hak Akses Admin" : "Keuntungan Bergabung"}
              </h3>
              <div className="space-y-4">
                {isAdminRegister ? (
                  <>
                    {[
                      {
                        icon: "👑",
                        title: "Full Access",
                        desc: "Akses semua fitur admin",
                      },
                      {
                        icon: "📊",
                        title: "Dashboard Analytics",
                        desc: "Monitor seluruh aktivitas",
                      },
                      {
                        icon: "👥",
                        title: "Kelola User",
                        desc: "Manajemen user & supplier",
                      },
                      {
                        icon: "⚙️",
                        title: "System Settings",
                        desc: "Konfigurasi platform",
                      },
                    ].map((benefit, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3 bg-gray-800/30 rounded-lg border border-amber-500/20"
                      >
                        <div className="text-2xl">{benefit.icon}</div>
                        <div>
                          <div className="font-semibold text-amber-300">
                            {benefit.title}
                          </div>
                          <div className="text-sm text-gray-400">
                            {benefit.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                ) : (
                  <>
                    {[
                      {
                        icon: "💎",
                        title: "Akses Premium",
                        desc: "Supplier terverifikasi",
                      },
                      {
                        icon: "🚚",
                        title: "Gratis Ongkir",
                        desc: "Order pertama",
                      },
                      {
                        icon: "📦",
                        title: "Stok Terjamin",
                        desc: "Real-time update",
                      },
                      {
                        icon: "💰",
                        title: "Harga Eksklusif",
                        desc: "Discount member",
                      },
                    ].map((benefit, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3 bg-gray-800/30 rounded-lg"
                      >
                        <div className="text-2xl">{benefit.icon}</div>
                        <div>
                          <div className="font-semibold text-gray-200">
                            {benefit.title}
                          </div>
                          <div className="text-sm text-gray-400">
                            {benefit.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-sm text-blue-300">Supplier</div>
              </div>
              <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">10K+</div>
                <div className="text-sm text-purple-300">UMKM</div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <Card className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border-gray-700/50 shadow-2xl">
            <CardHeader className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl text-gray-100">
                    {isAdminRegister
                      ? "Daftar Akun Admin"
                      : "Mulai Perjalanan Bisnis Anda"}
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    {isAdminRegister
                      ? "Buat akun admin untuk mengelola platform"
                      : "Daftar sekarang dan dapatkan akses ke supplier bahan baku terbaik"}
                  </CardDescription>
                </div>
                <button
                  type="button"
                  onClick={handleAdminToggle}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isAdminRegister
                      ? "bg-gradient-to-r from-amber-600 to-orange-600 text-white"
                      : "bg-gray-800/50 text-gray-300 hover:bg-gray-700/50"
                  }`}
                >
                  <Crown className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {isAdminRegister ? "Admin Mode" : "Daftar sebagai Admin"}
                  </span>
                </button>
              </div>
            </CardHeader>
            <CardContent>
              {isAdminRegister && (
                <div className="mb-6 p-4 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-xl">
                  <div className="flex items-start gap-3">
                    <Key className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-amber-300 font-semibold">
                        Informasi Admin
                      </p>
                      <p className="text-xs text-amber-200/80 mt-1">
                        • Hanya untuk administrator sistem <br />
                        • Email admin harus menggunakan domain perusahaan <br />
                        • Kode admin:{" "}
                        <code className="bg-amber-900/30 px-2 py-1 rounded">
                          {ADMIN_INFO.code}
                        </code>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-4 bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-500/30 rounded-xl text-red-300 flex items-center gap-3">
                    <div className="w-6 h-6 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-red-300">!</span>
                    </div>
                    <span>{error}</span>
                  </div>
                )}

                <div className="space-y-3">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-gray-300 flex items-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    {isAdminRegister
                      ? "Nama Administrator"
                      : "Nama Lengkap / Nama UMKM"}
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder={
                      isAdminRegister
                        ? "Admin Koneklokal"
                        : "Contoh: UD. Sinar Jaya"
                    }
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isLoading}
                    className="bg-gray-900/50 border-gray-700 text-gray-100 placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20"
                  />
                </div>

                <div className="space-y-3">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-gray-300 flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    {isAdminRegister ? "Email Admin" : "Email Bisnis"}
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={
                      isAdminRegister
                        ? `admin${ADMIN_INFO.emailDomain}`
                        : "bisnis@example.com"
                    }
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    className="bg-gray-900/50 border-gray-700 text-gray-100 placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20"
                  />
                  {isAdminRegister &&
                    email &&
                    !email.includes("@koneklokal.com") && (
                      <p className="text-xs text-amber-400 flex items-center gap-1">
                        <Key className="w-3 h-3" />
                        Disarankan menggunakan email perusahaan
                      </p>
                    )}
                </div>

                <div className="space-y-3">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-gray-300 flex items-center gap-2"
                  >
                    <Lock className="w-4 h-4" />
                    Buat Password
                  </label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Minimal 6 karakter"
                      value={password}
                      onChange={(e) => handlePasswordChange(e.target.value)}
                      disabled={isLoading}
                      className="pr-10 bg-gray-900/50 border-gray-700 text-gray-100 placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-400 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  {/* Password Strength */}
                  {password && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-400">
                          Kekuatan password:
                        </span>
                        <span
                          className={`font-semibold ${
                            passwordStrength === 4
                              ? "text-green-400"
                              : passwordStrength === 3
                              ? "text-yellow-400"
                              : passwordStrength === 2
                              ? "text-orange-400"
                              : passwordStrength === 1
                              ? "text-red-400"
                              : "text-gray-500"
                          }`}
                        >
                          {passwordStrength === 4
                            ? "Sangat Kuat"
                            : passwordStrength === 3
                            ? "Kuat"
                            : passwordStrength === 2
                            ? "Cukup"
                            : passwordStrength === 1
                            ? "Lemah"
                            : ""}
                        </span>
                      </div>
                      <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getPasswordStrengthColor(
                            passwordStrength
                          )} transition-all duration-300`}
                          style={{ width: `${(passwordStrength / 4) * 100}%` }}
                        />
                      </div>

                      {/* Password Criteria */}
                      <div className="grid grid-cols-2 gap-2 mt-3">
                        {[
                          { key: "length", label: "Minimal 6 karakter" },
                          { key: "uppercase", label: "Huruf besar" },
                          { key: "lowercase", label: "Huruf kecil" },
                          { key: "number", label: "Angka" },
                        ].map((criteria) => (
                          <div
                            key={criteria.key}
                            className="flex items-center gap-2"
                          >
                            {passwordCriteria[
                              criteria.key as keyof typeof passwordCriteria
                            ] ? (
                              <CheckCircle className="w-4 h-4 text-green-500" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border border-gray-600" />
                            )}
                            <span
                              className={`text-xs ${
                                passwordCriteria[
                                  criteria.key as keyof typeof passwordCriteria
                                ]
                                  ? "text-green-400"
                                  : "text-gray-500"
                              }`}
                            >
                              {criteria.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <label
                    htmlFor="confirmPassword"
                    className="text-sm font-medium text-gray-300"
                  >
                    Konfirmasi Password
                  </label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Ketik ulang password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      disabled={isLoading}
                      className="pr-10 bg-gray-900/50 border-gray-700 text-gray-100 placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-400 transition-colors"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  {/* Password Match Indicator */}
                  {password && confirmPassword && (
                    <div className="flex items-center gap-2 text-sm">
                      {password === confirmPassword ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-green-400">Password cocok</span>
                        </>
                      ) : (
                        <>
                          <div className="w-4 h-4 border border-red-500 rounded-full" />
                          <span className="text-red-400">
                            Password tidak cocok
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Terms and Conditions */}
                <div
                  className={`flex items-start gap-3 p-4 rounded-xl ${
                    isAdminRegister
                      ? "bg-amber-900/10 border border-amber-500/20"
                      : "bg-gray-900/30"
                  }`}
                >
                  <ShieldCheck
                    className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      isAdminRegister ? "text-amber-400" : "text-blue-400"
                    }`}
                  />
                  <div className="text-xs text-gray-400">
                    {isAdminRegister ? (
                      <>
                        Dengan mendaftar sebagai admin, Anda mendapatkan akses
                        penuh ke sistem manajemen Koneklokal. Akses ini hanya
                        untuk tujuan administratif.
                      </>
                    ) : (
                      <>
                        Dengan mendaftar, Anda menyetujui{" "}
                        <Link
                          href="/terms"
                          className="text-blue-400 hover:text-blue-300"
                        >
                          Syarat & Ketentuan
                        </Link>{" "}
                        dan{" "}
                        <Link
                          href="/privacy"
                          className="text-blue-400 hover:text-blue-300"
                        >
                          Kebijakan Privasi
                        </Link>{" "}
                        kami.
                      </>
                    )}
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full group relative overflow-hidden"
                  disabled={isLoading}
                >
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      isAdminRegister
                        ? "bg-gradient-to-r from-amber-600 to-orange-600 group-hover:from-amber-700 group-hover:to-orange-700"
                        : "bg-gradient-to-r from-blue-600 to-purple-600 group-hover:from-blue-700 group-hover:to-purple-700"
                    }`}
                  />
                  <div className="relative flex items-center justify-center gap-2">
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Membuat Akun...</span>
                      </>
                    ) : (
                      <>
                        <span>
                          {isAdminRegister
                            ? "Daftar sebagai Admin"
                            : "Daftar Sekarang"}
                        </span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </div>
                </Button>
              </form>

              <div className="mt-8 pt-6 border-t border-gray-800/50">
                <div className="text-center text-sm text-gray-400">
                  Sudah punya akun?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center gap-1"
                  >
                    Masuk di sini
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="text-center mt-4">
                  <button
                    onClick={() => setIsAdminRegister(!isAdminRegister)}
                    className="text-xs text-gray-500 hover:text-gray-400 transition-colors"
                  >
                    {isAdminRegister
                      ? "← Kembali ke Daftar User Biasa"
                      : "Ingin mendaftar sebagai Admin?"}
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mobile Benefits */}
        <div className="lg:hidden mt-8 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-white">500+</div>
              <div className="text-sm text-blue-300">Supplier</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-white">10K+</div>
              <div className="text-sm text-purple-300">UMKM</div>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-400 transition-colors"
            >
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
