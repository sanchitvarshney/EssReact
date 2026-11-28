interface DotLoadingProps {
  /** Overall diameter in px (default 44). */
  size?: number;
  /** Optional caption shown under the loader. */
  label?: string;
}

/**
 * Brand loader: a circular spinner ring with the "M" logo mark centered inside.
 */
const DotLoading = ({ size = 44, label }: DotLoadingProps) => {
  const stroke = Math.max(2, Math.round(size / 14));

  return (
    <div
      role="status"
      aria-label={label ?? "Loading"}
      className="flex flex-col items-center justify-center gap-2 mt-2 bg-transparent"
    >
      <div className="relative" style={{ width: size, height: size }}>
        {/* Static track */}
        <div
          className="absolute inset-0 rounded-full border-[#2eacb3]/20"
          style={{ borderWidth: stroke }}
        />
        {/* Spinning arc */}
        <div
          className="absolute inset-0 rounded-full animate-spin border-transparent border-t-[#2eacb3] border-r-[#00d4e4]"
          style={{ borderWidth: stroke, animationDuration: "0.9s" }}
        />
        {/* Centered logo mark */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/msc-48x48.png"
            alt=""
            draggable={false}
            className="object-contain animate-pulse select-none"
            style={{ width: size * 0.5, height: size * 0.5 }}
          />
        </div>
      </div>
      {label && (
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {label}
        </span>
      )}
    </div>
  );
};

export default DotLoading;
