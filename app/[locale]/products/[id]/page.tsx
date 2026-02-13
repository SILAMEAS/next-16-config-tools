import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import AddToCartButton from "@/components/AddToCartButton"; // We'll create this client component

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12 py-6">
      <div className="aspect-square relative overflow-hidden rounded-lg bg-muted">
        {/* In a real app, use next/image */}
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full"
        />
      </div>
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <div className="text-2xl font-bold">${product.price.toFixed(2)}</div>
        <p className="text-muted-foreground leading-relaxed">
          {product.description}
        </p>
        <div className="mt-6">
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}
