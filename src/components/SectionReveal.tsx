import { useSectionReveal } from "@/hooks/useSectionReveal";

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
}

export const SectionReveal = ({ children, className = "" }: SectionRevealProps) => {
  const { ref, isVisible } = useSectionReveal();
  return (
    <div
      ref={ref}
      className={`section-reveal ${isVisible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
};
