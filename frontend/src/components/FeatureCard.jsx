function FeatureCard({ icon, title, description, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "white",
        borderRadius: "18px",
        padding: "30px 20px",
        textAlign: "center",
        cursor: "pointer",
        boxShadow: "0 8px 20px rgba(0,0,0,0.10)",
        transition: "0.3s",
        minHeight: "180px",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow =
          "0 15px 30px rgba(37,99,235,0.25)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0px)";
        e.currentTarget.style.boxShadow =
          "0 8px 20px rgba(0,0,0,0.10)";
      }}
    >
      <div
        style={{
          fontSize: "50px",
          marginBottom: "15px",
        }}
      >
        {icon}
      </div>

      <h2
        style={{
          margin: 0,
          color: "#1e293b",
        }}
      >
        {title}
      </h2>

      <p
        style={{
          color: "#64748b",
          marginTop: "12px",
          fontSize: "15px",
        }}
      >
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;