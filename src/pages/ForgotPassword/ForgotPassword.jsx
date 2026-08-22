import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";

import Logo from "../../components/common/Logo";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // ============================================
  // SUBMIT
  // ============================================

  const handleSubmit = (event) => {
    event.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Email address is required.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    // Backend API baad mein connect hoga.
    console.log("Reset email:", email);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F3F7F5]">

      {/* =====================================================
          MOBILE BRAND HEADER
      ===================================================== */}

      <div className="relative block h-[150px] overflow-hidden bg-[#071A12] px-6 py-7 sm:h-[170px] sm:px-10 sm:py-8 lg:hidden">

        <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full border border-[#16A34A]/20" />

        <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full border border-[#16A34A]/20" />

        <div className="absolute bottom-[-80px] left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-[#16A34A]/10 blur-3xl" />

        <div className="relative z-10">
          <Logo dark />
        </div>
      </div>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] lg:grid lg:grid-cols-2">

        {/* ===================================================
            LEFT BRANDING
        =================================================== */}

        <section className="relative hidden overflow-hidden bg-[#071A12] lg:flex lg:min-h-screen lg:flex-col lg:justify-between lg:px-10 lg:py-10 xl:px-14 2xl:px-20">

          {/* Decoration */}

          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#16A34A]/20" />

          <div className="pointer-events-none absolute right-[-80px] top-[-20px] h-52 w-52 rounded-full border border-[#16A34A]/15" />

          <div className="pointer-events-none absolute -bottom-36 -left-20 h-96 w-96 rounded-full bg-[#16A34A]/10 blur-3xl" />

          {/* Logo */}

          <div className="relative z-10">
            <Logo dark />
          </div>

          {/* Content */}

          <div className="relative z-10 max-w-xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#16A34A]/25 bg-[#16A34A]/10 px-4 py-2 text-xs font-semibold text-[#4ADE80]">

              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />

              Account Recovery
            </div>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white xl:text-5xl 2xl:text-6xl">

              Forgot your
              <span className="block text-[#16A34A]">
                password?
              </span>

            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-gray-400 xl:text-base">
              No worries. Enter your registered email
              address and we'll help you securely
              recover your Finboat CRM account.
            </p>

            {/* Recovery Features */}

            <div className="mt-8 space-y-3">

              <RecoveryFeature
                title="Secure Recovery"
                description="Your account remains protected."
              />

              <RecoveryFeature
                title="Quick Process"
                description="Recover your account in a few steps."
              />

              <RecoveryFeature
                title="Role Based Access"
                description="Your CRM permissions stay protected."
              />

            </div>
          </div>

          {/* Footer */}

          <div className="relative z-10 text-xs text-gray-500">
            © 2026 Finboat Financial Intelligence
          </div>
        </section>

        {/* ===================================================
            RIGHT SECTION
        =================================================== */}

        <section className="relative flex w-full items-start justify-center px-4 pb-8 pt-0 sm:px-6 md:px-10 lg:min-h-screen lg:items-center lg:px-10 lg:py-12 xl:px-16 2xl:px-24">

          <div className="relative z-20 -mt-7 w-full max-w-md sm:-mt-8 lg:mt-0">

            <div className="rounded-[22px] border border-gray-200 bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.07)] sm:p-7 md:p-8 lg:rounded-none lg:border-0 lg:p-0 lg:shadow-none">

              {/* =================================================
                  SUCCESS STATE
              ================================================= */}

              {submitted ? (
                <SuccessMessage email={email} />
              ) : (
                <>
                  {/* Icon */}

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#16A34A] sm:h-12 sm:w-12">

                    <Mail
                      size={21}
                      strokeWidth={2}
                    />

                  </div>

                  {/* Heading */}

                  <div className="mt-5 sm:mt-6">

                    <h2 className="text-[26px] font-bold tracking-tight text-[#111111] sm:text-3xl">
                      Forgot password?
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      Enter your email address and
                      we'll send you a password reset
                      link.
                    </p>

                  </div>

                  {/* Form */}

                  <form
                    onSubmit={handleSubmit}
                    className="mt-7 space-y-5 sm:mt-8"
                  >

                    <div className="relative">

                      <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          setError("");
                        }}
                        placeholder="Enter your email"
                        required
                        error={error}
                        autoComplete="email"
                      />

                      <Mail
                        size={18}
                        className="pointer-events-none absolute right-3.5 top-[42px] text-gray-400"
                      />

                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      fullWidth
                      loading={loading}
                      className="!h-12 !rounded-lg !bg-[#16A34A] !text-white hover:!bg-[#15803D]"
                    >
                      {!loading && (
                        <>
                          <span>
                            Send Reset Link
                          </span>

                          <ArrowRight size={18} />
                        </>
                      )}
                    </Button>

                  </form>

                  {/* Security */}

                  <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#D7F4DF] bg-[#F0FDF4] p-3.5 sm:mt-7 sm:p-4">

                    <ShieldCheck
                      size={19}
                      className="mt-0.5 shrink-0 text-[#16A34A]"
                    />

                    <div>

                      <p className="text-xs font-semibold text-[#15803D] sm:text-sm">
                        Secure Password Recovery
                      </p>

                      <p className="mt-1 text-[11px] leading-5 text-gray-500 sm:text-xs">
                        We'll never ask for your password
                        through email or phone.
                      </p>

                    </div>

                  </div>

                  {/* Back Login */}

                  <Link
                    to="/login"
                    className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-[#16A34A]"
                  >
                    <ArrowLeft size={17} />

                    Back to Login
                  </Link>
                </>
              )}

              {/* Mobile Footer */}

              <p className="mt-7 text-center text-[11px] text-gray-400 sm:mt-8 sm:text-xs lg:hidden">
                © 2026 Finboat Financial Intelligence
              </p>

            </div>
          </div>
        </section>
      </div>
    </main>
  );
}


// ==========================================================
// RECOVERY FEATURE
// ==========================================================

function RecoveryFeature({
  title,
  description,
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">

      <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#16A34A]" />

      <div>

        <p className="text-sm font-semibold text-white">
          {title}
        </p>

        <p className="mt-1 text-xs leading-5 text-gray-500">
          {description}
        </p>

      </div>
    </div>
  );
}


// ==========================================================
// SUCCESS MESSAGE
// ==========================================================

function SuccessMessage({ email }) {
  return (
    <div className="text-center">

      {/* Icon */}

      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">

        <CheckCircle2
          size={28}
        />

      </div>

      {/* Heading */}

      <h2 className="mt-6 text-2xl font-bold text-[#111111] sm:text-3xl">
        Check your email
      </h2>

      <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500">
        If an account exists for
        <span className="font-semibold text-gray-700">
          {" "}{email}
        </span>
        , we've sent instructions to reset
        your password.
      </p>

      {/* Notice */}

      <div className="mt-6 rounded-xl border border-[#D7F4DF] bg-[#F0FDF4] p-4 text-left">

        <p className="text-xs font-semibold text-[#15803D]">
          Didn't receive the email?
        </p>

        <p className="mt-1 text-xs leading-5 text-gray-500">
          Check your spam folder or try again
          with your registered email address.
        </p>

      </div>

      {/* Back */}

      <Link
        to="/login"
        className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-[#16A34A] hover:text-[#15803D]"
      >
        <ArrowLeft size={17} />

        Back to Login
      </Link>

    </div>
  );
}