import PostCard from "../components/PostCard";
import { usePosts } from "../hooks/useContent";
import heroImg from "../assets/images/hero.svg";
import { Link } from "react-router-dom";

export default function Home() {
  const { posts } = usePosts();
  const latestPosts = posts.slice(0, 3);
  return (
    <div className="bg-cream min-h-[80vh]">
      <section className="relative flex flex-col md:flex-row items-center justify-between py-10 px-4 md:px-12 bg-gradient-to-br from-honey-gold/40 to-warm-amber/30 rounded-xl shadow-lg mb-8">
        <div className="flex-1 z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-brown mb-4">
            Bee Swarming and Abscondment Detection System
          </h1>
          <p className="text-lg text-charcoal mb-6 max-w-xl">
            A research-driven IoT and AI solution for monitoring, detecting, and
            preventing bee colony loss due to swarming and abscondment. Designed
            for sustainable beekeeping and agricultural research.
          </p>
          <div className="flex gap-4 mb-4">
            <Link
              to="/about"
              className="bg-forest-green text-cream px-4 py-2 rounded shadow hover:bg-olive-green transition"
            >
              About Project
            </Link>
            <Link
              to="/blog"
              className="bg-warm-amber text-dark-brown px-4 py-2 rounded shadow hover:bg-honey-gold transition"
            >
              Blog Updates
            </Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center z-10">
          <img
            src={heroImg}
            alt="Beekeeping hero"
            className="w-80 h-80 object-cover rounded-full border-8 border-honey-gold shadow-lg"
          />
        </div>
        {/* Honeycomb pattern background */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          {/* SVG honeycomb pattern */}
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 400 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="hex"
                patternUnits="userSpaceOnUse"
                width="40"
                height="34.64"
                patternTransform="scale(1)"
              >
                <polygon
                  points="20,0 40,10 40,30 20,40 0,30 0,10"
                  fill="#FFBF00"
                  fillOpacity="0.15"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex)" />
          </svg>
        </div>
      </section>
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-dark-brown mb-4">
          Latest Blog Updates
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
        <div className="mt-6 text-right">
          <Link
            to="/blog"
            className="text-warm-amber hover:text-honey-gold font-semibold"
          >
            View all posts &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
