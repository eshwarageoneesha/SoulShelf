import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api, { API_URL } from "../api";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/posts/${id}`)
      .then(({ data }) => setPost(data))
      .catch((err) => setError(err.response?.data?.message || "Post not found."));
  }, [id]);

  if (error) return <div className="status-page">{error}</div>;
  if (!post) return <div className="status-page">Loading...</div>;

  return (
    <article className="reader-page">
      <div className="reader-header">
        <span className="category-chip">{post.category}</span>
        <h1>{post.title}</h1>
        <p className="reader-summary">{post.summary}</p>

        <div className="reader-byline">
          {post.userId !== "system" ? (
            <Link to={`/creators/${post.userId}`}>{post.author}</Link>
          ) : (
            <span>{post.author}</span>
          )}
          <span>•</span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      {post.image && (
        <img
          className="reader-image"
          src={`${API_URL}${post.image}`}
          alt={post.title}
        />
      )}

      <div className="reader-content">
        {post.content.split("\n").map((line, index) => (
          <p key={index}>{line || "\u00A0"}</p>
        ))}
      </div>
    </article>
  );
}
