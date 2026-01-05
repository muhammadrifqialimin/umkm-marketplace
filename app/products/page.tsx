"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Suspense } from "react";
import { ProductsContent } from "@/components/products-content";
import { useAuthStore } from "@/lib/store";
import Loading from "./loading";

function ProductsPageContent() {
  const router = useRouter();
  const { isLoggedIn } = useAuthStore();

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900">
      <Suspense fallback={<Loading />}>
        <ProductsContent />
      </Suspense>
    </div>
  );
}

export default ProductsPageContent;
