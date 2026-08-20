function StatsCard({ title, value, icon, color }) {
  return (
    <div
      style={{
        background: "white",
        borderLeft: `6px solid ${color}`,
        borderRadius: "15px",
        padding: "25px",
        boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
        transition: "0.3s",
      }}
    >
      <div
        style={{
          fontSize: "34px",
          marginBottom: "12px",
        }}
      >
        {icon}
      </div>

      <h1
        style={{
          margin: 0,
          color: color,
        }}
      >
        {value}
      </h1>

      <p
        style={{
          color: "#475569",
          marginTop: "8px",
          fontWeight: "bold",
        }}
      >
        {title}
      </p>
    </div>
  );
}

export default StatsCard;