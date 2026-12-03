import { CheckCircle2, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CartItem, WHATSAPP_NUMBER, formatRupiah } from '../data/catalog';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  total: number;
  summaryText: string;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD Solo Raya' | 'Transfer & Kargo'>(
    'COD Solo Raya'
  );
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Mohon lengkapi nama, nomor WhatsApp, dan alamat pengiriman.');
      return;
    }
    setFormError('');

    const orderNum = `KC-${Math.floor(1000 + Math.random() * 9000)}`;
    const itemLines = items
      .map(
        (item) =>
          `• ${item.name} (${item.variantLabel}) × ${item.quantity} = ${formatRupiah(
            item.unitPrice * item.quantity
          )}`
      )
      .join('\n');

    const summaryText =
      `Halo Kavana Terpal, saya ingin konfirmasi pesanan #${orderNum}:\n\n` +
      `${itemLines}\n\n` +
      `Total: ${formatRupiah(subtotal)}\n` +
      `Metode: ${paymentMethod}\n` +
      `Pemesan: ${customerName.trim()}\n` +
      `WhatsApp: ${phone.trim()}\n` +
      `Alamat: ${address.trim()}`;

    setConfirmation({
      orderNumber: orderNum,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      paymentMethod,
      total: subtotal,
      summaryText,
    });
    onClearCart();
  };

  const resetAndClose = () => {
    setConfirmation(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#052347]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja dan Pemesanan"
      onClick={resetAndClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#A8CEF5] bg-[#094382] px-6 py-4 text-white">
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight">
              {confirmation ? 'Pesanan Tercatat' : 'Keranjang Pesanan'}
            </h2>
            {!confirmation && (
              <p className="font-sans text-xs font-normal text-blue-100">
                {items.length} jenis produk · Bebas ongkir COD kota Solo min. Rp1.000.000
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Tutup keranjang"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/15 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmation ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-5">
                <div className="flex items-center gap-2.5 text-emerald-900">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="font-display text-base font-bold">
                    Pesanan #{confirmation.orderNumber} Siap Diproses
                  </span>
                </div>
                <p className="mt-2 font-sans text-sm font-normal leading-relaxed text-emerald-900">
                  Rincian pesanan telah dibuat. Klik tombol di bawah untuk langsung mengirim
                  formulir ini ke WhatsApp resmi Kavana Terpal agar jadwal produksi atau COD segera
                  dikonfirmasi.
                </p>
              </div>

              <dl className="space-y-2.5 rounded-xl border border-[#B8D6F5] bg-[#F2F7FD] p-4 font-sans text-sm">
                <div className="flex justify-between">
                  <dt className="font-normal text-slate-600">Nama Pemesan</dt>
                  <dd className="font-medium text-[#062A56]">{confirmation.customerName}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="font-normal text-slate-600">No. WhatsApp</dt>
                  <dd className="tabular-nums text-[#062A56]">{confirmation.phone}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="font-normal text-slate-600">Metode</dt>
                  <dd className="font-medium text-[#062A56]">{confirmation.paymentMethod}</dd>
                </div>
                <div className="flex justify-between border-t border-[#B8D6F5] pt-2.5">
                  <dt className="font-display font-semibold text-[#062A56]">Total Estimasi</dt>
                  <dd className="font-display font-semibold tabular-nums text-[#094382]">
                    {formatRupiah(confirmation.total)}
                  </dd>
                </div>
              </dl>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  confirmation.summaryText
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#094382] px-5 py-3 font-display text-sm font-semibold text-white hover:bg-[#06305E] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Kirim Konfirmasi ke WhatsApp Kavana Terpal</span>
              </a>

              <button
                type="button"
                onClick={resetAndClose}
                className="min-h-11 w-full rounded-full border border-[#96C3F0] bg-white px-5 py-2.5 font-display text-sm font-semibold text-[#062A56] hover:bg-[#DCEEFF] cursor-pointer"
              >
                Kembali ke Katalog
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <p className="font-display text-lg font-bold text-[#062A56]">
                Keranjang masih kosong
              </p>
              <p className="mt-1.5 max-w-xs font-sans text-sm font-normal leading-relaxed text-slate-600">
                Pilih kolam bulat, kolam kotak, atau hitung ukuran custom Anda terlebih dahulu.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 min-h-10 rounded-full bg-[#094382] px-6 py-2 font-display text-sm font-semibold text-white hover:bg-[#06305E] cursor-pointer"
              >
                Lihat Produk
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-slate-200 border-b border-slate-200 pb-4">
                {items.map((item) => (
                  <li key={item.cartItemId} className="py-4 first:pt-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-sm font-semibold text-[#062A56]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 font-sans text-xs font-normal text-slate-600">
                          {item.variantLabel}
                        </p>
                        {item.customNote && (
                          <p className="mt-0.5 font-sans text-xs font-medium text-[#094382]">
                            {item.customNote}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartItemId)}
                        aria-label={`Hapus ${item.name}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#A8CEF5]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartItemId, -1)}
                          aria-label="Kurangi jumlah"
                          className="inline-flex h-9 w-9 items-center justify-center text-[#062A56] hover:bg-[#DCEEFF] rounded-l-full cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center font-display text-xs font-semibold tabular-nums text-[#062A56]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartItemId, 1)}
                          aria-label="Tambah jumlah"
                          className="inline-flex h-9 w-9 items-center justify-center text-[#062A56] hover:bg-[#DCEEFF] rounded-r-full cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="font-display text-sm font-semibold tabular-nums text-[#062A56]">
                        {formatRupiah(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                <h3 className="font-display text-sm font-bold uppercase tracking-wide text-[#062A56]">
                  Data Pengiriman &amp; Pembayaran
                </h3>

                {formError && (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 font-sans text-xs font-normal text-red-700">
                    {formError}
                  </p>
                )}

                <div>
                  <label
                    htmlFor="cust-name"
                    className="block font-sans text-xs font-medium text-slate-700"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="mt-1 min-h-10 w-full rounded-lg border border-[#A8CEF5] px-3 font-sans text-sm font-normal text-slate-900 focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cust-phone"
                    className="block font-sans text-xs font-medium text-slate-700"
                  >
                    Nomor WhatsApp Aktif
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0831xxxxxxxx"
                    className="mt-1 min-h-10 w-full rounded-lg border border-[#A8CEF5] px-3 font-sans text-sm font-normal text-slate-900 focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cust-addr"
                    className="block font-sans text-xs font-medium text-slate-700"
                  >
                    Alamat / Kecamatan Pengiriman
                  </label>
                  <textarea
                    id="cust-addr"
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Contoh: Jl. Adi Sucipto, Colomadu, Karanganyar"
                    className="mt-1 w-full rounded-lg border border-[#A8CEF5] p-3 font-sans text-sm font-normal text-slate-900 focus:border-[#094382] focus:outline-none focus:ring-2 focus:ring-[#094382]/20"
                  />
                </div>

                <div>
                  <span className="block font-sans text-xs font-medium text-slate-700">
                    Metode Pembayaran
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(['COD Solo Raya', 'Transfer & Kargo'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`min-h-10 rounded-full border px-3 py-2 font-display text-xs font-semibold transition-colors cursor-pointer ${
                          paymentMethod === method
                            ? 'border-[#094382] bg-[#DCEEFF] text-[#062A56]'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-[#96C3F0]'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>

        {!confirmation && items.length > 0 && (
          <div className="border-t border-[#B8D6F5] bg-[#F2F7FD] px-6 py-4">
            <div className="flex items-baseline justify-between">
              <span className="font-sans text-sm font-medium text-slate-700">Total Pesanan</span>
              <span className="font-display text-xl font-semibold tabular-nums text-[#062A56]">
                {formatRupiah(subtotal)}
              </span>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="mt-3 min-h-11 w-full rounded-full bg-[#094382] px-5 py-3 font-display text-sm font-semibold text-white hover:bg-[#06305E] transition-colors cursor-pointer"
            >
              Buat Ringkasan Pesanan
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
