import { FormEvent, useState } from 'react';
import { CheckCircle2, Copy, Mail, MapPin, Phone, Send, X } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

interface ConciergeModalProps {
  onClose: () => void;
  defaultTopic?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
}

export function ConciergeModal({
  onClose,
  defaultTopic = 'Room Reservation Assistance',
}: ConciergeModalProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    enquiryType: defaultTopic,
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedDraft, setSubmittedDraft] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (form.phone.trim() && phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid telephone number or leave blank.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedDraft({ ...form });
    setCopied(false);
  };

  const buildMailtoHref = (draft: FormState) => {
    const subject = encodeURIComponent(
      `[Taj Mahal, Lucknow] ${draft.enquiryType} — ${draft.fullName}`
    );
    const body = encodeURIComponent(
      `Name: ${draft.fullName}\nEmail: ${draft.email}\nPhone: ${draft.phone || 'Not provided'}\nEnquiry Type: ${draft.enquiryType}\n\nMessage:\n${draft.message}`
    );
    return `mailto:${HOTEL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopySummary = async () => {
    if (!submittedDraft) return;
    const text = `To: ${HOTEL_INFO.email}\nSubject: ${submittedDraft.enquiryType} — ${submittedDraft.fullName}\n\nName: ${submittedDraft.fullName}\nEmail: ${submittedDraft.email}\nPhone: ${submittedDraft.phone || 'Not provided'}\n\n${submittedDraft.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#F5F1E9] text-[#302C27] p-4 sm:p-10 w-full max-w-4xl border border-[#DED7CA] shadow-2xl relative">
      <div className="flex items-start justify-between gap-4 pb-4 mb-4 sm:pb-6 sm:mb-6 border-b border-[#DED7CA]">
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#765B45] font-medium">
            Concierge &amp; Reservations Desk
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#302C27] mt-1">
            Connect with Taj Mahal, Lucknow
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close concierge enquiry"
          className="w-10 h-10 flex items-center justify-center text-[#765B45] hover:text-[#302C27] border border-[#DED7CA] hover:border-[#C0A16B] transition-colors cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8">
        <div className="lg:col-span-4 bg-[#E7DFD2]/80 text-[#302C27] border border-[#DED7CA] p-4 sm:p-6 space-y-3.5 sm:space-y-5 text-sm">
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-semibold">
              Address
            </p>
            <p className="mt-1.5 text-xs text-[#302C27] leading-relaxed flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#C0A16B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{HOTEL_INFO.address}</span>
            </p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-semibold">
              Telephone
            </p>
            <a
              href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`}
              className="mt-1.5 text-xs text-[#302C27] hover:text-[#765B45] tabular-nums flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#C0A16B] shrink-0" aria-hidden="true" />
              <span>{HOTEL_INFO.phone}</span>
            </a>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#765B45] font-semibold">
              Official Email
            </p>
            <a
              href={`mailto:${HOTEL_INFO.email}`}
              className="mt-1.5 text-xs text-[#302C27] hover:text-[#765B45] break-all flex items-center gap-2"
            >
              <Mail className="w-3.5 h-3.5 text-[#C0A16B] shrink-0" aria-hidden="true" />
              <span>{HOTEL_INFO.email}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="concierge-name"
                  className="block text-[10px] tracking-[0.18em] uppercase text-[#765B45] font-semibold mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="concierge-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#DED7CA] text-sm text-[#302C27] focus:border-[#C0A16B] focus:outline-none"
                  placeholder="Your full name"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#765B45]" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="concierge-email"
                  className="block text-[10px] tracking-[0.18em] uppercase text-[#765B45] font-semibold mb-1"
                >
                  Email Address *
                </label>
                <input
                  id="concierge-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#DED7CA] text-sm text-[#302C27] focus:border-[#C0A16B] focus:outline-none"
                  placeholder="name@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#765B45]" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="concierge-phone"
                  className="block text-[10px] tracking-[0.18em] uppercase text-[#765B45] font-semibold mb-1"
                >
                  Telephone (Optional)
                </label>
                <input
                  id="concierge-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#DED7CA] text-sm text-[#302C27] tabular-nums focus:border-[#C0A16B] focus:outline-none"
                  placeholder="+91 ..."
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#765B45]" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="concierge-topic"
                  className="block text-[10px] tracking-[0.18em] uppercase text-[#765B45] font-semibold mb-1"
                >
                  Enquiry Topic
                </label>
                <select
                  id="concierge-topic"
                  value={form.enquiryType}
                  onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                  className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#DED7CA] text-sm text-[#302C27] focus:border-[#C0A16B] focus:outline-none"
                >
                  <option>Room Reservation Assistance</option>
                  <option>Dining Table (Oudhyana / Sahib Café / Saqi)</option>
                  <option>Weddings, Celebrations &amp; Banquets</option>
                  <option>Corporate Meetings &amp; Conferences</option>
                  <option>J Wellness Circle Appointment</option>
                  <option>Airport Transfer &amp; Concierge</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="concierge-message"
                className="block text-[10px] tracking-[0.18em] uppercase text-[#765B45] font-semibold mb-1"
              >
                Enquiry Details *
              </label>
              <textarea
                id="concierge-message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full p-3 bg-[#FFFFFF] border border-[#DED7CA] text-sm text-[#302C27] focus:border-[#C0A16B] focus:outline-none"
                placeholder="Preferred dates, guest count, venue, or special requests..."
              />
              {errors.message && (
                <p className="mt-1 text-xs text-[#765B45]" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-[11px] text-[#777168]">
                Prepares a structured enquiry draft for {HOTEL_INFO.email}.
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.16em] uppercase font-semibold hover:bg-[#765B45] hover:text-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Prepare Enquiry</span>
              </button>
            </div>
          </form>

          {submittedDraft && (
            <div
              role="status"
              className="mt-5 p-4 bg-[#302C27] text-[#F5F1E9] border border-[#C0A16B]/40 space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-4 h-4 text-[#C0A16B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs text-[#E7DFD2]/90 leading-relaxed">
                  Enquiry details validated. Open your email application or copy the summary to
                  send directly to {HOTEL_INFO.email}.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={buildMailtoHref(submittedDraft)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C0A16B] text-[#302C27] rounded-[2px] text-[11px] tracking-[0.14em] uppercase font-semibold hover:bg-[#cfb37f] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Email App</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#E7DFD2]/35 rounded-[2px] text-[11px] tracking-[0.12em] uppercase text-[#F5F1E9] hover:border-[#C0A16B] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copied ? 'Copied' : 'Copy Message'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
