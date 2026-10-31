import { Link } from "react-router-dom";

const ITEMS = [
  { label: "Logo & Branding", desc: "Logos, brand identity and guidelines", to: "/services/logo-branding", grad: "linear-gradient(135deg,#1f2937,#4d7c0f)" },
  { label: "Packaging Design", desc: "Packaging that stands out on the shelf", to: "/services/packaging-design", grad: "linear-gradient(135deg,#1c1917,#b45309)" },
  { label: "Website Development", desc: "Fast, modern, responsive websites", to: "/services/website-development", grad: "linear-gradient(135deg,#0f172a,#0369a1)" },
  { label: "Digital Marketing", desc: "Grow your reach, leads and sales", to: "/services/digital-marketing", grad: "linear-gradient(135deg,#18181b,#c2410c)" },
  { label: "Company Profile", desc: "Professional profiles that build trust", to: "/services/company-profile", grad: "linear-gradient(135deg,#111827,#6d28d9)" },
  { label: "Marketing Materials", desc: "Print and digital materials for your brand", to: "/services/marketing-materials", grad: "linear-gradient(135deg,#1c1917,#be123c)" },
];

export default function Services() {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "160px 24px 80px" }}>
      <h1
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: "italic",
          fontSize: "clamp(40px, 7vw, 80px)",
          margin: "0 0 32px",
        }}
      >
        Our Services
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
        {ITEMS.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            style={{
              background: s.grad,
              color: "#fff",
              padding: 32,
              borderRadius: 24,
              textDecoration: "none",
              minHeight: 180,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
            }}
          >
            <h3 style={{ margin: 0 }}>{s.label} ↗</h3>
            <p style={{ margin: "8px 0 0", opacity: 0.8 }}>{s.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}