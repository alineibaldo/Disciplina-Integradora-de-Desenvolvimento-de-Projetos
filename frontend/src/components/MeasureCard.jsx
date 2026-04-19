function MeasureCard({ label, value, wide = false }) {
  return (
    <div className={`measure-card ${wide ? "wide-card" : ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default MeasureCard;