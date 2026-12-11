import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import AuthUser from "../helper/AuthUser";
import toast from "react-hot-toast";

export default function Contact() {
  const { http } = AuthUser();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Property Buying Enquiry",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await http.post("/contact/create", formData);
      toast.success(res.data.message || "Message sent!");
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "Property Buying Enquiry",
        message: "",
      });
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Get In Touch</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
          Talk to Our Property Advisors
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          Have questions about RERA documentation, home loans, or site visits? Reach out directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Office Info */}
        <div className="lg:col-span-5 bg-emerald-950 text-white p-8 rounded-3xl space-y-6">
          <h2 className="text-xl font-bold">PropNest Head Office</h2>
          <p className="text-xs text-stone-300 leading-relaxed">
            Visit our advisory desk for legal document verification, home loan assistance, and guided site tours across Maharashtra.
          </p>

          <div className="space-y-4 text-sm pt-2">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Office Address</p>
                <p className="text-xs text-stone-300 mt-0.5">
                  3rd Floor, Signature Business Hub, FC Road, Shivajinagar, Pune 411004
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Phone & WhatsApp</p>
                <p className="text-xs text-stone-300 mt-0.5">+91 98220 11223</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Email Support</p>
                <p className="text-xs text-stone-300 mt-0.5">support@propnest.in</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Working Hours</p>
                <p className="text-xs text-stone-300 mt-0.5">Mon – Sat: 10:00 AM to 7:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
          {submitted ? (
            <div className="text-center py-12 space-y-3">
              <CheckCircle2 className="w-14 h-14 text-emerald-700 mx-auto" />
              <h3 className="text-2xl font-bold text-slate-900">Thank You for Reaching Out!</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                We have received your message. Our senior property consultant will get back to you within 2 working hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 bg-emerald-900 text-white px-6 py-2.5 rounded-xl text-sm font-semibold"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 mb-2">Send Us a Message</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Your Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Aditya Tilekar"
                    className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Mobile Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="9822012345"
                    className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="aditya@gmail.com"
                    className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm bg-white"
                  >
                    <option>Property Buying Enquiry</option>
                    <option>Schedule Physical Site Visit</option>
                    <option>Home Loan & EMI Assistance</option>
                    <option>Legal & RERA Verification</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Your Message</label>
                <textarea
                  rows="4"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us your preferred city, budget, or configuration..."
                  className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-semibold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 transition"
              >
                <Send className="w-4 h-4 text-amber-400" />
                {loading ? "Sending..." : "Submit Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}