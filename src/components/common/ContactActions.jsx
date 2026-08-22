import {
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

export default function ContactActions({
  phone,
  email,
  whatsapp,
  compact = false,
}) {
  const phoneNumber = phone || "";

  const whatsappNumber =
    whatsapp || phone || "";

  const handleCall = () => {
    if (!phoneNumber) return;

    window.location.href =
      `tel:${phoneNumber}`;
  };

  const handleWhatsApp = () => {
    if (!whatsappNumber) return;

    const cleanNumber =
      whatsappNumber.replace(/\D/g, "");

    window.open(
      `https://wa.me/91${cleanNumber}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleEmail = () => {
    if (!email) return;

    window.location.href =
      `mailto:${email}`;
  };

  return (
    <div
      className={`
        grid
        ${
          compact
            ? "grid-cols-3"
            : "grid-cols-1 sm:grid-cols-3"
        }
        gap-2
      `}
    >

      {/* CALL */}

      <button
        type="button"
        onClick={handleCall}
        disabled={!phoneNumber}
        className="
          inline-flex
          h-10
          items-center
          justify-center
          gap-2
          rounded-xl
          border
          border-gray-200
          bg-white
          px-3
          text-xs
          font-semibold
          text-gray-600
          transition
          hover:border-[#16A34A]
          hover:text-[#16A34A]
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        <Phone size={15} />

        <span className={compact ? "hidden sm:inline" : ""}>
          Call
        </span>
      </button>

      {/* WHATSAPP */}

      <button
        type="button"
        onClick={handleWhatsApp}
        disabled={!whatsappNumber}
        className="
          inline-flex
          h-10
          items-center
          justify-center
          gap-2
          rounded-xl
          border
          border-gray-200
          bg-white
          px-3
          text-xs
          font-semibold
          text-gray-600
          transition
          hover:border-[#16A34A]
          hover:text-[#16A34A]
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        <MessageCircle size={15} />

        <span className={compact ? "hidden sm:inline" : ""}>
          WhatsApp
        </span>
      </button>

      {/* EMAIL */}

      <button
        type="button"
        onClick={handleEmail}
        disabled={!email}
        className="
          inline-flex
          h-10
          items-center
          justify-center
          gap-2
          rounded-xl
          border
          border-gray-200
          bg-white
          px-3
          text-xs
          font-semibold
          text-gray-600
          transition
          hover:border-[#16A34A]
          hover:text-[#16A34A]
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        <Mail size={15} />

        <span className={compact ? "hidden sm:inline" : ""}>
          Email
        </span>
      </button>

    </div>
  );
}