import { Lock, LogIn, Mail } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "./animated";

const initialForm = {
  email: "",
  password: "",
};

const Login = () => {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData(initialForm);
  };

  return (
    <section className="bg-[#FFF3E6]/40 px-5 py-16 md:px-12 lg:px-20">
      <div className="mx-auto flex max-w-6xl items-center justify-center">
        <Reveal className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-6 shadow-lg sm:p-8">
          <div className="mb-8 text-center">
            <span className="mb-4 inline-block rounded-full bg-[#381932]/10 px-4 py-2 text-sm font-medium text-[#381932]">
              Welcome back
            </span>
            <h1 className="text-3xl font-bold text-[#381932]">Log in to SAVORA</h1>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              Access your account to manage reservations, orders, and favorites.
            </p>
          </div>

          {submitted && (
            <div
              className="mb-6 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
              role="status"
              aria-live="polite"
            >
              Login successful. Welcome back to SAVORA!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
              Email address
              <div className="relative">
                <Mail
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="jane@example.com"
                  className="h-12 w-full rounded-xl border border-gray-300 pl-11 pr-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#381932] focus:ring-2 focus:ring-[#381932]/20"
                />
              </div>
            </label>

            <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
              Password
              <div className="relative">
                <Lock
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter your password"
                  className="h-12 w-full rounded-xl border border-gray-300 pl-11 pr-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#381932] focus:ring-2 focus:ring-[#381932]/20"
                />
              </div>
            </label>

            <div className="flex items-center justify-end">
              <a
                href="#"
                className="text-sm font-medium text-[#381932] hover:underline"
              >
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#381932] px-6 py-3 text-base font-semibold text-white transition hover:opacity-90 active:opacity-90"
            >
              <LogIn aria-hidden="true" className="h-5 w-5" />
              Log in
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="font-semibold text-[#381932] hover:underline">
              Sign up
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Login;
