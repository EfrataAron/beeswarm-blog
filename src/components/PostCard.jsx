import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <div className="bg-light-beige rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
      <img src={post.featuredImage} alt={post.title} className="h-48 w-full object-cover" />
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-dark-brown mb-2">{post.title}</h3>
        <p className="text-sm text-olive-green mb-2">{post.date}</p>
        <p className="text-charcoal flex-1">{post.excerpt}</p>
        <Link to={`/blog/${post.id}`} className="mt-4 inline-block text-warm-amber font-semibold hover:text-honey-gold">Read More</Link>
      </div>
    </div>
  );
}
