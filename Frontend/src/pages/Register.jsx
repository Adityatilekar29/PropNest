import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Building2 } from "lucide-react";

export default function Register({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectPath = searchParams.get("redirect") || "/account";

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ name, email, phone });
    navigate(redirectPath);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
        <div className="flex items-center gap-2 text-emerald-900 font-bold text-xl mb-2">
          <Building2 className="w-6 h-6 text-amber-600" /> Create Buyer Account
        </div>
        <p className="text-xs text-slate-500 mb-6">
          Register once to save properties and schedule physical site visits.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Aditya Tilekar"
              className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="aditya@gmail.com"
              className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Mobile Number</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="9822012345"
              className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-semibold py-3 rounded-xl text-sm"
          >
            Register & Continue
          </button>
        </form>

        <p className="text-xs text-center text-slate-500 mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-emerald-800 font-semibold underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}