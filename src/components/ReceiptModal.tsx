import { CartItem } from "@/data/products";
import { X, Download } from "lucide-react";
import { useRef, useCallback, useEffect } from "react";

interface ReceiptModalProps {
  items: CartItem[];
  receiptNumber: number;
  onClose: () => void;
  onNewOrder: () => void;
}

const ReceiptModal = ({ items, receiptNumber, onClose, onNewOrder }: ReceiptModalProps) => {
  const receiptRef = useRef<HTMLDivElement>(null);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
  const ivaRate = 10;
  const imponibile = total / (1 + ivaRate / 100);
  const iva = total - imponibile;
  const now = new Date();
  const dateStr = now.toLocaleDateString("it-IT", { day: "2-digit", month: "2-digit", year: "numeric" });
  const timeStr = now.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const docNumber = `${String(receiptNumber).padStart(4, "0")}-${now.getFullYear()}`;

  const generatePDF = useCallback(() => {
    const content = receiptRef.current;
    if (!content) return;

    const printWindow = window.open("", "_blank", "width=320,height=600");
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Scontrino_${docNumber}</title>
        <style>
          @page {
            size: 80mm auto;
            margin: 2mm;
          }
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Courier New', 'Lucida Console', monospace;
            font-size: 11px;
            line-height: 1.5;
            color: #1a1a1a;
            background: #fff;
            width: 76mm;
            padding: 4mm;
          }
          .center { text-align: center; }
          .bold { font-weight: bold; }
          .small { font-size: 9px; }
          .tiny { font-size: 8px; }
          .sep { text-align: center; font-size: 9px; margin: 3px 0; color: #666; }
          .row { display: flex; justify-content: space-between; }
          .total-row { display: flex; justify-content: space-between; font-size: 13px; font-weight: bold; }
          .muted { color: #666; }
          .items { margin: 2px 0; }
          .item-detail { padding-left: 8px; font-size: 9px; color: #666; }
          table { width: 100%; font-size: 9px; border-collapse: collapse; }
          th { text-align: left; font-weight: bold; color: #666; }
          th:not(:first-child), td:not(:first-child) { text-align: right; }
        </style>
      </head>
      <body>
        <div class="center bold" style="font-size:12px;letter-spacing:1px;">PANIFICIO BUON PANE</div>
        <div class="center small">di Rossi Mario</div>
        <div class="center small">Via Roma 42 - 20121 Milano (MI)</div>
        <div class="center small">Tel. 02 1234567</div>
        <div class="center small">P.IVA 01234567890</div>
        <div class="center small">C.F. RSSMRA80A01F205X</div>
        <div class="sep">────────────────────────────</div>
        <div class="center bold" style="letter-spacing:2px;">DOCUMENTO COMMERCIALE</div>
        <div class="center small">di vendita o prestazione</div>
        <div class="sep">────────────────────────────</div>
        <div class="row small bold muted"><span>DESCRIZIONE</span><span>IMP.</span></div>
        <div class="sep" style="color:#999;">----------------------------</div>
        <div class="items">
          ${items.map(item => `
            <div class="row"><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-right:8px;text-transform:uppercase;">${item.name}</span><span style="min-width:50px;text-align:right;">${(item.price * item.quantity).toFixed(2)}</span></div>
            ${item.quantity > 1 ? `<div class="item-detail">${item.quantity} x ${item.price.toFixed(2)}</div>` : ''}
          `).join('')}
        </div>
        <div class="sep" style="color:#999;">----------------------------</div>
        <div class="row small"><span>NR. ARTICOLI</span><span>${totalQty}</span></div>
        <div class="sep">============================</div>
        <div class="total-row"><span>TOTALE EURO</span><span>€ ${total.toFixed(2)}</span></div>
        <div class="sep">============================</div>
        <div class="row small"><span>CONTANTI</span><span>€ ${total.toFixed(2)}</span></div>
        <div class="sep" style="color:#999;">----------------------------</div>
        <div class="small bold">RIEPILOGO IVA</div>
        <table style="margin-top:3px;">
          <tr><th>%IVA</th><th>IMPON.</th><th>IMPOSTA</th><th>TOTALE</th></tr>
          <tr><td>${ivaRate}%</td><td>${imponibile.toFixed(2)}</td><td>${iva.toFixed(2)}</td><td>${total.toFixed(2)}</td></tr>
        </table>
        <div class="sep" style="color:#999;">----------------------------</div>
        <div class="row tiny muted"><span>DATA</span><span>${dateStr}</span></div>
        <div class="row tiny muted"><span>ORA</span><span>${timeStr}</span></div>
        <div class="row tiny muted"><span>DOC. N.</span><span>${docNumber}</span></div>
        <div class="row tiny muted"><span>CASSA</span><span>01</span></div>
        <div class="row tiny muted"><span>OPERATORE</span><span>001</span></div>
        <div class="sep" style="color:#999;">----------------------------</div>
        <div class="center tiny muted">RT N. ABCD1234567</div>
        <div class="center tiny muted">Matr. 12345678</div>
        <div class="sep" style="color:#999;">----------------------------</div>
        <div class="center bold" style="font-size:10px;">GRAZIE E ARRIVEDERCI!</div>
      </body>
      </html>
    `);
    printWindow.document.close();

    // Auto-trigger print (save as PDF)
    setTimeout(() => {
      printWindow.print();
    }, 300);
  }, [items, total, totalQty, imponibile, iva, ivaRate, dateStr, timeStr, docNumber]);

  // Auto-genera PDF all'apertura
  useEffect(() => {
    const timer = setTimeout(() => generatePDF(), 500);
    return () => clearTimeout(timer);
  }, [generatePDF]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm">
      <div className="relative mx-4 w-full max-w-[320px] animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute -right-2 -top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-card text-muted-foreground shadow-lg hover:text-foreground"
        >
          <X size={16} />
        </button>

        <div
          ref={receiptRef}
          className="receipt-paper rounded-lg px-5 py-6 shadow-xl max-h-[70vh] overflow-y-auto"
          style={{ fontFamily: "'Courier New', 'Lucida Console', monospace", fontSize: "12px", lineHeight: "1.5" }}
        >
          <div className="text-center">
            <p className="text-sm font-bold tracking-wide">PANIFICIO BUON PANE</p>
            <p className="text-[11px]">di Rossi Mario</p>
            <p className="text-[11px]">Via Roma 42 - 20121 Milano (MI)</p>
            <p className="text-[11px]">Tel. 02 1234567</p>
            <p className="text-[11px]">P.IVA 01234567890</p>
            <p className="text-[11px]">C.F. RSSMRA80A01F205X</p>
          </div>
          <p className="my-2 text-center text-[10px]">────────────────────────────</p>
          <p className="text-center text-[11px] font-bold tracking-wider">DOCUMENTO COMMERCIALE</p>
          <p className="text-center text-[10px]">di vendita o prestazione</p>
          <p className="my-2 text-center text-[10px]">────────────────────────────</p>
          <div className="flex justify-between text-[10px] font-bold text-muted-foreground">
            <span className="flex-1">DESCRIZIONE</span>
            <span className="w-12 text-right">IMP.</span>
          </div>
          <p className="text-[10px] text-muted-foreground">----------------------------</p>
          <div className="space-y-0.5">
            {items.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between text-[11px]">
                  <span className="flex-1 truncate pr-2 uppercase">{item.name}</span>
                  <span className="w-16 text-right font-medium">{(item.price * item.quantity).toFixed(2)}</span>
                </div>
                {item.quantity > 1 && (
                  <p className="text-[10px] text-muted-foreground pl-2">{item.quantity} x {item.price.toFixed(2)}</p>
                )}
              </div>
            ))}
          </div>
          <p className="my-2 text-[10px]">----------------------------</p>
          <div className="flex justify-between text-[11px]">
            <span>NR. ARTICOLI</span>
            <span className="font-medium">{totalQty}</span>
          </div>
          <p className="my-1 text-[10px]">============================</p>
          <div className="flex justify-between text-sm font-bold">
            <span>TOTALE EURO</span>
            <span>€ {total.toFixed(2)}</span>
          </div>
          <p className="my-1 text-[10px]">============================</p>
          <div className="flex justify-between text-[11px]">
            <span>CONTANTI</span>
            <span>€ {total.toFixed(2)}</span>
          </div>
          <p className="my-2 text-[10px]">----------------------------</p>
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
          <div className="space-y-0.5 text-[10px] text-muted-foreground">
            <div className="flex justify-between"><span>DATA</span><span>{dateStr}</span></div>
            <div className="flex justify-between"><span>ORA</span><span>{timeStr}</span></div>
            <div className="flex justify-between"><span>DOC. N.</span><span>{docNumber}</span></div>
            <div className="flex justify-between"><span>CASSA</span><span>01</span></div>
            <div className="flex justify-between"><span>OPERATORE</span><span>001</span></div>
          </div>
          <p className="my-2 text-[10px]">----------------------------</p>
          <div className="text-center text-[10px] text-muted-foreground">
            <p>RT N. ABCD1234567</p>
            <p>Matr. 12345678</p>
          </div>
          <p className="my-2 text-[10px] text-center">----------------------------</p>
          <p className="text-center text-[11px] font-medium">GRAZIE E ARRIVEDERCI!</p>
          <div className="mt-4 border-t border-dashed border-receipt-border" />
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={generatePDF}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-secondary py-3 text-sm font-semibold text-secondary-foreground hover:bg-secondary/80"
          >
            <Download size={16} />
            Salva PDF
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
