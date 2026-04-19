function Topbar({ onHomeClick }) {
  return (
    <header className="topbar">
      <div className="topbar-brand">Minhas Medidas</div>
      <button className="topbar-action" onClick={onHomeClick}>
        ⦿
      </button>
    </header>
  );
}

export default Topbar;