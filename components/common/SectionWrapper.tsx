import { cn } from "@/lib/utils";

type SectionWrapperProps = {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
};

export default function SectionWrapper({
  children,
  className,
  innerClassName,
}: SectionWrapperProps) {
  return (
    <section
      className={cn("relative z-20 w-full bg-bg py-section-y", className)}
    >
      <div className={cn("section-wrap", innerClassName)}>{children}</div>
    </section>
  );
}
