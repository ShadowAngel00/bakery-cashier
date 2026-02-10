import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

const ProductCard = ({ product, onAdd }: ProductCardProps) => {
  return (
    <button
      onClick={() => onAdd(product)}
      className="product-card-hover flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 text-center shadow-sm hover:border-primary/30 active:scale-95"
    >
      <span className="text-4xl">{product.emoji}</span>
      <span className="text-sm font-semibold text-card-foreground leading-tight">
        {product.name}
      </span>
      <span className="rounded-full bg-primary/10 px-3 py-0.5 text-sm font-bold text-primary">
        €{product.price.toFixed(2)}
      </span>
    </button>
  );
};

export default ProductCard;
