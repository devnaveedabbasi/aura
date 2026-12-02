import { useRef, useState } from 'react';
import { Store, Truck, UtensilsCrossed, Send, CheckCircle2 } from 'lucide-react';

const PARTNERS = [
  { icon: Store, title: 'Retailers', text: 'Corner shops, convenience and independents.' },
  { icon: Truck, title: 'Distributors', text: 'Wholesale and regional distribution across the UK.' },
  { icon: UtensilsCrossed, title: 'Hospitality', text: 'Gyms, cafés, venues and events.' },
];

const TOPICS = [
  'Stocking AURA in my store',
  'Wholesale or distribution',
  'Hospitality or events',
  'General question',
];

const field =
  'w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-[15px] text-white placeholder:text-white/40 transition-colors hover:border-white/25 focus:border-aura-silver focus:outline-none focus-visible:outline-none';
const label = 'mb-1.5 block text-sm font-medium text-white/80';

type Status = { kind: 'idle' } | { kind: 'sent' };

export function StockistSection() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const formRef = useRef<HTMLFormElement>(null);

  // Front-end only: validates and shows a confirmation. Nothing is sent or stored.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      (form.querySelector(':invalid') as HTMLElement | null)?.focus();
      return;
    }
    setStatus({ kind: 'sent' });
  };

  return (
    <section
      id="stock"
      aria-labelledby="stock-title"
      className="relative overflow-hidden bg-aura-bg px-6 py-24 sm:px-12 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-aura-crimson/40 blur-[150px]"
      />

      <div className="relative mx-auto grid max-w-[1300px] gap-16 lg:grid-cols-12 lg:gap-12">
        {/* Pitch */}
        <div className="flex flex-col gap-8 lg:col-span-5">
          <h2 id="stock-title" data-aos="fade-up" className="display text-[clamp(2.75rem,7vw,5.5rem)] text-white">
            Stock AURA.
          </h2>
          <p data-aos="fade-up" data-aos-delay="100" className="max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
            We are expanding across the UK. Whether you run a shop, a distribution business or a busy venue,
            tell us about it and we will get back to you about availability.
          </p>

          <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {PARTNERS.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                data-aos="fade-up"
                data-aos-delay={150 + i * 80}
                className="flex items-start gap-4 py-5"
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-aura-silver">
                  <Icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="font-semibold text-white">{title}</p>
                  <p className="mt-0.5 text-sm text-white/65">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Enquiry form */}
        <div id="contact" className="scroll-mt-28 lg:col-span-7">
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="rounded-[1.75rem] border border-white/10 bg-[#120909]/80 p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] sm:p-10"
          >
            {status.kind === 'sent' ? (
              <div role="status" className="flex flex-col items-start gap-4 py-10">
                <CheckCircle2 aria-hidden="true" className="h-10 w-10 text-emerald-400" />
                <h3 className="display text-3xl text-white">Enquiry sent</h3>
                <p className="max-w-md text-white/75">Thanks for getting in touch with AURA.</p>
                <button
                  type="button"
                  onClick={() => {
                    formRef.current?.reset();
                    setStatus({ kind: 'idle' });
                  }}
                  className="mt-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50"
                >
                  Write another enquiry
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <h3 className="text-xl font-semibold text-white">Send an enquiry</h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enq-name" className={label}>Your name</label>
                    <input id="enq-name" name="name" type="text" required autoComplete="name" placeholder="e.g. Sana Malik…" className={field} />
                  </div>
                  <div>
                    <label htmlFor="enq-email" className={label}>Email</label>
                    <input
                      id="enq-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      spellCheck={false}
                      placeholder="you@business.co.uk…"
                      className={field}
                    />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enq-business" className={label}>
                      Business <span className="text-white/45">(optional)</span>
                    </label>
                    <input id="enq-business" name="business" type="text" autoComplete="organization" placeholder="e.g. Corner Store, Leeds…" className={field} />
                  </div>
                  <div>
                    <label htmlFor="enq-topic" className={label}>Topic</label>
                    <select id="enq-topic" name="topic" defaultValue={TOPICS[0]} className={`${field} bg-[#1a0c0c]`}>
                      {TOPICS.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="enq-message" className={label}>Message</label>
                  <textarea
                    id="enq-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us where you are and roughly how many cans you need…"
                    className={`${field} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-aura-ember px-7 py-4 text-sm font-bold text-white shadow-[0_14px_34px_-12px_rgba(226,29,43,0.9)] transition-colors hover:bg-[#f2343f] active:translate-y-px sm:self-start"
                >
                  <Send aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  Send Enquiry
                </button>              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
