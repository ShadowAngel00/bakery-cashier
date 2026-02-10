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
  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
  // IVA al 10% per prodotti alimentari
  const ivaRate = 10;
  const imponibile = total / (1 + ivaRate / 100);
  const iva = total - imponibile;
  const now = new Date();
  const dateStr = now.toLocaleDateString("it-IT", { day: "2-digit", month: "2-digit", year: "numeric" });
  const timeStr = now.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm print:bg-transparent print:backdrop-blur-none">
      <div className="relative mx-4 w-full max-w-[320px] animate-in fade-in zoom-in-95 duration-200">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute -right-2 -top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-card text-muted-foreground shadow-lg hover:text-foreground print:hidden"
        >
          <X size={16} />
        </button>

        {/* Receipt */}
        <div
          className="receipt-paper rounded-lg px-5 py-6 shadow-xl print:shadow-none print:rounded-none print:px-2 print:py-0"
          id="receipt"
          style={{ fontFamily: "'Courier New', 'Lucida Console', monospace", fontSize: "12px", lineHeight: "1.5" }}
        >
          {/* Header azienda */}
          <div className="text-center">
            <p className="text-sm font-bold tracking-wide">PANIFICIO BUON PANE</p>
            <p className="text-[11px]">di Rossi Mario</p>
            <p className="text-[11px]">Via Roma 42 - 20121 Milano (MI)</p>
            <p className="text-[11px]">Tel. 02 1234567</p>
            <p className="text-[11px]">P.IVA 01234567890</p>
            <p className="text-[11px]">C.F. RSSMRA80A01F205X</p>
          </div>

          <p className="my-2 text-center text-[10px] font-bold tracking-widest">
            ────────────────────────────
          </p>

          <p className="text-center text-[11px] font-bold tracking-wider">
            DOCUMENTO COMMERCIALE
          </p>
          <p className="text-center text-[10px]">di vendita o prestazione</p>

          <p className="my-2 text-center text-[10px]">
            ────────────────────────────
          </p>

          {/* Intestazione colonne */}
          <div className="flex justify-between text-[10px] font-bold text-muted-foreground">
            <span className="flex-1">DESCRIZIONE</span>
            <span className="w-12 text-right">IMP.</span>
          </div>

          <p className="text-[10px] text-muted-foreground">----------------------------</p>

          {/* Righe prodotti */}
          <div className="space-y-0.5">
            {items.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between text-[11px]">
                  <span className="flex-1 truncate pr-2 uppercase">
                    {item.name}
                  </span>
                  <span className="w-16 text-right font-medium">
                    {(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
                {item.quantity > 1 && (
                  <p className="text-[10px] text-muted-foreground pl-2">
                    {item.quantity} x {item.price.toFixed(2)}
                  </p>
                )}
              </div>
            ))}
          </div>

          <p className="my-2 text-[10px]">----------------------------</p>

          {/* Numero articoli */}
          <div className="flex justify-between text-[11px]">
            <span>NR. ARTICOLI</span>
            <span className="font-medium">{totalQty}</span>
          </div>

          <p className="my-1 text-[10px]">============================</p>

          {/* TOTALE */}
          <div className="flex justify-between text-sm font-bold">
            <span>TOTALE EURO</span>
            <span>€ {total.toFixed(2)}</span>
          </div>

          <p className="my-1 text-[10px]">============================</p>

          {/* Pagamento */}
          <div className="space-y-0.5 text-[11px]">
            <div className="flex justify-between">
              <span>CONTANTI</span>
              <span>€ {total.toFixed(2)}</span>
            </div>
          </div>

          <p className="my-2 text-[10px]">----------------------------</p>

          {/* Riepilogo IVA */}
          <p className="text-[10px] font-bold">RIEPILOGO IVA</p>
          <div className="mt-1 text-[10px]">
            <div className="flex justify-between font-bold text-muted-foreground">
              <span className="w-10">%IVA</span>
              <span className="w-16 text-right">IMPON.</span>
              <span className="w-14 text-right">IMPOSTA</span>
              <span className="w-14 text-right">TOTALE</span>
            </div>
            <div className="flex justify-between">
              <span className="w-10">{ivaRate}%</span>
              <span className="w-16 text-right">{imponibile.toFixed(2)}</span>
              <span className="w-14 text-right">{iva.toFixed(2)}</span>
              <span className="w-14 text-right">{total.toFixed(2)}</span>
            </div>
          </div>

          <p className="my-2 text-[10px]">----------------------------</p>

          {/* Dati fiscali */}
          <div className="space-y-0.5 text-[10px] text-muted-foreground">
            <div className="flex justify-between">
              <span>DATA</span>
              <span>{dateStr}</span>
            </div>
            <div className="flex justify-between">
              <span>ORA</span>
              <span>{timeStr}</span>
            </div>
            <div className="flex justify-between">
              <span>DOC. N.</span>
              <span>{String(receiptNumber).padStart(4, "0")}-{now.getFullYear()}</span>
            </div>
            <div className="flex justify-between">
              <span>CASSA</span>
              <span>01</span>
            </div>
            <div className="flex justify-between">
              <span>OPERATORE</span>
              <span>001</span>
            </div>
          </div>

          <p className="my-2 text-[10px]">----------------------------</p>

          {/* Matricola RT */}
          <div className="text-center text-[10px] text-muted-foreground">
            <p>RT N. ABCD1234567</p>
            <p>Matr. 12345678</p>
          </div>

          <p className="my-2 text-[10px] text-center">----------------------------</p>

          <p className="text-center text-[11px] font-medium">
            GRAZIE E ARRIVEDERCI!
          </p>

          {/* Spazio per taglio */}
          <div className="mt-4 border-t border-dashed border-receipt-border" />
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
