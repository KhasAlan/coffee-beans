
import { Suspense } from "react";
import Loading from "@/app/loading";
import AdminSections from "@/components/pages/admin/components/admin-sections";
import PostsSection from "@/entities/posts/ui/posts-section";
import ProductList from "@/components/pages/admin/components/product-list";
import coffeeApi from "@/entities/coffee/services/coffee.services";

export default async function AdminPage() {
  const coffee = await coffeeApi.getAllCoffee();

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
