import type { ReactNode } from "react";

type PublicLayoutProps = {
  children: ReactNode;
  showNavLinks?: boolean;
  showLoginButton?: boolean;
};

export function PublicLayout({ children }: PublicLayoutProps) {
  return <div className="min-h-screen bg-background text-foreground">{children}</div>;
}