import "./index.css"
import Hero from "./components/Hero"
import Features from "./components/Features"
import SocialProof from "./components/SocialProof"
import CTA from "./components/CTA"

export default function App() {
  return (
    <div className="page">
      <main className="container">
        <Hero />
        <Features />
        <SocialProof />
        <CTA />
      </main>
    </div>
  )
}
