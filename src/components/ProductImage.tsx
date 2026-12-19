"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  name: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
};

export function ProductImage({
  src,
  alt,
  name,
  className = "",
  imgClassName = "",
  eager = false,
}: Props) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // A missing file can fail before React hydrates, so onError never fires.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-sand to-[#E6D6C1] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
          className="h-8 w-8 text-green/40"
        >
          <path d="M3 17l5-6 3.5 4L15 11l6 6" />
          <rect x="3" y="4" width="18" height="16" rx="2" />
        </svg>
        <span className="font-serif text-lg leading-snug text-green/80">
          {name}
        </span>
        <span className="text-[0.65rem] uppercase tracking-wide text-ink/40">
          Photo unavailable
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-white ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
