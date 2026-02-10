import { CartItem } from "@/data/products";
import { Minus, Plus, Trash2 } from "lucide-react";

interface CartPanelProps {
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onCheckout: () => void;
}

const CartPanel = ({ items, onUpdateQty, onRemove, onClear, onCheckout }: CartPanelProps) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-card shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="text-lg font-bold text-card-foreground">🛒 Ordine</h2>
        {items.length > 0 && (
          <button
            onClick={onClear}
            className="text-xs font-medium text-destructive hover:underline"
          >
            Svuota
          </button>
        )}
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto px-4 py-2">
        {items.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Nessun prodotto aggiunto
          </p>
        ) : (
          <div className="space-y-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2"
              >
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium text-card-foreground">
                    {item.emoji} {item.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    €{item.price.toFixed(2)} cad.
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() =>
                      item.quantity === 1 ? onRemove(item.id) : onUpdateQty(item.id, -1)
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary text-secondary-foreground hover:bg-secondary/70"
                  >
                    {item.quantity === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
                  </button>
                  <span className="w-6 text-center text-sm font-bold text-card-foreground">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQty(item.id, 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <span className="ml-3 w-16 text-right text-sm font-bold text-card-foreground">
                  €{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-base font-bold text-card-foreground">Totale</span>
          <span className="text-xl font-bold text-primary">€{total.toFixed(2)}</span>
        </div>
        <button
          onClick={onCheckout}
          disabled={items.length === 0}
          className="bakery-gradient w-full rounded-lg py-3 text-base font-bold text-primary-foreground shadow-md transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
        >
          💶 Stampa Scontrino
        </button>
      </div>
    </div>
  );
};

export default CartPanel;
