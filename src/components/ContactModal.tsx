import React, { useState } from 'react';
import { X, Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Wholesale / Distribution Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-[#051329] border border-white/20 rounded-3xl max-w-4xl w-full p-6 sm:p-10 text-white relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="text-xs font-bold uppercase tracking-[2px] text-[#F32535] block mb-2">
          Get in Touch
        </span>
        <h2 className="font-black text-3xl sm:text-5xl uppercase tracking-tight text-white mb-6">
          Contact Evoca Drinks
        </h2>

        {submitted ? (
          <div className="py-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black uppercase text-white mb-2">
              Message Received!
            </h3>
            <p className="text-sm text-neutral-300 max-w-md mx-auto mb-6">
              Thank you for contacting Evoca Drinks. Our team will review your inquiry and get back to you within 24 hours.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="btn btn-primary bg-[#F32535] text-white px-8 py-3 uppercase font-bold text-xs"
            >
              Close
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left Contact Info */}
            <div className="md:col-span-5 flex flex-col gap-6 p-6 rounded-2xl bg-white/5 border border-white/5">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#F32535] mb-1">
                  UK Headquarters
                </h4>
                <p className="text-sm text-neutral-200">
                  Evoca Drinks Ltd<br />
                  London, United Kingdom
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#3191f7] mb-1">
                  Trade & Inquiries
                </h4>
                <p className="text-sm text-neutral-200">
                  contact@evocadrinks.com<br />
                  sales@evocadrinks.com
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
                  Distribution Hours
                </h4>
                <p className="text-xs text-neutral-300">
                  Monday – Friday: 9:00 AM – 6:00 PM GMT
                </p>
              </div>
            </div>

            {/* Right Form */}
            <form onSubmit={handleSubmit} className="md:col-span-7 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#F32535]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#F32535]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-1">
                  Inquiry Topic
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#0b1b36] border border-white/10 text-white text-sm focus:outline-none focus:border-[#F32535]"
                >
                  <option value="Wholesale / Distribution Inquiry">Wholesale / Distribution Inquiry</option>
                  <option value="Retail Stockist Request">Retail Stockist Request</option>
                  <option value="Restaurant / QSR Partner">Restaurant / QSR Partner</option>
                  <option value="Online Order Support">Online Order Support</option>
                  <option value="General Question">General Question</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-1">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can we help your business..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#F32535] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#F32535] hover:bg-[#d11e2b] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-red-900/50 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
