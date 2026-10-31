export default function Gallery() {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "160px 24px 80px" }}>
      <h1
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: "italic",
          fontSize: "clamp(40px, 7vw, 80px)",
          margin: "0 0 16px",
        }}
      >
        Gallery
      </h1>
      <p style={{ opacity: 0.7 }}>Our work will be showcased here soon.</p>
    </div>
  );
}