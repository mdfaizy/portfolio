import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md";
}

const BrandLogo = ({ className, size = "sm" }: BrandLogoProps) => {
  const dimensions = size === "md" ? "h-10 w-10" : "h-8 w-8 sm:h-9 sm:w-9";

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary/30 bg-[#080B14] shadow-sm ring-2 ring-primary/10 transition-transform duration-200 group-hover:scale-105 group-hover:border-primary/60",
        dimensions,
        className,
      )}
    >
      <img
        src="/favicon.png"
        alt="Faizy.dev logo"
        width={40}
        height={40}
        className="h-full w-full object-cover"
      />
    </span>
  );
};

export default BrandLogo;
