import { useState, useCallback } from "react";
import { BAKERY_PRODUCTS, CATEGORIES, Product, CartItem } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import CategoryTabs from "@/components/CategoryTabs";
import CartPanel from "@/components/CartPanel";
import ReceiptModal from "@/components/ReceiptModal";

const Index = () => {
  const [category, setCategory] = useState("Tutti");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptNumber, setReceiptNumber] = useState(1);

  const filteredProducts =
    category === "Tutti"
      ? BAKERY_PRODUCTS
      : BAKERY_PRODUCTS.filter((p) => p.category === category);

  const addToCart = useCallback((product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const updateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const handleCheckout = () => {
    setShowReceipt(true);
  };

  const handleNewOrder = () => {
    setShowReceipt(false);
    setCart([]);
    setReceiptNumber((n) => n + 1);
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      {/* Header */}
      <header className="bakery-gradient px-6 py-4 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🍞</span>
            <div>
              <h1 className="text-xl font-bold text-primary-foreground">
                Panificio Buon Pane
              </h1>
              <p className="text-xs text-primary-foreground/70">Registratore di Cassa</p>
            </div>
          </div>
          <div className="text-right text-primary-foreground/80">
            <p className="text-sm font-medium">
              {new Date().toLocaleDateString("it-IT", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </p>
            <p className="text-xs">
              Scontrino #{String(receiptNumber).padStart(4, "0")}
            </p>
          </div>
        </div>
      </header>

      {/* Main */}
      <div className="flex flex-1 overflow-hidden">
        {/* Products */}
        <div className="flex flex-1 flex-col overflow-hidden p-4">
          <CategoryTabs
            categories={CATEGORIES}
            active={category}
            onSelect={setCategory}
          />
          <div className="mt-3 flex-1 overflow-y-auto">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Cart Sidebar */}
        <div className="hidden w-80 flex-shrink-0 border-l border-border p-4 md:block lg:w-96">
          <CartPanel
            items={cart}
            onUpdateQty={updateQty}
            onRemove={removeItem}
            onClear={clearCart}
            onCheckout={handleCheckout}
          />
        </div>
      </div>

      {/* Mobile Cart Summary */}
      {cart.length > 0 && (
        <div className="border-t border-border bg-card p-3 md:hidden">
          <button
            onClick={handleCheckout}
            className="bakery-gradient flex w-full items-center justify-between rounded-lg px-4 py-3 font-bold text-primary-foreground"
          >
            <span>
              🛒 {cart.reduce((s, i) => s + i.quantity, 0)} articoli
            </span>
            <span>
              €{cart.reduce((s, i) => s + i.price * i.quantity, 0).toFixed(2)} →
              Scontrino
            </span>
          </button>
        </div>
      )}

      {/* Receipt Modal */}
      {showReceipt && (
        <ReceiptModal
          items={cart}
          receiptNumber={receiptNumber}
          onClose={() => setShowReceipt(false)}
          onNewOrder={handleNewOrder}
        />
      )}
    </div>
  );
};

export default Index;
