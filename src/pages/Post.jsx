import { useParams, Link } from "react-router-dom";
import { usePost } from "../hooks/useContent";

export default function Post() {
  const { id } = useParams();
  const { post, loading } = usePost(id);
  if (loading)
    return <div className="text-center py-20 text-charcoal">Loading...</div>;
  if (!post)
    return (
      <div className="text-center py-20 text-dark-brown">Post not found.</div>
    );
  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <img
        src={post.featuredImage}
        alt={post.title}
        className="w-full h-64 object-cover rounded-lg mb-6"
      />
      <h1 className="text-3xl font-bold text-dark-brown mb-2">{post.title}</h1>
      <p className="text-olive-green mb-4">{post.date}</p>
      <div className="text-charcoal mb-8 whitespace-pre-line">
        {post.content}
      </div>
      <Link
        to="/blog"
        className="text-warm-amber hover:text-honey-gold font-semibold"
      >
        &larr; Back to Blog
      </Link>
    </div>
  );
}
