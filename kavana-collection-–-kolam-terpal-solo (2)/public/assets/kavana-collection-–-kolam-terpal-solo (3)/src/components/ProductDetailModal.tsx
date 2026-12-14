import { Calculator, Check, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CalculatorPreset, Product, ProductVariant, formatRupiah } from '../data/catalog';
import { PondShapeVisual } from './PondShapeVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
  onBuyNow?: (product: Product, variant: ProductVariant, quantity: number) => void;
  onOpenInCalculator?: (preset: CalculatorPreset) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  onOpenInCalculator,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
      setImgError(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const activePreset =
    selectedVariant.calculatorPreset ?? product.defaultCalculatorPreset;

  const handleSubmit = () => {
    onAddToCart(product, selectedVariant, quantity);
    onClose();
  };

  const handleDirectBuy = () => {
    if (onBuyNow) {
      onBuyNow(product, selectedVariant, quantity);
    } else {
      onAddToCart(product, selectedVariant, quantity);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#052347]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#B8D6F5] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A8CEF5] bg-white text-[#062A56] hover:bg-[#DCEEFF] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-3 bg-[#E8F2FC] p-4 lg:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#BAE6FD] bg-white">
              {product.image && !imgError ? (
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover contrast-[1.06] saturate-[1.12]"
                />
              ) : (
                <div className="flex h-full min-h-[220px] items-center justify-center p-6 text-center">
                  <span className="font-display text-lg font-semibold text-[#062A56]">
                    {product.name}
                  </span>
                </div>
              )}
            </div>

            <div className="overflow-hidden rounded-xl border border-[#BAE6FD] bg-[#EFF7FF]">
              <PondShapeVisual
                shape={activePreset.shape}
                bulatPackage={activePreset.bulatPackage}
                diameter={activePreset.diameter}
                length={activePreset.length}
                width={activePreset.width}
                height={activePreset.height}
                materialId={activePreset.materialId}
                includeFrame={activePreset.includeFrame}
                includeDrain={activePreset.includeDrain}
              />
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center gap-2 font-sans text-xs text-slate-600">
                <span className="font-medium uppercase tracking-wider text-[#094382]">
                  {product.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-normal">{product.material}</span>
              </div>

              <h2
                id="pdp-title"
                className="mt-2 pr-10 font-display text-2xl font-semibold tracking-tight text-[#062A56]"
              >
                {product.name}
              </h2>

              <div className="mt-3 flex flex-wrap items-baseline gap-3">
                <span className="font-display text-2xl font-semibold tabular-nums text-[#062A56]">
                  {formatRupiah(selectedVariant.price)}
                </span>
                <span className="font-sans text-xs font-medium text-[#094382]">
                  Status: {selectedVariant.stockStatus}
                </span>
              </div>

              <p className="mt-4 font-sans text-sm font-normal leading-relaxed text-slate-700">
                {product.description}
              </p>

              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="block font-display text-xs font-semibold uppercase tracking-wide text-[#062A56]">
                    Pilih Ukuran / Variasi ({product.variants.length} opsi)
                  </label>
                  {onOpenInCalculator && (
                    <button
                      type="button"
                      onClick={() => onOpenInCalculator(activePreset)}
                      className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-[#0284C7] hover:text-[#094382] cursor-pointer"
                    >
                      <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Atur di Kalkulator Otomatis</span>
                    </button>
                  )}
                </div>
                <div className="mt-2.5 flex max-h-60 flex-col gap-2 overflow-y-auto pr-1">
                  {product.variants.map((variant) => {
                    const active = variant.id === selectedVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#094382] bg-[#DCEEFF] text-[#062A56]'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-[#96C3F0]'
                        }`}
                      >
                        <div>
                          <div className="font-display text-sm font-semibold">{variant.label}</div>
                          <div className="mt-0.5 font-sans text-xs font-normal text-slate-600">
                            {variant.dimensions}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-display text-sm font-semibold tabular-nums text-[#062A56]">
                            {formatRupiah(variant.price)}
                          </span>
                          {active && <Check className="h-4 w-4 text-[#094382]" aria-hidden="true" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-2.5 border-t border-slate-200 pt-5 sm:grid-cols-2">
                {product.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="font-sans text-xs font-normal text-slate-500">{spec.label}</dt>
                    <dd className="font-sans text-sm font-medium text-[#062A56]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
              <div className="inline-flex items-center rounded-full border border-[#A8CEF5] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah"
                  className="inline-flex h-11 w-11 items-center justify-center text-[#062A56] hover:bg-[#DCEEFF] rounded-l-full cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-display text-sm font-semibold tabular-nums text-[#062A56]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Tambah jumlah"
                  className="inline-flex h-11 w-11 items-center justify-center text-[#062A56] hover:bg-[#DCEEFF] rounded-r-full cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="btn-water min-h-11 rounded-full border border-[#094382] bg-white px-5 py-3 font-display text-xs font-semibold text-[#094382] hover:bg-[#EBF6FF] whitespace-nowrap cursor-pointer"
              >
                + Keranjang
              </button>

              <button
                type="button"
                onClick={handleDirectBuy}
                className="btn-water flex-1 min-h-11 rounded-full bg-gradient-to-r from-[#094382] to-[#0284C7] px-5 py-3 font-display text-xs sm:text-sm font-semibold text-white shadow-sm whitespace-nowrap cursor-pointer"
              >
                Beli &amp; Buat Struk · {formatRupiah(selectedVariant.price * quantity)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
