import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api";
import PostCard from "../components/PostCard";

const categories = ["All", "Books", "Articles", "Paintings", "Nisadas"];

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      setLoading(true);
      try {
        const { data } = await api.get("/posts", {
          params: { category, search }
        });
        setPosts(data);
      } catch {
        setPosts([]);
      } finally {
        setLoading(false);
      }
    }

    const timer = setTimeout(loadPosts, 250);
    return () => clearTimeout(timer);
  }, [category, search]);

  function chooseCategory(value) {
    setCategory(value);
    if (value === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: value });
    }
  }

  return (
    <section className="page section">
      <div className="section-heading center-heading">
        <span className="eyebrow">DISCOVER</span>
        <h1>Explore the shelf</h1>
        <p>Find a thought, image or story that stays with you.</p>
      </div>

      <div className="explore-toolbar">
        <div className="filter-pills">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "pill active" : "pill"}
              onClick={() => chooseCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <input
          className="search-input"
          type="search"
          placeholder="Search title, author, words..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="status-text">Loading creations...</p>
      ) : posts.length === 0 ? (
        <div className="empty-state">
          <span>☁</span>
          <h3>No creations found</h3>
          <p>Try a different category or search word.</p>
        </div>
      ) : (
        <div className="post-grid">
          {posts.map((post) => <PostCard key={post.id} post={post} />)}
        </div>
      )}
    </section>
  );
}
