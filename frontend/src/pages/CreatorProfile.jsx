import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import PostCard from "../components/PostCard";

export default function CreatorProfile() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/users/${id}`)
      .then((response) => setData(response.data))
      .catch((err) =>
        setError(err.response?.data?.message || "Creator not found.")
      );
  }, [id]);

  if (error) return <div className="status-page">{error}</div>;
  if (!data) return <div className="status-page">Loading creator...</div>;

  return (
    <section className="section">
      <div className="profile-hero public-profile">
        <div className="profile-avatar">
          {data.user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <span className="eyebrow">CREATOR</span>
          <h1>{data.user.name}</h1>
          <p>{data.user.bio || "A creator on SoulShelf."}</p>
          <small>
            Joined {new Date(data.user.createdAt).toLocaleDateString()}
          </small>
        </div>
      </div>

      <div className="dashboard-heading">
        <h2>Published work</h2>
        <span>{data.posts.length} creations</span>
      </div>

      <div className="post-grid">
        {data.posts.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </section>
  );
}
