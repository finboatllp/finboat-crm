import { Link } from "react-router-dom";
import logo from "../../assets/logoFinboat.png";

export default function Logo({
  dark = false,
  link = true,
  className = "",
}) {
  const logoContent = (
    <img
      src={logo}
      alt="Finboat Financial Intelligence"
      className={`
        h-10
        w-auto
        max-w-[180px]
        object-contain
        ${className}
      `}
    />
  );

  if (!link) {
    return logoContent;
  }

  return (
    <Link
      to="/login"
      aria-label="Finboat CRM"
      className="inline-flex shrink-0"
    >
      {logoContent}
    </Link>
  );
}