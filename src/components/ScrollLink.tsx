interface ScrollLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Chamado ao clicar (ex.: fechar menu mobile) */
  onNavigate?: () => void;
}

export const ScrollLink = ({ href, children, className = "", onNavigate }: ScrollLinkProps) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate?.();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hover-scale ${className}`}
    >
      {children}
    </a>
  );
};
