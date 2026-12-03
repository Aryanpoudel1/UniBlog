import SiteHeader from "../components/SiteHeader.jsx";

export default function Notes() {
  return (
    <main className="home-page">
      <SiteHeader />
      <section className="home-content">
        <div className="notes-empty-state">
          <h1>No notes written yet</h1>
          <p>Your notes will appear here once you write one.</p>
        </div>
      </section>
    </main>
  );
}
