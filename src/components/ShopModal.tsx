import React, { useState } from 'react';
import { X, ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';

interface ShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSuccess: () => void;
}

const PRODUCTS = [
  { id: 'cola', name: 'Evoca Cola', img: '/assets/1.png', desc: 'Natural mineral water & black seed' },
  { id: 'strawberry', name: 'Evoca Strawberry', img: '/assets/2.png', desc: 'Freshly pressed strawberry juice' },
  { id: 'orange', name: 'Evoca Orange', img: '/assets/4.png', desc: 'Finest citrus extracts & spring water' },
  { id: 'mango', name: 'Evoca Mango', img: '/assets/3.png', desc: 'Exotic tropical sun-ripened mango' },
  { id: 'zero', name: 'Evoca Cola Zero', img: '/assets/5.png', desc: '0 sugar, 1 calorie, black seed kola' },
];

export const ShopModal: React.FC<ShopModalProps> = ({ isOpen, onClose, onAddSuccess }) => {
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0].id);
  const [selectedPack, setSelectedPack] = useState<'4' | '12' | '24'>('12');
  const [step, setStep] = useState<'select' | 'checkout' | 'success'>('select');

  if (!isOpen) return null;

  const currentProd = PRODUCTS.find((p) => p.id === selectedProduct) || PRODUCTS[0];
  const price = selectedPack === '4' ? 12.00 : selectedPack === '12' ? 32.00 : 58.00;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    onAddSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-[#051329] border border-white/20 rounded-3xl max-w-2xl w-full p-6 sm:p-8 text-white relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'select' && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#F32535]/10 border border-[#F32535]/30 flex items-center justify-center text-[#F32535]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-2xl uppercase tracking-wider text-white">
                  Buy Evoca Online
                </h3>
                <p className="text-xs text-neutral-400">
                  Direct dispatch from central logistics. Available for TikTok Shop & Express Home Delivery.
                </p>
              </div>
            </div>

            {/* Product Selector */}
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">
              Select Flavor:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-6">
              {PRODUCTS.map((prod) => (
                <button
                  key={prod.id}
                  onClick={() => setSelectedProduct(prod.id)}
                  className={`p-2 rounded-xl border flex flex-col items-center text-center transition-all cursor-pointer ${
                    selectedProduct === prod.id
                      ? 'bg-[#E31E2B]/20 border-[#E31E2B] text-white shadow-lg shadow-red-900/40'
                      : 'bg-white/5 border-white/10 text-neutral-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <img src={prod.img} alt={prod.name} className="h-16 w-auto object-contain mb-1" />
                  <span className="text-[11px] font-bold line-clamp-1">{prod.name}</span>
                </button>
              ))}
            </div>

            {/* Pack Selector */}
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">
              Select Pack Size:
            </label>
            <div className="grid grid-cols-3 gap-3 mb-6">
              <button
                onClick={() => setSelectedPack('4')}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedPack === '4'
                    ? 'bg-[#E31E2B]/20 border-[#E31E2B]'
                    : 'bg-white/5 border-white/10 text-neutral-400'
                }`}
              >
                <span className="text-xs font-bold block text-white">4-Pack Sampler</span>
                <span className="text-base font-black text-[#F32535] mt-1 block">$12.00</span>
              </button>

              <button
                onClick={() => setSelectedPack('12')}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer relative ${
                  selectedPack === '12'
                    ? 'bg-[#E31E2B]/20 border-[#E31E2B]'
                    : 'bg-white/5 border-white/10 text-neutral-400'
                }`}
              >
                <span className="absolute -top-2 right-2 bg-emerald-500 text-black text-[9px] font-black px-1.5 py-0.5 rounded-full">
                  POPULAR
                </span>
                <span className="text-xs font-bold block text-white">12-Pack Case</span>
                <span className="text-base font-black text-[#F32535] mt-1 block">$32.00</span>
              </button>

              <button
                onClick={() => setSelectedPack('24')}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  selectedPack === '24'
                    ? 'bg-[#E31E2B]/20 border-[#E31E2B]'
                    : 'bg-white/5 border-white/10 text-neutral-400'
                }`}
              >
                <span className="text-xs font-bold block text-white">24-Pack Master</span>
                <span className="text-base font-black text-[#F32535] mt-1 block">$58.00</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between mb-6">
              <div>
                <span className="text-xs text-neutral-400 block">Total for {currentProd.name}</span>
                <span className="text-xl font-black text-white">${price.toFixed(2)}</span>
              </div>
              <button
                onClick={() => setStep('checkout')}
                className="btn btn-primary bg-[#F32535] hover:bg-[#d11e2b] text-white px-6 py-3 font-bold text-xs uppercase"
              >
                Continue to Checkout &rarr;
              </button>
            </div>
          </div>
        )}

        {step === 'checkout' && (
          <form onSubmit={handleCheckout} className="space-y-4">
            <h3 className="font-black text-2xl uppercase text-white mb-2">
              Express Shipping Details
            </h3>
            <div>
              <label className="text-xs text-neutral-400 uppercase font-bold block mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                defaultValue="Alex Parker"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 uppercase font-bold block mb-1">
                Delivery Address
              </label>
              <input
                type="text"
                required
                defaultValue="22 Oxford Street, London, W1D 1BS"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
              />
            </div>
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex justify-between items-center text-sm">
              <span className="text-neutral-300">Total with Free UK Shipping:</span>
              <strong className="text-xl text-[#F32535]">${price.toFixed(2)}</strong>
            </div>
            <button
              type="submit"
              className="w-full btn btn-primary bg-[#F32535] hover:bg-[#d11e2b] text-white py-4 font-bold uppercase text-xs shadow-xl"
            >
              Confirm Order (${price.toFixed(2)})
            </button>
          </form>
        )}

        {step === 'success' && (
          <div className="py-12 text-center flex flex-col items-center">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mb-4 animate-bounce" />
            <h3 className="text-2xl font-black uppercase text-white mb-2">Order Confirmed!</h3>
            <p className="text-sm text-neutral-300 max-w-sm mb-6">
              Your case of <strong>{currentProd.name}</strong> has been received and scheduled for refrigerated express dispatch.
            </p>
            <button
              onClick={() => {
                setStep('select');
                onClose();
              }}
              className="btn btn-primary bg-[#F32535] text-white px-8 py-3 uppercase font-bold text-xs"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
