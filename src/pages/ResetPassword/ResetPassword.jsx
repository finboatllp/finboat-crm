import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Logo from "../../components/common/Logo";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

export default function ResetPassword() {
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // ============================================
  // HANDLE CHANGE
  // ============================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: "",
      }));
    }

    if (errors.general) {
      setErrors((previous) => ({
        ...previous,
        general: "",
      }));
    }
  };

  // ============================================
  // VALIDATION
  // ============================================

  const validateForm = () => {
    const newErrors = {};

    if (!formData.password.trim()) {
      newErrors.password = "New password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password =
        "Password must be at least 8 characters.";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword =
        "Please confirm your password.";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    return newErrors;
  };

  // ============================================
  // SUBMIT
  // ============================================

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    // Backend API baad mein connect hoga.
    console.log("New Password:", formData.password);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1000);
  };

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F3F7F5]">

      {/* =====================================================
          MOBILE BRAND HEADER
      ===================================================== */}

      <div className="relative block h-[150px] overflow-hidden bg-[#071A12] px-6 py-7 sm:h-[170px] sm:px-10 sm:py-8 lg:hidden">

        {/* Decorative circles */}

        <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full border border-[#16A34A]/20" />

        <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full border border-[#16A34A]/20" />

        <div className="absolute bottom-[-80px] left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-[#16A34A]/10 blur-3xl" />

        {/* Logo */}

        <div className="relative z-10">
          <Logo dark />
        </div>
      </div>

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] lg:grid lg:grid-cols-2">

        {/* ===================================================
            DESKTOP BRANDING
        =================================================== */}

        <section className="relative hidden overflow-hidden bg-[#071A12] lg:flex lg:min-h-screen lg:flex-col lg:justify-between lg:px-10 lg:py-10 xl:px-14 xl:py-12 2xl:px-20">

          {/* Decorations */}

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

              Secure Account
            </div>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white xl:text-5xl 2xl:text-6xl">

              Create a
              <span className="block text-[#16A34A]">
                new password.
              </span>

            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-gray-400 xl:text-base">
              Choose a strong password to keep your
              Finboat CRM account and business data
              secure.
            </p>

            {/* Security Features */}

            <div className="mt-8 space-y-3">

              <SecurityFeature
                title="Strong Password"
                description="Use at least 8 characters."
              />

              <SecurityFeature
                title="Protected Account"
                description="Your CRM access stays secure."
              />

              <SecurityFeature
                title="Role Based Security"
                description="Your assigned permissions remain protected."
              />

            </div>
          </div>

          {/* Footer */}

          <div className="relative z-10 text-xs text-gray-500">
            © 2026 Finboat Financial Intelligence
          </div>
        </section>

        {/* ===================================================
            RIGHT RESET SECTION
        =================================================== */}

        <section className="relative flex w-full items-start justify-center px-4 pb-8 pt-0 sm:px-6 md:px-10 lg:min-h-screen lg:items-center lg:px-10 lg:py-12 xl:px-16 2xl:px-24">

          <div className="relative z-20 -mt-7 w-full max-w-md sm:-mt-8 lg:mt-0">

            <div className="rounded-[22px] border border-gray-200 bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.07)] sm:p-7 md:p-8 lg:rounded-none lg:border-0 lg:p-0 lg:shadow-none">

              {success ? (
                <ResetSuccess />
              ) : (
                <>
                  {/* ========================================
                      ICON
                  ========================================= */}

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#16A34A] sm:h-12 sm:w-12">

                    <LockKeyhole
                      size={21}
                      strokeWidth={2}
                    />

                  </div>

                  {/* ========================================
                      HEADING
                  ========================================= */}

                  <div className="mt-5 sm:mt-6">

                    <h2 className="text-[26px] font-bold tracking-tight text-[#111111] sm:text-3xl">
                      Reset password
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      Create a new password for your
                      Finboat CRM account.
                    </p>

                  </div>

                  {/* ========================================
                      FORM
                  ========================================= */}

                  <form
                    onSubmit={handleSubmit}
                    className="mt-7 space-y-5 sm:mt-8"
                  >

                    {/* New Password */}

                    <Input
                      label="New Password"
                      name="password"
                      type="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter new password"
                      required
                      error={errors.password}
                      autoComplete="new-password"
                    />

                    {/* Confirm Password */}

                    <Input
                      label="Confirm Password"
                      name="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm new password"
                      required
                      error={errors.confirmPassword}
                      autoComplete="new-password"
                    />

                    {/* Password Requirements */}

                    <PasswordRequirements
                      password={formData.password}
                    />

                    {/* Submit */}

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
                            Update Password
                          </span>

                          <ArrowRight size={18} />
                        </>
                      )}
                    </Button>
                  </form>

                  {/* Security Box */}

                  <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#D7F4DF] bg-[#F0FDF4] p-3.5 sm:mt-7 sm:p-4">

                    <ShieldCheck
                      size={19}
                      className="mt-0.5 shrink-0 text-[#16A34A]"
                    />

                    <div>

                      <p className="text-xs font-semibold text-[#15803D] sm:text-sm">
                        Secure Password
                      </p>

                      <p className="mt-1 text-[11px] leading-5 text-gray-500 sm:text-xs">
                        Never share your CRM password
                        with anyone.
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
// SECURITY FEATURE
// ==========================================================

function SecurityFeature({
  title,
  description,
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">

      <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#16A34A]" />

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
// PASSWORD REQUIREMENTS
// ==========================================================

function PasswordRequirements({ password }) {
  const requirements = [
    {
      label: "At least 8 characters",
      valid: password.length >= 8,
    },
    {
      label: "Contains uppercase letter",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "Contains lowercase letter",
      valid: /[a-z]/.test(password),
    },
    {
      label: "Contains a number",
      valid: /[0-9]/.test(password),
    },
  ];

  return (
    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">

      <p className="mb-3 text-xs font-semibold text-gray-700">
        Password requirements
      </p>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

        {requirements.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-2"
          >

            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                item.valid
                  ? "bg-[#DCFCE7] text-[#16A34A]"
                  : "bg-gray-200 text-gray-400"
              }`}
            >
              {item.valid && (
                <CheckCircle2 size={11} />
              )}
            </span>

            <span
              className={`text-[11px] ${
                item.valid
                  ? "text-[#15803D]"
                  : "text-gray-500"
              }`}
            >
              {item.label}
            </span>

          </div>
        ))}
      </div>
    </div>
  );
}


// ==========================================================
// SUCCESS
// ==========================================================

function ResetSuccess() {
  return (
    <div className="text-center">

      {/* Icon */}

      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">

        <CheckCircle2 size={28} />
      </div>

      {/* Heading */}

      <h2 className="mt-6 text-2xl font-bold text-[#111111] sm:text-3xl">
        Password updated
      </h2>

      <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500">
        Your Finboat CRM password has been
        updated successfully. You can now
        sign in using your new password.
      </p>

      {/* Success Box */}

      <div className="mt-6 rounded-xl border border-[#D7F4DF] bg-[#F0FDF4] p-4 text-left">

        <div className="flex items-start gap-3">

          <CheckCircle2
            size={18}
            className="mt-0.5 shrink-0 text-[#16A34A]"
          />

          <div>

            <p className="text-xs font-semibold text-[#15803D]">
              Password changed successfully
            </p>

            <p className="mt-1 text-xs leading-5 text-gray-500">
              Your account is ready to use.
            </p>

          </div>

        </div>
      </div>

      {/* Login */}

      <Link
        to="/login"
        className="mt-7 flex h-12 items-center justify-center gap-2 rounded-lg bg-[#16A34A] text-sm font-semibold text-white transition hover:bg-[#15803D]"
      >
        Go to Login

        <ArrowRight size={18} />
      </Link>

    </div>
  );
}