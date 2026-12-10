import { Link, useNavigate } from "react-router-dom";
import { Building2 } from "lucide-react";
import AuthUser from "../helper/AuthUser";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Login() {
  const navigate = useNavigate();
  const { http } = AuthUser();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Fix 1: Response 'res' madhe store kela
      const res = await http.post("/auth/login", formData);
      toast.success("Login Successfully");

      setFormData({
        email: "",
        password: "",
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Login failed");
    }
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
            <input name="email" value={formData.email} onChange={handleChange} type="email" required placeholder="rohan.d@gmail.com" className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Password</label>
            <input name="password" value={formData.password} onChange={handleChange} type="password" required placeholder="••••••••" className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm" />
          </div>
          <button type="submit" className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-semibold py-3 rounded-xl text-sm">
            Login to Continue
          </button>
        </form>

        <p className="text-xs text-center text-slate-500 mt-5">
          New to PropNest?{" "}
          <Link to="/register" className="text-emerald-800 font-semibold underline">
            Create Buyer Account
          </Link>
        </p>
      </div>
    </div>
  );
}