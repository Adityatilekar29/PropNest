import { Link, useNavigate } from "react-router-dom";
import { Building2 } from "lucide-react";
import { useState } from "react";
import AuthUser from "../helper/AuthUser";
import toast from "react-hot-toast";

export default function Register() {
  const navigate = useNavigate();
  const { http } = AuthUser();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    status: "active",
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
      const res = await http.post("/auth/register", formData);
      toast.success("Register Successfully");

      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        status: "active",
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Registration failed");
    }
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
              value={formData.name}
              onChange={handleChange}
              name="name"
              type="text"
              required
              placeholder="e.g. Aditya Tilekar"
              className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Email</label>
            <input
              value={formData.email}
              onChange={handleChange}
              name="email"
              type="email"
              required
              placeholder="aditya@gmail.com"
              className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
            />
          </div>
          {/* Fix 2: Phone input add kela */}
          <div>
            <label className="text-xs font-semibold text-slate-700">Mobile Number</label>
            <input
              value={formData.phone}
              onChange={handleChange}
              name="phone"
              type="tel"
              required
              placeholder="9822012345"
              className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Password</label>
            <input
              value={formData.password}
              onChange={handleChange}
              name="password"
              type="password"
              required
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