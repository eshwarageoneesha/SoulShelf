import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import PostCard from "../components/PostCard";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("");

  async function load() {
    try {
      const response = await api.get("/me");
      setData(response.data);
    } catch {
      setMessage("Could not load your dashboard.");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function deletePost(id) {
    if (!window.confirm("Delete this creation?")) return;

    try {
      await api.delete(`/posts/${id}`);
      setMessage("Post deleted.");
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || "Delete failed.");
    }
  }

  if (!data) {
    return <div className="status-page">{message || "Loading your shelf..."}</div>;
  }

  return (
    <section className="dashboard section">
      <div className="profile-hero">
        <div className="profile-avatar">
          {data.user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <span className="eyebrow">MY SOULSHELF</span>
          <h1>{data.user.name}</h1>
          <p>{data.user.bio || "Your creative corner is ready for its first story."}</p>
          <small>{data.user.email}</small>
        </div>
        <Link className="primary-button" to="/create">＋ New creation</Link>
      </div>

      {message && <div className="soft-message">{message}</div>}

      <div className="dashboard-heading">
        <h2>Your creations</h2>
        <span>{data.posts.length} published</span>
      </div>

      {data.posts.length === 0 ? (
        <div className="empty-state">
          <span>✦</span>
          <h3>Your shelf is waiting</h3>
          <p>Publish your first creative work.</p>
          <Link className="secondary-button" to="/create">Create now</Link>
        </div>
      ) : (
        <div className="dashboard-posts">
          {data.posts.map((post) => (
            <div className="dashboard-post-item" key={post.id}>
              <PostCard post={post} />
              <button
                className="danger-button"
                onClick={() => deletePost(post.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
