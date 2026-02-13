import { useTranslations } from "next-intl";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function IndexPage() {
  const t = useTranslations("HomePage");

  return (
    <div className="space-y-8">
      <section className="text-center py-10 md:py-20 bg-muted/50 rounded-lg">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">
          {t("title")}
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover our premium collection of tech essentials designed for modern
          life.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold tracking-tight mb-6">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
