import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const mainImage = product.images[0];

  return (
    <article className="group">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-zinc-100">
          {mainImage && (
            <Image
              src={mainImage.src}
              alt={mainImage.alt}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          )}
        </div>

        <div className="mt-4">
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-zinc-500">
            {product.brand}
          </p>

          <h2 className="mt-1 text-lg font-semibold tracking-tight text-zinc-950">
            {product.name}
          </h2>

          <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-500">
            {product.shortDescription}
          </p>

          <div className="mt-3 flex items-center gap-2">
            <span className="font-semibold text-zinc-950">
              ${product.price.toFixed(2)}
            </span>

            {product.originalPrice && (
              <span className="text-sm text-zinc-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
