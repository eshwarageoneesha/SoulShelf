import { Link } from "react-router-dom";
import { API_URL } from "../api";

export default function PostCard({ post }) {
  const imageUrl = post.image ? `${API_URL}${post.image}` : "";

  return (
    <article className="post-card">
      <Link to={`/posts/${post.id}`} className="post-visual">
        {imageUrl ? (
          <img src={imageUrl} alt={post.title} />
        ) : (
          <div className={`placeholder placeholder-${post.category.toLowerCase()}`}>
            <span>{post.category === "Nisadas" ? "✦" : "◌"}</span>
            <p>{post.category}</p>
          </div>
        )}
      </Link>

      <div className="post-card-body">
        <div className="post-meta-row">
          <span className="category-chip">{post.category}</span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>

        <Link to={`/posts/${post.id}`} className="post-title-link">
          <h3>{post.title}</h3>
        </Link>

        <p className="post-summary">
          {post.summary || post.content.slice(0, 110)}
        </p>

        {post.userId !== "system" ? (
          <Link className="author-link" to={`/creators/${post.userId}`}>
            by {post.author}
          </Link>
        ) : (
          <span className="author-link">by {post.author}</span>
        )}
      </div>
    </article>
  );
}
