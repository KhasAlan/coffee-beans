import { Suspense } from "react";
import Loading from "@/app/loading";
import { coffee } from "@/mock/coffee";
import AdminSections from "@/components/pages/admin/components/admin-sections";
import PostsSection from "@/entities/posts/ui/posts-section";
import ProductList from "@/components/pages/admin/components/product-list";

export default function AdminPage() {
  return (
    <AdminSections
      coffee={<ProductList products={coffee} />}
      posts={
        <Suspense fallback={<Loading />}>
          <PostsSection />
        </Suspense>
      }
    />
  );
}
