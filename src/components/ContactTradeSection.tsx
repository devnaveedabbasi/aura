import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, ShieldCheck, Sparkles } from 'lucide-react';

export const ContactTradeSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    inquiryType: 'Wholesale Stockist',
    volume: '10–50 Cases / Month',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedTicket(`AUR-TRD-${Math.floor(100000 + Math.random() * 900000)}`);
      setFormData({
        name: '',
        email: '',
        company: '',
        inquiryType: 'Wholesale Stockist',
        volume: '10–50 Cases / Month',
        message: '',
      });
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#040812] overflow-hidden">
      {/* Decorative gradient accents */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-rose-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <Mail className="w-3.5 h-3.5 text-rose-400" />
            Direct Trade & General Inquiries
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-[1.0]">
            CONNECT WITH <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-400">THE RESERVE</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base leading-relaxed">
            Whether you are expanding a beverage program or seeking retail distribution, our trade desk provides direct account onboarding and sample flight dispatch.
          </p>
        </div>

        {/* 2-Column Grid: Contact Details & Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Headquarters & Logistics Hubs */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col gap-6">
              <h3 className="font-display font-black text-xl text-white uppercase tracking-wider pb-3 border-b border-white/10">
                Aura Botanics Global Desks
              </h3>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-1">
                    London Headquarters
                  </h4>
                  <p className="text-sm text-neutral-200 font-medium">
                    14 Berkeley Botanical Square, Mayfair<br />
                    London W1J 6BQ, United Kingdom
                  </p>
                  <span className="text-[11px] text-neutral-400 block mt-1">
                    Direct UK Bonded Warehouse Transit
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1">
                    European Logistics Hub
                  </h4>
                  <p className="text-sm text-neutral-200 font-medium">
                    Friedrichstraße 118, Mitte<br />
                    10117 Berlin, Germany
                  </p>
                  <span className="text-[11px] text-neutral-400 block mt-1">
                    Schengen Freight Dispatch
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
                    Electronic Dispatch & Desk
                  </h4>
                  <p className="text-sm text-neutral-200 font-medium">
                    trade@aurabotanics.com<br />
                    hospitality@aurabotanics.com
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center gap-3 text-xs text-neutral-400">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Standard Trade Response: Guaranteed within 12 business hours.</span>
              </div>
            </div>

            {/* Quality & Certification Trust Card */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-4">
              <ShieldCheck className="w-8 h-8 text-emerald-400 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">
                  Audited Food Safety & Compliance
                </p>
                <p className="text-[11px] text-neutral-400 mt-0.5">
                  BRCGS Grade AA, ISO 22000, Certified Vegan & Non-GMO Verified.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Trade Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative">
              {submittedTicket ? (
                <div className="py-12 px-4 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-black text-2xl uppercase tracking-wider text-white mb-2">
                    Inquiry Lodged Successfully
                  </h3>
                  <p className="text-sm text-neutral-300 max-w-md mx-auto mb-4 leading-relaxed">
                    Thank you. Your dossier has been routed directly to our regional trade account director. A sample kit confirmation and wholesale price schedule will be emailed shortly.
                  </p>
                  <div className="p-3 rounded-xl bg-black/60 border border-white/10 mb-6">
                    <span className="text-xs text-neutral-400 font-mono">Reference Ticket: </span>
                    <strong className="text-rose-400 font-mono text-sm">{submittedTicket}</strong>
                  </div>
                  <button
                    onClick={() => setSubmittedTicket(null)}
                    className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 block mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Elena Rostova"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-rose-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 block mb-1.5">
                        Business Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="elena@restaurantgroup.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-rose-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 block mb-1.5">
                        Venue / Enterprise Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Apex Hospitality Group"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-rose-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 block mb-1.5">
                        Inquiry Nature
                      </label>
                      <select
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#091122] border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-rose-500 transition-colors"
                      >
                        <option value="Wholesale Stockist">Wholesale Stockist & Pallet Orders</option>
                        <option value="Restaurant & Hospitality Group">Restaurant & Hotel Hospitality Group</option>
                        <option value="Specialty Retail">Specialty Organic / Gourmet Retail</option>
                        <option value="International Importer">International Importer / Territory Exclusivity</option>
                        <option value="Media & Creator Collaboration">Media, Press & Creator Partnership</option>
                        <option value="Consumer Question">General Consumer Question</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 block mb-1.5">
                      Anticipated Monthly Can Volume
                    </label>
                    <select
                      value={formData.volume}
                      onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#091122] border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-rose-500 transition-colors"
                    >
                      <option value="Sample Discovery Flight Only">Sample Discovery Flight Only (4-12 cans)</option>
                      <option value="10–50 Cases / Month">10–50 Cases / Month (120–600 cans)</option>
                      <option value="50–200 Cases / Month">50–200 Cases / Month (Pallet quantities)</option>
                      <option value="200+ Full Container Load">200+ Cases / Full Container Load</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 block mb-1.5">
                      Your Requirements or Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Please specify delivery location, delivery timeline, or specific flavor interests for sample flight dispatch..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-rose-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-rose-600 via-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-display font-extrabold text-xs sm:text-sm uppercase tracking-[0.18em] shadow-[0_10px_30px_rgba(225,29,72,0.4)] transition-all flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">Dispatching Dossier...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Trade Dossier & Request Sample Case</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
