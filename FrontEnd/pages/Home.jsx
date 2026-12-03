import { useState } from "react";
import SiteHeader from "../components/SiteHeader.jsx";

export default function Home() {
  const [category, setCategory] = useState("All posts");
  const categories = ["All posts", "Recommended", "Following"];

  return (
    <main className="home-page">
      <SiteHeader />

      <section className="home-content">
        <div className="category-row" aria-label="Article categories">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={category === item ? "selected" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}