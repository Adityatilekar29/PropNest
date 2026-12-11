import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import AuthUser from "../helper/AuthUser";
import toast from "react-hot-toast";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { http } = AuthUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await http.post("/auth/login", { email, password });

      if (res.data?.user?.role !== "admin") {
        toast.error("Access denied! Only admin can login here.");
        setLoading(false);
        return;
      }

      // Save under both keys so AuthUser() and admin routes always find the token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("adminToken", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("adminUser", JSON.stringify(res.data.user));

      toast.success("Welcome Admin!");
      navigate("/admin/dashboard");
    } catch (err) {
      console.log(err);
      const msg = err.response?.data?.message || "Invalid admin credentials";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-emerald-950 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full p-8 rounded-3xl shadow-2xl">
        <div className="w-12 h-12 rounded-2xl bg-emerald-900 text-amber-400 flex items-center justify-center mb-4">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">PropNest Admin Portal</h1>
        <p className="text-xs text-slate-500 mt-1 mb-6">
          Authorized company staff only.
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-medium px-4 py-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700">Admin Email</label>
            <input
              type="email"
              required
              autoComplete="off"
              placeholder="Enter admin email"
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
              autoComplete="new-password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-900 hover:bg-emerald-800 disabled:opacity-60 text-white font-semibold py-3 rounded-xl text-sm"
          >
            {loading ? "Logging in..." : "Enter Admin Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}