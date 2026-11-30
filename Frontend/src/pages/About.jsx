import { Link } from "react-router-dom";
import {
  Award,
  Users,
  ShieldCheck,
  Building2,
  CheckCircle2,
  MapPin,
  Search,
  CalendarCheck,
  KeyRound,
  ArrowRight
} from "lucide-react";

export default function About() {
  const milestones = [
    { value: "12+ Years", label: "Real Estate Legacy" },
    { value: "1,450+", label: "Happy Families Settled" },
    { value: "250+", label: "Active Verified Properties" },
    { value: "4 Cities", label: "Pune, Nashik, Baramati & Mumbai" }
  ];

  const steps = [
    {
      step: "01",
      title: "Browse & Compare Freely",
      desc: "Filter properties by city, budget, BHK, and furnishing without creating an account or facing spam calls.",
      icon: Search,
      color: "bg-emerald-900 text-amber-400"
    },
    {
      step: "02",
      title: "Book a Guided Site Visit",
      desc: "Pick your preferred date and time slot online. Our in-house advisor meets you directly at the property.",
      icon: CalendarCheck,
      color: "bg-amber-500 text-emerald-950"
    },
    {
      step: "03",
      title: "Transparent Paperwork & Keys",
      desc: "Complete RERA-verified documentation and home loan assistance with zero hidden brokerage charges.",
      icon: KeyRound,
      color: "bg-emerald-900 text-amber-400"
    }
  ];

  const team = [
    {
      name: "Vikramaditya Deshpande",
      role: "Founder & Managing Director",
      exp: "15 yrs in Residential & Township Advisory",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=95"
    },
    {
      name: "Ananya Joshi",
      role: "Head of Legal & RERA Verification",
      exp: "11 yrs in Property Title & Compliance",
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=95"
    },
    {
      name: "Siddharth Kulkarni",
      role: "Regional Lead – Pune & Baramati",
      exp: "9 yrs in Luxury Homes & Commercial Spaces",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=95"
    }
  ];

  return (
    <div className="space-y-16 pb-10">
      {/* Dark Emerald Hero Banner */}
      <section className="bg-emerald-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
              About PropNest Signature Realty
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
              Building Trust Through{" "}
              <span className="text-amber-400">Direct & Transparent</span> Real Estate.
            </h1>
            <p className="text-stone-300 text-base leading-relaxed max-w-2xl">
              PropNest was founded with one simple promise: buying or renting a home in Maharashtra should never involve fake listings, inflated prices, or middleman pressure. Every property on our portal is directly verified and managed by our own team.
            </p>
          </div>

          <div className="lg:col-span-5">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
              alt="Modern Architecture"
              className="w-full h-72 object-cover rounded-3xl border-4 border-emerald-800 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Gold & Emerald Stats Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-24 relative z-10">
        <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 rounded-3xl p-6 sm:p-8 shadow-xl grid grid-cols-2 lg:grid-cols-4 gap-6 text-emerald-950">
          {milestones.map((item, idx) => (
            <div key={idx} className="text-center sm:text-left sm:border-r last:border-none border-emerald-950/15 sm:pr-4">
              <p className="text-2xl sm:text-3xl font-extrabold">{item.value}</p>
              <p className="text-xs sm:text-sm font-semibold text-emerald-900 mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story & Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-stone-200/90 p-8 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Our Story</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Why We Removed Third-Party Brokers From Our Platform
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Traditional property portals allow anyone to upload duplicate listings, leading to endless spam calls and outdated prices. At PropNest, we operate as a single-company portal—meaning our internal team inspects every flat, bungalow, commercial shop, and NA plot before publishing it.
            </p>
            <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                <span>100% RERA-registered and clear-title verified properties</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                <span>Direct site visits coordinated by salaried PropNest advisors</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                <span>Dedicated home loan & legal registration assistance</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-emerald-950 text-white p-6 rounded-2xl space-y-2">
              <ShieldCheck className="w-7 h-7 text-amber-400" />
              <h3 className="font-bold text-lg">Legal Clarity</h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                7/12 extract, NA orders, completion certificates, and society NOCs checked in advance.
              </p>
            </div>
            <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl space-y-2">
              <Users className="w-7 h-7 text-amber-700" />
              <h3 className="font-bold text-lg text-slate-900">Zero Spam Guarantee</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Your phone number is never sold or shared with external agents.
              </p>
            </div>
            <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl space-y-2">
              <MapPin className="w-7 h-7 text-amber-700" />
              <h3 className="font-bold text-lg text-slate-900">Local Expertise</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Deep neighbourhood insights across Pune, Nashik, Baramati, and Mumbai.
              </p>
            </div>
            <div className="bg-emerald-950 text-white p-6 rounded-2xl space-y-2">
              <Award className="w-7 h-7 text-amber-400" />
              <h3 className="font-bold text-lg">Fair Valuation</h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                Honest market-benchmarked pricing with zero hidden charges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How PropNest Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Simple Process</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-1">How PropNest Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.step} className="bg-white p-7 rounded-3xl border border-stone-200 shadow-sm relative">
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${s.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-extrabold text-stone-200">{s.step}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Leadership Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Our People</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-1">Meet Our Advisory Leadership</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member, idx) => (
            <div key={idx} className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm">
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-90 object-cover object-top"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                <p className="text-xs font-semibold text-emerald-800 mt-0.5">{member.role}</p>
                <p className="text-xs text-slate-500 mt-2">{member.exp}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-emerald-950 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Ready to Find Your Next Property?</h2>
            <p className="text-sm text-stone-300 mt-2">
              Explore our verified listings or book a free consultation with our Pune & Baramati team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/properties"
              className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-sm px-6 py-3.5 rounded-xl inline-flex items-center gap-2 transition"
            >
              Browse Properties <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}