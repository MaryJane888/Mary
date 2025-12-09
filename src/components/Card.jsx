export default function Card({ imgLeft, imgRight, title, description }) {
  return (
    <div style={{
      border: "4px solid green",
      padding: "20px",
      borderRadius: "15px",
      background: "white"
    }}>
      <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
        <img src={imgLeft} width="120" style={{ borderRadius: "50%" }} />
        <img src={imgRight} width="120" style={{ borderRadius: "50%" }} />
      </div>

      <h3 style={{ textAlign: "center", color: "red" }}>{title}</h3>
      <p style={{ textAlign: "center" }}>{description}</p>
    </div>
  );
}
