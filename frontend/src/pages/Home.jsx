import { Link } from "react-router-dom";

const categories = [
  { name: "Books", icon: "📚", text: "Share reading notes, mini reviews and book thoughts." },
  { name: "Articles", icon: "✎", text: "Publish ideas, reflections and short informative writing." },
  { name: "Paintings", icon: "🎨", text: "Create a visual gallery and tell the story behind your art." },
  { name: "Nisadas", icon: "❀", text: "A calm space for poems, nisadas and words from the heart." }
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">CREATE • KEEP • SHARE</span>
          <h1>
            A digital shelf for
            <em> your inner world.</em>
          </h1>
          <p>
            Publish books, articles, paintings and nisadas. Build your own
            creator page, discover other voices, and keep your creative work
            beautifully together.
          </p>

          <div className="hero-actions">
            <Link className="primary-button" to="/explore">Explore creations</Link>
            <Link className="secondary-button" to="/create">Share something</Link>
          </div>
        </div>

        <div className="hero-art">
          <div className="floating-card card-one">
            <small>Today’s thought</small>
            <p>“Some healing happens quietly.”</p>
          </div>
          <div className="floating-card card-two">
            <span>❀</span>
            <strong>Healing Diary</strong>
            <small>words for softer days</small>
          </div>
          <div className="sun-orb" />
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">YOUR CREATIVE CORNERS</span>
          <h2>One platform. Different kinds of expression.</h2>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to={`/explore?category=${category.name}`}
              className="category-card"
              key={category.name}
            >
              <span className="category-icon">{category.icon}</span>
              <h3>{category.name}</h3>
              <p>{category.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="healing-banner">
        <div>
          <span className="eyebrow">FEATURED CREATOR SPACE</span>
          <h2>Healing Diary</h2>
          <p>
            Connect this mini project with your existing creative identity.
            Visitors can discover the Healing Diary story here, then continue
            directly to your Instagram or Facebook page.
          </p>
          <Link className="primary-button" to="/healing-diary">
            Visit Healing Diary
          </Link>
        </div>
        <div className="quote-mark">“</div>
      </section>
    </>
  );
}
