

import { useState } from "react";

const Boolean = () => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <section className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-lg">
        <h1 className="mb-6 text-2xl font-bold text-slate-800">Boolean Toggle</h1>
        <p
          className={`mb-6 rounded-full px-4 py-2 text-sm font-semibold ${
            isActive
              ? "bg-emerald-100 text-emerald-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {isActive ? "Active" : "Inactive"}
        </p>
        <button
          className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          onClick={() => setIsActive(!isActive)}
        >
          Toggle
        </button>
      </section>
    </div>
  );
};

export default Boolean;