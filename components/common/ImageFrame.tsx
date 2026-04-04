import { cn } from "@/lib/utils";

type AspectRatio = "landscape" | "portrait" | "square" | "video";

const aspectClasses: Record<AspectRatio, string> = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[2/3]",
  square: "aspect-square",
  video: "aspect-video",
};

export default function ImageFrame({
  src,
  alt,
  ratio,
  className,
}: {
  src: string;
  alt: string;
  ratio?: AspectRatio;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-border",
        ratio && aspectClasses[ratio],
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        className={cn(
          "w-full object-cover opacity-0 transition-opacity duration-500",
          ratio ? "absolute inset-0 h-full" : "h-auto",
        )}
        ref={(el) => {
          if (el?.complete) el.classList.add("opacity-100");
        }}
        onLoad={(e) => {
          e.currentTarget.classList.add("opacity-100");
        }}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
    </div>
  );
}
