import { site } from "@/lib/site";
import { LogoMark } from "@/components/Icons";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`logo ${className ?? ""}`}>
      <LogoMark className="logo__mark" />
      <span className="logo__word">
        vidhyalaya<span>.</span>
      </span>
      <span className="sr-only">{site.productLine}</span>
    </span>
  );
}
