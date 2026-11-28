import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/** Shown when a card has no resolvable image, or its image fails to load. */
export const FALLBACK_IMAGE = "/hero-bg-poster.jpg";

/**
 * <img> that never leaves a blank box: a missing `src` renders the fallback,
 * and a load error (also one that happened before hydration, which React's
 * onError misses) swaps the fallback in. With a working `src` the server HTML is
 * exactly that of a plain <img> with the same props.
 */
export function SafeImg({
  src,
  ...props
}: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string | null | undefined }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0 && src) setFailed(true);
  }, [src]);

  const effective = !src || failed ? FALLBACK_IMAGE : src;
  return (
    <img
      ref={ref}
      src={effective}
      {...props}
      onError={() => {
        if (!failed && src) setFailed(true);
      }}
    />
  );
}
