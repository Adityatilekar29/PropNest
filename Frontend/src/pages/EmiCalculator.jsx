import { useState } from "react";
import { Calculator } from "lucide-react";

export default function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState(5000000); // 50 Lakhs
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  // Standard EMI formula
  const monthlyRate = interestRate / 12 / 100;
  const months = tenureYears * 12;
  const emi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1)
  );
  const totalPayable = emi * months;
  const totalInterest = totalPayable - loanAmount;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5">
          <Calculator className="w-7 h-7 text-emerald-800" /> Home Loan EMI Calculator
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Adjust loan amount, interest rate, and tenure to plan your monthly budget.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sliders */}
        <div className="lg:col-span-7 bg-white p-7 rounded-2xl border border-stone-200 space-y-6">
          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span>Loan Amount</span>
              <span className="text-emerald-900">₹ {(loanAmount / 100000).toFixed(1)} Lakhs</span>
            </div>
            <input
              type="range"
              min="500000"
              max="30000000"
              step="100000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full accent-emerald-900"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span>Interest Rate (% p.a.)</span>
              <span className="text-emerald-900">{interestRate}%</span>
            </div>
            <input
              type="range"
              min="6.5"
              max="14"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-emerald-900"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span>Loan Tenure (Years)</span>
              <span className="text-emerald-900">{tenureYears} Years</span>
            </div>
            <input
              type="range"
              min="5"
              max="30"
              step="1"
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-emerald-900"
            />
          </div>
        </div>

        {/* Result Box */}
        <div className="lg:col-span-5 bg-emerald-950 text-white p-7 rounded-2xl flex flex-col justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
              Estimated Monthly EMI
            </p>
            <p className="text-4xl font-bold mt-2">₹ {emi.toLocaleString("en-IN")}/mo</p>
          </div>

          <div className="space-y-3 pt-6 mt-6 border-t border-emerald-900 text-sm">
            <div className="flex justify-between">
              <span className="text-stone-400">Principal Amount</span>
              <span className="font-semibold">₹ {loanAmount.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">Total Interest Payable</span>
              <span className="font-semibold text-amber-300">
                ₹ {totalInterest.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-emerald-900">
              <span className="text-stone-300">Total Amount Payable</span>
              <span className="font-bold">₹ {totalPayable.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}