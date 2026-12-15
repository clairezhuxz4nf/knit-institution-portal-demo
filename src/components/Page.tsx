import type { ReactNode } from "react";

export function Page({ title, subtitle, actions, children }: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <header className="topbar">
        <div>
          <h1>{title}</h1>
          {subtitle && <p className="subtitle">{subtitle}</p>}
        </div>
        <div className="topbar-actions">
          {actions}
          <span className="sample-pill" title="People and stories are fictional; places are real.">
            <span className="sample-dot" aria-hidden="true" />Sample data
          </span>
        </div>
      </header>
      <div className="content">{children}</div>
    </>
  );
}
