import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function CreatePost() {
  const [form, setForm] = useState({
    title: "",
    category: "Nisadas",
    summary: "",
    content: ""
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleImage(e) {
    const file = e.target.files?.[0];
    setImage(file || null);

    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview("");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      if (image) data.append("image", image);

      const response = await api.post("/posts", data);
      navigate(`/posts/${response.data.id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not publish post.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="create-page section">
      <div className="create-intro">
        <span className="eyebrow">NEW CREATION</span>
        <h1>What lives in your mind today?</h1>
        <p>
          A poem, a painting, a book thought or an article — give it a small
          home here.
        </p>
      </div>

      <form className="create-form" onSubmit={handleSubmit}>
        {error && <div className="form-error">{error}</div>}

        <div className="form-two">
          <label>
            Title
            <input
              required
              placeholder="Give your creation a name"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </label>

          <label>
            Category
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option>Books</option>
              <option>Articles</option>
              <option>Paintings</option>
              <option>Nisadas</option>
            </select>
          </label>
        </div>

        <label>
          Short description
          <input
            placeholder="One line that invites someone to read..."
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
          />
        </label>

        <label>
          Content
          <textarea
            required
            rows="11"
            placeholder="Write your article, poem, book note or artwork story..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />
        </label>

        <label className="upload-box">
          <input type="file" accept="image/*" onChange={handleImage} />
          {preview ? (
            <img src={preview} alt="Preview" />
          ) : (
            <div>
              <span>＋</span>
              <strong>Add a cover image</strong>
              <small>Optional • JPG, PNG, WEBP or GIF • max 5MB</small>
            </div>
          )}
        </label>

        <button className="primary-button full-button" disabled={loading}>
          {loading ? "Publishing..." : "Publish to SoulShelf"}
        </button>
      </form>
    </section>
  );
}
