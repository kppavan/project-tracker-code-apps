import { Button } from "@fluentui/react-components";

export function AppNavbar() {
  const today = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="app-navbar">
      <div className="app-navbar__brand">
        <span className="app-navbar__title">Dataverse Connected Code Apps</span>
        <span className="app-navbar__subtitle">Built By Pavan💖</span>
      </div>
      <div className="app-navbar__actions">
        <span className="app-navbar__date">{today}</span>
        <Button appearance="subtle">Overview</Button>
      </div>
    </header>
  );
}
