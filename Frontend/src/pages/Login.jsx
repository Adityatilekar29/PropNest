import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Building2 } from "lucide-react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("rohan.d@gmail.com");
  const [password, setPassword] = useState("123456");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectPath = searchParams.get("redirect") || "/account";

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({
      name: email.split("@")[0].replace(".", " "),
      email,
      phone: "9822045123"
    });
    navigate(redirectPath);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
        <div className="flex items-center gap-2 text-emerald-900 font-bold text-xl mb-2">
          <Building2 className="w-6 h-6 text-amber-600" /> Buyer Login
        </div>
        <p className="text-xs text-slate-500 mb-6">
          Sign in to book site visits, send enquiries, and manage saved homes.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-semibold py-3 rounded-xl text-sm"
          >
            Login to Continue
          </button>
        </form>

        <p className="text-xs text-center text-slate-500 mt-5">
          New to PropNest?{" "}
          <Link to={`/register?redirect=${redirectPath}`} className="text-emerald-800 font-semibold underline">
            Create Buyer Account
          </Link>
        </p>
      </div>
    </div>
  );
}