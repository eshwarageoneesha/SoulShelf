const INSTAGRAM_URL = "https://www.instagram.com/heart_notes666?igsh=MWQ3YnI0aWt2cHdpcg==&igsi=MWQ3YnI0aWt2cHdpcg==";
const FACEBOOK_URL = "https://www.facebook.com/share/1BqkBAKZUM/";

export default function HealingDiary() {
  return (
    <section className="healing-page">
      <div className="healing-cover">
        <div className="healing-moon">☾</div>

        <div className="healing-copy">
          <span className="eyebrow">A FEATURED CREATIVE PAGE</span>
          <h1>Healing Diary</h1>
          <p className="healing-tagline">
            Words for the feelings we do not always know how to say.
          </p>

          <p>
            Healing Diary can be your special branded corner inside SoulShelf.
            Visitors first discover the idea here, then continue directly to
            your existing Instagram or Facebook pages.
          </p>

          <div className="social-buttons">
            <a
              className="instagram-button"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
            >
              <span>◎</span>
              Visit Instagram
            </a>

            <a
              className="facebook-button"
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
            >
              <span>f</span>
              Visit Facebook
            </a>
          </div>

          <small className="link-note">
            Replace these two links with your real Healing Diary URLs in
            <code> HealingDiary.jsx</code>.
          </small>
        </div>
      </div>

      <div className="healing-ideas">
        <div>
          <span>01</span>
          <h3>Daily Nisadas</h3>
          <p>Use SoulShelf for longer pieces and social pages for daily posts.</p>
        </div>
        <div>
          <span>02</span>
          <h3>Story Behind the Words</h3>
          <p>Add a short article explaining the meaning behind selected posts.</p>
        </div>
        <div>
          <span>03</span>
          <h3>Visual Diary</h3>
          <p>Mix paintings, quotes and emotional writing in one creator identity.</p>
        </div>
      </div>
    </section>
  );
}
