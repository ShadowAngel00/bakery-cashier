import { CartItem } from "@/data/products";
import { X, Printer } from "lucide-react";

interface ReceiptModalProps {
  items: CartItem[];
  receiptNumber: number;
  onClose: () => void;
  onNewOrder: () => void;
}

const ReceiptModal = ({ items, receiptNumber, onClose, onNewOrder }: ReceiptModalProps) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const iva = total * 0.22;
  const now = new Date();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm">
      <div className="relative mx-4 w-full max-w-sm animate-in fade-in zoom-in-95 duration-200">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute -right-2 -top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-card text-muted-foreground shadow-lg hover:text-foreground print:hidden"
        >
          <X size={16} />
        </button>

        {/* Receipt */}
        <div className="receipt-paper rounded-xl px-6 py-8 shadow-xl" id="receipt">
          <div className="text-center">
            <p className="text-2xl">🍞</p>
            <h3 className="mt-1 text-lg font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Panificio Buon Pane
            </h3>
            <p className="text-xs text-muted-foreground">Via Roma 42, Milano</p>
            <p className="text-xs text-muted-foreground">P.IVA: 01234567890</p>
          </div>

          <div className="my-3 border-t border-dashed border-receipt-border" />

          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Scontrino #{String(receiptNumber).padStart(4, "0")}</span>
            <span>
              {now.toLocaleDateString("it-IT")} {now.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" })}
            </span>
          </div>

          <div className="my-3 border-t border-dashed border-receipt-border" />

          <div className="space-y-1">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>
                  {item.quantity}x {item.name}
                </span>
                <span className="font-medium">€{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="my-3 border-t border-dashed border-receipt-border" />

          <div className="space-y-1">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Imponibile</span>
              <span>€{(total - iva).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>IVA 22%</span>
              <span>€{iva.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-foreground">
              <span>TOTALE</span>
              <span>€{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="my-3 border-t border-dashed border-receipt-border" />

          <p className="text-center text-xs text-muted-foreground">
            Grazie e arrivederci! 🙏
          </p>
          <p className="mt-1 text-center text-[10px] text-muted-foreground">
            DOCUMENTO COMMERCIALE
          </p>
        </div>

        {/* Actions */}
        <div className="mt-4 flex gap-2 print:hidden">
          <button
            onClick={handlePrint}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-secondary py-3 text-sm font-semibold text-secondary-foreground hover:bg-secondary/80"
          >
            <Printer size={16} />
            Stampa
          </button>
          <button
            onClick={onNewOrder}
            className="bakery-gradient flex-1 rounded-lg py-3 text-sm font-bold text-primary-foreground hover:opacity-90"
          >
            Nuovo Ordine
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
