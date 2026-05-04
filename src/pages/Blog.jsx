import { usePosts } from "../hooks/useContent";
import PostCard from "../components/PostCard";

export default function Blog() {
  const { posts, loading } = usePosts();
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-dark-brown mb-8">
        Project Blog & Updates
      </h1>
      {loading ? (
        <p className="text-charcoal">Loading posts...</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
