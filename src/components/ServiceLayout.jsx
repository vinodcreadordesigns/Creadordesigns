import { Link } from "react-router-dom";
import { COMPANY } from "../data/content";

export default function ServiceLayout({ title, tagline, grad, features = [], process = [], children }) {
  return (
    <div>
      <section style={{ background: grad, color: "#fff", padding: "170px 24px 90px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ margin: 0, opacity: 0.7, fontSize: 14, letterSpacing: "0.08em" }}>
            <Link to="/services" style={{ color: "inherit" }}>Services</Link> / {title}
          </p>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 800,
              fontSize: "clamp(44px, 8vw, 96px)",
              lineHeight: 1.05,
              margin: "16px 0",
            }}
          >
            {title}
          </h1>
          <p style={{ maxWidth: 620, fontSize: 18, opacity: 0.85 }}>{tagline}</p>
        </div>
      </section>

      {features.length > 0 && (
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "70px 24px 30px" }}>
          <h2>What we offer</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {features.map((f) => (
              <div key={f.title} style={{ padding: 24, borderRadius: 22, background: "#f3f3ef" }}>
                <h3 style={{ marginTop: 0 }}>{f.title}</h3>
                <p style={{ marginBottom: 0 }}>{f.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {children}

      {process.length > 0 && (
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "50px 24px" }}>
          <h2>How we work</h2>
          <ol style={{ display: "grid", gap: 14, padding: 0, listStyle: "none" }}>
            {process.map((p, i) => (
              <li key={p} style={{ display: "flex", gap: 16, alignItems: "center" }}>
                <span
                  style={{
                    height: 40,
                    width: 40,
                    borderRadius: "50%",
                    background: "#a3e635",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </span>
                {p}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "30px 24px 100px" }}>
        <div style={{ background: "#0a0a0a", color: "#fff", borderRadius: 30, padding: "48px 32px", textAlign: "center" }}>
          <h2 style={{ marginTop: 0 }}>Ready to start your {title} project?</h2>
          <p style={{ opacity: 0.7 }}>{COMPANY?.email} · {COMPANY?.phone}</p>
          <Link
            to="/contact"
            style={{
              display: "inline-block",
              background: "#a3e635",
              color: "#0a0a0a",
              padding: "14px 28px",
              borderRadius: 999,
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Get a Quote ↗
          </Link>
        </div>
      </section>
    </div>
  );
}