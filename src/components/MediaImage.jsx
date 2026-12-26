import { useState } from "react";
import { UtensilsCrossed } from "lucide-react";

// Rasm yuklanmasa, chiroyli placeholder ko'rsatiladi (buzilgan rasm o'rniga)
export default function MediaImage({
  src,
  alt,
  label,
  imgClassName = "",
  Icon = UtensilsCrossed,
  loading = "lazy",
  iconClassName = "w-8 h-8 text-[#C85A32] mb-1.5",
}) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-4 text-center bg-gradient-to-br from-[#C85A32]/20 to-[#2C1E16]/15">
        <Icon className={iconClassName} aria-hidden="true" />
        {label ? (
          <span className="text-[11px] uppercase tracking-wider opacity-70 line-clamp-2">
            {label}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={`absolute inset-0 w-full h-full object-cover ${imgClassName}`}
    />
  );
}
