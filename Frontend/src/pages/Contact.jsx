import { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-8 rounded-3xl border border-stone-200">
        <div className="space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Get In Touch</p>
          <h1 className="text-3xl font-bold text-slate-900">Visit Our Office or Write to Us</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Have questions about home loans, legal documentation, or site visits? Our team responds within 2 working hours.
          </p>

          <div className="space-y-4 pt-3 text-sm text-slate-700">
            <p className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-emerald-800" />
              <span>3rd Floor, Deccan Chambers, FC Road, Pune</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-emerald-800" />
              <span>+91 98220 11223</span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-emerald-800" />
              <span>hello@propnest.in</span>
            </p>
          </div>
        </div>

        <div>
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center bg-emerald-50 rounded-2xl p-6">
              <CheckCircle2 className="w-10 h-10 text-emerald-800 mb-2" />
              <h3 className="font-bold text-slate-900">Message Received!</h3>
              <p className="text-xs text-slate-600 mt-1">We will get back to you shortly.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <input
                type="text"
                required
                placeholder="Your Full Name"
                className="w-full px-4 py-3 border border-stone-200 rounded-xl text-sm"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                className="w-full px-4 py-3 border border-stone-200 rounded-xl text-sm"
              />
              <textarea
                rows="4"
                required
                placeholder="How can we help you?"
                className="w-full px-4 py-3 border border-stone-200 rounded-xl text-sm"
              />
              <button
                type="submit"
                className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-semibold py-3 rounded-xl text-sm"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}