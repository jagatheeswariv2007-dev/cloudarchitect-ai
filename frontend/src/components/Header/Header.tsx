import "./Header.css";

export function Header() {
  return (
    <header className="dashboard-header">
      <div className="dashboard-header__brand">
        <div className="dashboard-header__logo" aria-hidden="true">
          <span className="dashboard-header__logo-mark">CA</span>
        </div>
        <div>
          <h1 className="dashboard-header__title">CloudArchitect AI</h1>
          <p className="dashboard-header__subtitle">
            AI-Powered AWS Architecture Designer
          </p>
        </div>
      </div>
      <span className="dashboard-header__badge">GenAI + Cloud Computing</span>
    </header>
  );
}
