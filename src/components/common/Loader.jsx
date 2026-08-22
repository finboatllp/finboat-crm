export default function Loader({
  size = "md",
  text = "",
  fullScreen = false,
}) {
  const sizes = {
    sm: "h-4 w-4 border-2",
    md: "h-6 w-6 border-2",
    lg: "h-8 w-8 border-[3px]",
  };

  const loader = (
    <div className="flex items-center justify-center gap-3">
      <span
        className={`
          inline-block
          animate-spin
          rounded-full
          border-gray-200
          border-t-[#16A34A]
          ${sizes[size]}
        `}
      />

      {text && (
        <span className="text-sm font-medium text-gray-500">
          {text}
        </span>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-white/80
        backdrop-blur-sm
      ">
        {loader}
      </div>
    );
  }

  return loader;
}