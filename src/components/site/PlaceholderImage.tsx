import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type PlaceholderImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  placeholderClassName?: string;
};

const PlaceholderImage = ({
  alt,
  className,
  loading = "lazy",
  decoding = "async",
  placeholderClassName,
  onLoad,
  onError,
  ...props
}: PlaceholderImageProps) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    setFailed(false);
    if (image?.complete) {
      if (image.naturalWidth > 0) setLoaded(true);
      else if (image.currentSrc) setFailed(true);
    }
  }, [props.src]);

  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "image-placeholder pointer-events-none absolute inset-0 transition-opacity duration-500",
          loaded && "pointer-events-none opacity-0",
          placeholderClassName,
        )}
      />
      <img
        ref={imageRef}
        {...props}
        alt={alt}
        loading={loading}
        decoding={decoding}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        onError={(event) => {
          setFailed(true);
          onError?.(event);
        }}
        className={cn(
          "transition-opacity duration-500",
          loaded ? "opacity-100" : "opacity-0",
          failed && "hidden",
          className,
        )}
      />
      {failed && (
        <span
          role="img"
          aria-label={alt}
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-muted p-3 text-center text-xs font-semibold text-muted-foreground"
        >
          {alt}
        </span>
      )}
    </>
  );
};

export default PlaceholderImage;
