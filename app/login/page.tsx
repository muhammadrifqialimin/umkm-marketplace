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
  Lock,
  Mail,
  ArrowRight,
  Eye,
  EyeOff,
  Shield,
  Key,
  Crown,
} from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  // Admin credentials
  const ADMIN_CREDENTIALS = {
    email: "admin@koneklokal.com",
    password: "admin123",
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      // Validate input
      if (!email || !password) {
        setError("Email dan password harus diisi");
        setIsLoading(false);
        return;
      }

      // Check if admin login
      if (
        email === ADMIN_CREDENTIALS.email &&
        password === ADMIN_CREDENTIALS.password
      ) {
        // Create admin user object
        const adminUser = {
          id: "admin_001",
          email: ADMIN_CREDENTIALS.email,
          name: "Admin Koneklokal",
          role: "admin",
        };

        // Save admin to localStorage
        localStorage.setItem(
          `user_${ADMIN_CREDENTIALS.email}`,
          JSON.stringify(adminUser)
        );

        // Login with store
        login(ADMIN_CREDENTIALS.email, ADMIN_CREDENTIALS.password);
        router.push("/admin/dashboard");
        return;
      }

      // Check if user exists
      const storedUser = localStorage.getItem(`user_${email}`);
      if (!storedUser) {
        setError("Email atau password salah");
        setIsLoading(false);
        return;
      }

      // Mock login
      login(email, password);
      router.push("/products");
    } catch {
      setError("Terjadi kesalahan saat login");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogin = () => {
    setEmail(ADMIN_CREDENTIALS.email);
    setPassword(ADMIN_CREDENTIALS.password);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 p-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Koneklokal
            </span>
          </Link>
          <p className="text-gray-400 mt-2">
            Masuk untuk mengakses dashboard bahan baku
          </p>
        </div>

        <Card className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border-gray-700/50 shadow-2xl">
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl text-gray-100">
              Selamat Datang Kembali
            </CardTitle>
            <CardDescription className="text-gray-400">
              Masuk ke akun Anda untuk melanjutkan ke dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Admin Login Button */}
            <div className="mb-6">
              <Button
                type="button"
                onClick={handleAdminLogin}
                className="w-full group relative overflow-hidden mb-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 border-amber-500/30"
              >
                <div className="relative flex items-center justify-center gap-2">
                  <Crown className="w-5 h-5" />
                  <span>Login sebagai Admin</span>
                </div>
              </Button>
              <p className="text-xs text-center text-gray-500">
                Klik untuk mengisi credential admin
              </p>
            </div>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-800 text-gray-400">
                  Atau login manual
                </span>
              </div>
            </div>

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
                  htmlFor="email"
                  className="text-sm font-medium text-gray-300"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="nama@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    className="pl-10 bg-gray-900/50 border-gray-700 text-gray-100 placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20"
                  />
                  {email === ADMIN_CREDENTIALS.email && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <Crown className="w-5 h-5 text-amber-400" />
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-gray-300"
                  >
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Lupa password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    className="pl-10 pr-10 bg-gray-900/50 border-gray-700 text-gray-100 placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20"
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
              </div>

              <Button
                type="submit"
                className="w-full group relative overflow-hidden"
                disabled={isLoading}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:from-blue-700 group-hover:to-purple-700 transition-all duration-300" />
                <div className="relative flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Memproses...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {email === ADMIN_CREDENTIALS.email
                          ? "Masuk sebagai Admin"
                          : "Masuk ke Dashboard"}
                      </span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </div>
              </Button>
            </form>

            <div className="mt-8 pt-8 border-t border-gray-800/50">
              <div className="text-center text-sm text-gray-400">
                Belum punya akun?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center gap-1"
                >
                  Daftar di sini
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {/* Demo Info */}
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-white">i</span>
                  </div>
                  <div>
                    <p className="text-sm text-blue-300 font-semibold">
                      Info Login
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      • Klik "Login sebagai Admin" untuk akun admin <br />
                      • Daftar dulu di halaman Register untuk akun user biasa{" "}
                      <br />• Email admin: admin@koneklokal.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Info */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          {[
            { value: "100%", label: "Aman", icon: "🔒" },
            { value: "Admin", label: "Panel", icon: "👑" },
            { value: "SSL", label: "Enkripsi", icon: "🔐" },
          ].map((item, i) => (
            <div
              key={i}
              className="p-3 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/30"
            >
              <div className="text-sm font-semibold text-blue-400">
                {item.icon} {item.value}
              </div>
              <div className="text-xs text-gray-500 mt-1">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Back to Home */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-400 transition-colors"
          >
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
