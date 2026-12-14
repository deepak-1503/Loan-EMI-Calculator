
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

const EmiCalculator = () => {
  const { isDark, toggleTheme } = useTheme();

  // Input states
  const [amount, setAmount] = useState("-");
  const [rate, setRate] = useState("-");
  const [tenure, setTenure] = useState("-");
  const [tenureType, setTenureType] = useState("years");

  // Result and error states
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Currency formatter
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Calculate EMI only on button click
  const handleCalculate = (e) => {
    e.preventDefault();

    const principal = Number(amount);
    const annualRate = Number(rate);
    const duration = Number(tenure);

    const months =
      duration * (tenureType === "years" ? 12 : 1);

    // Input validation
    if (
      !amount.trim() ||
      !rate.trim() ||
      !tenure.trim() ||
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(duration) ||
      principal <= 0 ||
      principal > 1000000000 ||
      annualRate < 0 ||
      annualRate > 100 ||
      duration <= 0 ||
      !Number.isInteger(duration) ||
      months > 600
    ) {
      setError(
        "Please enter valid details. Loan amount must be positive, interest rate must be between 0 and 100%, and tenure must not exceed 600 months."
      );

      setResult(null);
      return;
    }

    setError("");

    // Monthly interest rate
    const monthlyRate = annualRate / 12 / 100;

    // EMI calculation
    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const power = Math.pow(1 + monthlyRate, months);

      emi =
        (principal * monthlyRate * power) /
        (power - 1);
    }

    // Total calculations
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    // Save calculated result
    setResult({
      emi,
      principal,
      totalInterest,
      totalPayment,
      months,
    });
  };

  // Tailwind theme classes
  const pageClass = isDark
    ? "bg-slate-950 text-white"
    : "bg-slate-50 text-slate-900";

  const cardClass = isDark
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200";

  const inputClass = isDark
    ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-indigo-400"
    : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-500";

  const mutedClass = isDark
    ? "text-slate-400"
    : "text-slate-500";

  const labelClass = isDark
    ? "text-slate-300"
    : "text-slate-600";

  const dividerClass = isDark
    ? "border-slate-700"
    : "border-slate-200";

  const clearPreviousResult = () => {
    setResult(null);
    setError("");
  };

  return (
    <div
      className={`min-h-screen px-4 py-10 transition-colors duration-300 sm:px-6 lg:py-16 ${pageClass}`}
    >
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <div className="mb-10 flex items-center justify-between">

          <div>
            <div className="mb-3 flex items-center gap-2">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white shadow-lg shadow-indigo-500/20">
                ₹
              </div>

              <span className="text-sm font-bold tracking-wider">
                FINANCE TOOLKIT
              </span>

            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Loan EMI Calculator
            </h1>

            <p className={`mt-2 text-sm ${mutedClass}`}>
              Plan your finances with confidence.
            </p>
          </div>

          {/* THEME TOGGLE */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition hover:scale-105 ${
              isDark
                ? "border-slate-700 bg-slate-800 text-yellow-400"
                : "border-slate-200 bg-white text-slate-700 shadow-sm"
            }`}
          >
            {isDark ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.463.402.807a6.5 6.5 0 0 0 8.268 8.268c.344-.215.829-.003.803.397Z" />
              </svg>
            )}
          </button>

        </div>

        {/* MAIN CALCULATOR CARD */}
        <div
          className={`overflow-hidden rounded-3xl border shadow-xl shadow-slate-900/5 ${cardClass}`}
        >

          <div className="grid lg:grid-cols-2">

            {/* INPUT SECTION */}
            <div className="p-6 sm:p-9">

              <div className="mb-8">
                <h2 className="text-lg font-bold">
                  Calculate your loan
                </h2>

                <p className={`mt-1 text-sm ${mutedClass}`}>
                  Enter your loan details below.
                </p>
              </div>

              <form
                onSubmit={handleCalculate}
                className="space-y-6"
              >

                {/* LOAN AMOUNT */}
                <div>
                  <label
                    className={`text-sm font-semibold ${labelClass}`}
                  >
                    Loan Amount
                  </label>

                  <div className="relative">

                    <span
                      className={`absolute left-4 top-1/2 -translate-y-1/2 font-semibold ${mutedClass}`}
                    >
                      ₹
                    </span>

                    <input
                      type="number"
                      min="1"
                      max="1000000000"
                      step="1"
                      value={amount}
                      onChange={(e) => {
                        setAmount(e.target.value);
                        clearPreviousResult();
                      }}
                      placeholder="Enter loan amount"
                      className={`mt-2 w-full rounded-xl border py-3.5 pl-10 pr-4 text-sm outline-none transition focus:ring-2 focus:ring-indigo-500/20 ${inputClass}`}
                    />

                  </div>
                </div>

                {/* INTEREST RATE */}
                <div>
                  <label
                    className={`text-sm font-semibold ${labelClass}`}
                  >
                    Interest Rate (Per Annum)
                  </label>

                  <div className="relative">

                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={rate}
                      onChange={(e) => {
                        setRate(e.target.value);
                        clearPreviousResult();
                      }}
                      placeholder="Enter interest rate"
                      className={`mt-2 w-full rounded-xl border py-3.5 pl-4 pr-12 text-sm outline-none transition focus:ring-2 focus:ring-indigo-500/20 ${inputClass}`}
                    />

                    <span
                      className={`absolute right-4 top-1/2 mt-1 -translate-y-1/2 font-semibold ${mutedClass}`}
                    >
                      %
                    </span>

                  </div>
                </div>

                {/* LOAN TENURE */}
                <div>
                  <label
                    className={`text-sm font-semibold ${labelClass}`}
                  >
                    Loan Tenure
                  </label>

                  <div className="flex gap-3">

                    <input
                      type="number"
                      min="1"
                      max={tenureType === "years" ? "50" : "600"}
                      step="1"
                      value={tenure}
                      onChange={(e) => {
                        setTenure(e.target.value);
                        clearPreviousResult();
                      }}
                      placeholder="Enter tenure"
                      className={`mt-2 min-w-0 flex-1 rounded-xl border px-4 py-3.5 text-sm outline-none transition focus:ring-2 focus:ring-indigo-500/20 ${inputClass}`}
                    />

                    <select
                      value={tenureType}
                      onChange={(e) => {
                        setTenureType(e.target.value);
                        clearPreviousResult();
                      }}
                      className={`mt-2 rounded-xl border px-3 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 ${inputClass}`}
                    >
                      <option value="years">Years</option>
                      <option value="months">Months</option>
                    </select>

                  </div>
                </div>

                {/* ERROR MESSAGE */}
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-500"
                  >
                    {error}
                  </div>
                )}

                {/* CALCULATE BUTTON */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-0.5 hover:bg-indigo-700 active:translate-y-0"
                >
                  Calculate EMI

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14m-7-7 7 7-7 7" />
                  </svg>
                </button>

                {/* <p className={`text-center text-xs ${mutedClass}`}>
                  Click calculate to view your EMI results.
                </p> */}

              </form>
            </div>

            {/* RESULT SECTION */}
            <div
              className={`p-6 sm:p-9 ${
                isDark ? "bg-slate-800/70" : "bg-slate-50"
              }`}
            >

              <div className="mb-8">
                <h2 className="text-lg font-bold">
                  Your EMI Summary
                </h2>

                <p className={`mt-1 text-sm ${mutedClass}`}>
                  Your loan repayment breakdown.
                </p>
              </div>

              {/* MONTHLY EMI */}
              <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white shadow-xl shadow-indigo-600/20">

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-indigo-100">
                    Monthly EMI
                  </span>

                  <span className="rounded-lg bg-white/15 px-3 py-1 text-xs font-semibold">
                    MONTHLY
                  </span>
                </div>

                <h3 className="mt-4 break-words text-3xl font-bold tracking-tight sm:text-4xl">
                  {result ? formatCurrency(result.emi) : "₹ —"}
                </h3>

                <p className="mt-3 text-xs text-indigo-100">
                  {result
                    ? `For ${result.months} monthly installments`
                    : "Calculate to see your monthly installment"}
                </p>

              </div>

              {/* RESULT BREAKDOWN */}
              <div className="mt-7 space-y-5">

                {/* PRINCIPAL */}
                <div
                  className={`flex items-center justify-between gap-3 border-b pb-4 ${dividerClass}`}
                >
                  <div>
                    <p className={`text-sm ${mutedClass}`}>
                      Principal Amount
                    </p>

                    <p className="mt-1 text-xs font-medium text-indigo-500">
                      Loan amount
                    </p>
                  </div>

                  <p className="font-bold">
                    {result
                      ? formatCurrency(result.principal)
                      : "—"}
                  </p>
                </div>

                {/* INTEREST */}
                <div
                  className={`flex items-center justify-between gap-3 border-b pb-4 ${dividerClass}`}
                >
                  <div>
                    <p className={`text-sm ${mutedClass}`}>
                      Total Interest
                    </p>

                    <p className="mt-1 text-xs font-medium text-amber-500">
                      Interest payable
                    </p>
                  </div>

                  <p className="font-bold">
                    {result
                      ? formatCurrency(result.totalInterest)
                      : "—"}
                  </p>
                </div>

                {/* TOTAL PAYMENT */}
                <div
                  className={`flex items-center justify-between gap-3 border-b pb-4 ${dividerClass}`}
                >
                  <div>
                    <p className={`text-sm ${mutedClass}`}>
                      Total Payment
                    </p>

                    <p className="mt-1 text-xs font-medium text-emerald-500">
                      Principal + Interest
                    </p>
                  </div>

                  <p className="font-bold">
                    {result
                      ? formatCurrency(result.totalPayment)
                      : "—"}
                  </p>
                </div>

                {/* DURATION */}
                <div className="flex items-center justify-between">
                  <p className={`text-sm ${mutedClass}`}>
                    Loan Duration
                  </p>

                  <p className="font-bold">
                    {result ? `${result.months} Months` : "—"}
                  </p>
                </div>

              </div>

              {/* EMPTY STATE */}
              {!result && (
                <div
                  className={`mt-8 rounded-xl border border-dashed p-4 text-center text-sm ${dividerClass} ${mutedClass}`}
                >
                  Enter your details and click Calculate EMI
                  to see your results.
                </div>
              )}

            </div>
          </div>
        </div>

        {/* FOOTER */}
        <p className={`mt-7 text-center text-xs ${mutedClass}`}>
          EMI Calculator · Simple Financial Planning
        </p>

      </div>
    </div>
  );
};

export default EmiCalculator;
