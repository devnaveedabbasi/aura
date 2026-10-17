import React, { useState } from 'react';
import { CartItem, Flavor } from '../types';
import { FLAVORS } from '../data/flavors';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [promoCode, setPromoCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [promoApplied, setPromoApplied] = useState<boolean>(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'success'>('details');

  const [customerInfo, setCustomerInfo] = useState({
    name: 'Julian Sterling',
    email: 'julian@sterling.design',
    address: '42 Belgrave Square, Flat 3B',
    city: 'London',
    postcode: 'SW1X 8PZ',
  });

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const freeShippingThreshold = 40;
  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 5.95;
  const total = Math.max(0, subtotal - discountAmount + shippingCost);
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'AURA10') {
      setDiscountPercent(10);
      setPromoApplied(true);
    } else if (promoCode.trim().toUpperCase() === 'VIP20') {
      setDiscountPercent(20);
      setPromoApplied(true);
    } else {
      alert("Invalid code. Try using 'AURA10' for 10% off your tasting flight!");
    }
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('success');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md transition-opacity"
      />

      {/* Slide-over Drawer */}
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#070e1c] border-l border-white/10 shadow-2xl flex flex-col text-white">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-rose-400" />
            <h3 className="font-display font-black text-lg uppercase tracking-wider text-white">
              Your Reserve Bag ({items.reduce((s, i) => s + i.quantity, 0)})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="px-6 py-3 bg-white/[0.02] border-b border-white/5">
          <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
            {amountToFreeShipping > 0 ? (
              <span className="text-neutral-300">
                Add <strong className="text-rose-400">${amountToFreeShipping.toFixed(2)}</strong> more for <strong className="text-emerald-400">Free Chilled Delivery</strong>
              </span>
            ) : (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                You unlocked Complimentary Express Delivery!
              </span>
            )}
            <span className="text-neutral-400 text-[11px] font-bold">
              {Math.round(freeShippingProgress)}%
            </span>
          </div>
          <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-500 to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {items.length === 0 ? (
            <div className="py-20 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-500 mb-4">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h4 className="font-display font-bold text-base uppercase text-neutral-200 mb-1">
                Your Tasting Bag is Empty
              </h4>
              <p className="text-xs text-neutral-400 max-w-xs mb-6">
                Discover our signature botanicals and experience the crisp rush of mountain spring minerals.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 text-white font-bold text-xs uppercase tracking-wider"
              >
                Explore All Flavors
              </button>
            </div>
          ) : (
            items.map((item, index) => {
              const flavor = FLAVORS.find((f) => f.id === item.flavorId) || FLAVORS[0];
              return (
                <div
                  key={`${item.flavorId}-${item.packType}-${index}`}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: flavor.themeColor.primary }}
                      />
                      <h4 className="font-bold text-sm text-white">{flavor.name}</h4>
                    </div>
                    <span className="text-xs text-neutral-400 block mt-0.5">
                      {item.packName} ({item.cansCount} cans)
                    </span>
                    <span className="text-xs font-black text-rose-400 block mt-1">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>

                  {/* Quantity Controller */}
                  <div className="flex items-center gap-2 bg-black/50 border border-white/10 rounded-xl px-2 py-1">
                    <button
                      onClick={() => onUpdateQuantity(index, -1)}
                      className="p-1 text-neutral-400 hover:text-white transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold text-white px-1.5">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(index, 1)}
                      className="p-1 text-neutral-400 hover:text-white transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(index)}
                    className="p-1.5 text-neutral-500 hover:text-rose-400 transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {items.length > 0 && (
          <div className="p-5 sm:p-6 bg-white/[0.03] border-t border-white/10 flex flex-col gap-4">
            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                placeholder="Discount Code (e.g. AURA10)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-rose-500"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Apply
              </button>
            </form>

            {promoApplied && (
              <div className="text-[11px] text-emerald-400 flex items-center justify-between font-bold">
                <span>Code AURA10 applied (10% off)</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-neutral-300">
              <div className="flex justify-between">
                <span className="text-neutral-400">Subtotal</span>
                <span className="font-semibold text-white">${subtotal.toFixed(2)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Botanical Reserve Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-neutral-400">Chilled Express Shipping</span>
                <span className="font-semibold text-white">
                  {shippingCost === 0 ? <span className="text-emerald-400 font-bold">FREE</span> : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-white/10">
                <span>Grand Total</span>
                <span className="text-rose-400 text-base font-black">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => {
                setCheckoutStep('details');
                setShowCheckoutModal(true);
              }}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-rose-600 via-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-display font-extrabold text-xs sm:text-sm uppercase tracking-[0.16em] shadow-[0_10px_30px_rgba(225,29,72,0.4)] transition-all flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout • ${total.toFixed(2)}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Checkout Modal */}
      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-[#0b1324] border border-white/20 rounded-3xl max-w-lg w-full p-6 sm:p-8 text-white relative shadow-2xl">
            {checkoutStep === 'details' ? (
              <form onSubmit={handleCompleteOrder} className="flex flex-col gap-4 text-left">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <h3 className="font-display font-black text-xl uppercase tracking-wider text-white">
                    Chilled Direct Dispatch
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowCheckoutModal(false)}
                    className="text-neutral-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>

                <div className="text-xs text-neutral-300">
                  Enter your dispatch destination. All cans are packed in refrigerated insulated eco-liners.
                </div>

                <div>
                  <label className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                    Email Address (For Live Order Tracking)
                  </label>
                  <input
                    type="email"
                    required
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    required
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      required
                      value={customerInfo.city}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      required
                      value={customerInfo.postcode}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, postcode: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-rose-500"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs mb-3">
                    <span className="text-neutral-400">Total Charged</span>
                    <span className="text-base font-black text-rose-400">${total.toFixed(2)}</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-display font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-emerald-900/50"
                  >
                    Confirm & Authorize Dispatch (${total.toFixed(2)})
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-black text-2xl uppercase tracking-wider text-white mb-2">
                  Order Placed & Dispatched!
                </h3>
                <p className="text-xs text-neutral-300 max-w-sm mb-4 leading-relaxed">
                  Your order has been allocated to our central bonded facility. A dispatch tracking link has been sent to <strong>{customerInfo.email}</strong>.
                </p>
                <div className="p-3 rounded-xl bg-black/60 border border-white/10 mb-6 text-xs text-neutral-400 font-mono">
                  Order ID: <span className="text-rose-400 font-bold">AUR-2026-98124</span>
                </div>
                <button
                  onClick={() => {
                    setShowCheckoutModal(false);
                    onClearCart();
                    onClose();
                  }}
                  className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Return to Store
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
