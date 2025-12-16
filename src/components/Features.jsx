const items = [
  { title: "Subscription management", text: "Single source of truth for purchases, renewals and status." },
  { title: "Paywalls & experiments", text: "Ship paywalls faster and iterate without heavy releases." },
  { title: "Analytics", text: "Track performance and understand what drives conversion." },
  { title: "SDK integration", text: "Fast integration for iOS/Android with clear docs and support." },
]

export default function Features() {
  return (
    <section className="section">
      <h2 style={{ margin: 0, fontSize: 22 }}>What you get</h2>
      <p className="p">Core building blocks to launch and improve subscription monetization.</p>

      <div className="grid grid-4" style={{ marginTop: 16 }}>
        {items.map((it) => (
          <div className="card" key={it.title}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>{it.title}</div>
            <div style={{ color: "rgba(234, 240, 255, 0.76)", fontSize: 14 }}>{it.text}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
