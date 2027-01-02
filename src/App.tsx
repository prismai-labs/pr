const browserDemoUrl = "https://clearcut-labs.github.io/Prism-Ai/browser-demo.html";

export default function App() {
  return (
    <main className="redirect-shell">
      <section className="redirect-card" aria-labelledby="redirect-title">
        <p className="eyebrow">CLEARCUT LABS / PRISM AI</p>
        <h1 id="redirect-title">Opening the Prism AI browser preview</h1>
        <p>
          The browser experience is maintained with the canonical Prism AI
          project. This address forwards to that preview so there is one
          product source to maintain.
        </p>
        <a className="primary-link" href={browserDemoUrl}>
          Open the browser demo
        </a>
        <p className="redirect-note">
          Your browser should continue automatically. Use the link above if it
          does not.
        </p>
      </section>
    </main>
  );
}
