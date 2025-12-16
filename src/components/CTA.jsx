export default function CTA() {
  return (
    <section className="section">
      <div className="card" style={{ textAlign: "center" }}>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em" }}>
          Ready to improve subscription monetization?
        </div>
        <p className="p" style={{ marginLeft: "auto", marginRight: "auto" }}>
          Launch faster, iterate confidently, and keep subscriptions data consistent across your app.
        </p>

        <div className="btnRow" style={{ justifyContent: "center" }}>
          <button className="btn btnPrimary">Get started</button>
          <button className="btn btnGhost">Book a demo</button>
        </div>

        <div style={{ marginTop: 14, color: "rgba(234, 240, 255, 0.62)", fontSize: 12 }}>
          Test task: main page recreation (no header), 1 hour limit
        </div>
      </div>
    </section>
  )
}
