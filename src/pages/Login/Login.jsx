import { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] = useState("");

  const [loading, setLoading] =
    useState(false);

  /* =====================================================
     INPUT CHANGE
  ===================================================== */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  /* =====================================================
     LOGIN
  ===================================================== */

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    const email = formData.email.trim();
    const password = formData.password;

    if (!email) {
      setError("Please enter your email.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);

    /*
      FRONTEND DEMO LOGIN

      Demo credentials:
      Email: admin@finboat.com
      Password: 123456
    */

    setTimeout(() => {
      if (
        email === "admin@finboat.com" &&
        password === "123456"
      ) {
        localStorage.setItem(
          "finboat_is_authenticated",
          "true"
        );

        localStorage.setItem(
          "finboat_user",
          JSON.stringify({
            id: 1,
            name: "Finboat Admin",
            email: email,
            role: "Owner",
          })
        );

        navigate("/dashboard", {
          replace: true,
        });
      } else {
        setError(
          "Invalid email or password."
        );
      }

      setLoading(false);
    }, 500);
  };

  return (
    <div
      className="
        flex
        min-h-screen
        items-center
        justify-center
        bg-[#F5F7FA]
        px-4
        py-8
      "
    >
      <div
        className="
          w-full
          max-w-md
          rounded-2xl
          border
          border-gray-200
          bg-white
          p-6
          shadow-sm
          sm:p-8
        "
      >

        {/* =================================================
            LOGO
        ================================================= */}

        <div className="mb-8 text-center">

          <div
            className="
              mx-auto
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-xl
              bg-[#0B1F3A]
            "
          >
            <span
              className="
                text-xl
                font-extrabold
                text-white
              "
            >
              F
            </span>
          </div>

          <h1
            className="
              mt-4
              text-2xl
              font-bold
              text-[#0B1F3A]
            "
          >
            Welcome Back
          </h1>

          <p
            className="
              mt-1
              text-sm
              text-gray-500
            "
          >
            Login to your Finboat CRM
          </p>

        </div>

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div
            className="
              mb-5
              rounded-xl
              border
              border-red-200
              bg-red-50
              px-4
              py-3
              text-sm
              font-medium
              text-red-600
            "
          >
            {error}
          </div>
        )}

        {/* =================================================
            FORM
        ================================================= */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* EMAIL */}

          <div>

            <label
              htmlFor="email"
              className="
                mb-2
                block
                text-sm
                font-semibold
                text-gray-700
              "
            >
              Email Address
            </label>

            <div className="relative">

              <Mail
                size={18}
                className="
                  pointer-events-none
                  absolute
                  left-3
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              />

              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@finboat.com"
                autoComplete="email"
                className="
                  h-11
                  w-full
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  pl-10
                  pr-4
                  text-sm
                  text-gray-700
                  outline-none
                  transition
                  placeholder:text-gray-400
                  focus:border-[#16A34A]
                  focus:ring-2
                  focus:ring-[#16A34A]/10
                "
              />

            </div>

          </div>

          {/* PASSWORD */}

          <div>

            <label
              htmlFor="password"
              className="
                mb-2
                block
                text-sm
                font-semibold
                text-gray-700
              "
            >
              Password
            </label>

            <div className="relative">

              <Lock
                size={18}
                className="
                  pointer-events-none
                  absolute
                  left-3
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              />

              <input
                id="password"
                name="password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                autoComplete="current-password"
                className="
                  h-11
                  w-full
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  pl-10
                  pr-11
                  text-sm
                  text-gray-700
                  outline-none
                  transition
                  placeholder:text-gray-400
                  focus:border-[#16A34A]
                  focus:ring-2
                  focus:ring-[#16A34A]/10
                "
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    (previous) => !previous
                  )
                }
                className="
                  absolute
                  right-3
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                  transition
                  hover:text-gray-600
                "
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>

            </div>

          </div>

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="
              flex
              h-11
              w-full
              items-center
              justify-center
              rounded-xl
              bg-[#16A34A]
              px-4
              text-sm
              font-bold
              text-white
              transition
              hover:bg-[#15803D]
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {loading
              ? "Signing in..."
              : "Sign In"}
          </button>

        </form>

        {/* =================================================
            DEMO LOGIN
        ================================================= */}

        <div
          className="
            mt-6
            rounded-xl
            bg-gray-50
            p-4
          "
        >
          <p
            className="
              text-xs
              font-semibold
              text-gray-500
            "
          >
            Demo Login
          </p>

          <p
            className="
              mt-2
              text-xs
              text-gray-500
            "
          >
            Email:{" "}
            <span className="font-semibold text-gray-700">
              admin@finboat.com
            </span>
          </p>

          <p
            className="
              mt-1
              text-xs
              text-gray-500
            "
          >
            Password:{" "}
            <span className="font-semibold text-gray-700">
              123456
            </span>
          </p>
        </div>

      </div>
    </div>
  );
}