import { useState } from "react";

export default function PostForm({ post, onSubmit, onCancel }) {
  const [title, setTitle] = useState(post?.title || "");
  const [date, setDate] = useState(
    post?.date || new Date().toISOString().slice(0, 10),
  );
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [content, setContent] = useState(post?.content || "");
  const [featuredImage, setFeaturedImage] = useState(post?.featuredImage || "");
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!title.trim()) errs.title = "Title is required";
    if (!date) errs.date = "Date is required";
    if (!excerpt.trim()) errs.excerpt = "Excerpt is required";
    if (!content.trim()) errs.content = "Content is required";
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    onSubmit({
      title: title.trim(),
      date,
      excerpt: excerpt.trim(),
      content: content.trim(),
      featuredImage: featuredImage.trim(),
    });
  }

  const inputClass =
    "w-full border border-dark-brown/20 rounded px-3 py-2 text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-honey-gold";
  const labelClass = "block text-sm font-semibold text-dark-brown mb-1";
  const errorClass = "text-red-600 text-xs mt-1";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-light-beige rounded-lg shadow-md p-6 space-y-4"
    >
      <h2 className="text-xl font-bold text-dark-brown mb-2">
        {post ? "Edit Post" : "Create New Post"}
      </h2>

      <div>
        <label className={labelClass}>Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={inputClass}
          placeholder="Post title"
        />
        {errors.title && <p className={errorClass}>{errors.title}</p>}
      </div>

      <div>
        <label className={labelClass}>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={inputClass}
        />
        {errors.date && <p className={errorClass}>{errors.date}</p>}
      </div>

      <div>
        <label className={labelClass}>Featured Image URL (optional)</label>
        <input
          type="text"
          value={featuredImage}
          onChange={(e) => setFeaturedImage(e.target.value)}
          className={inputClass}
          placeholder="https://... or leave blank"
        />
        <p className="text-xs text-olive-green mt-1">
          Paste any public image link
        </p>
      </div>

      <div>
        <label className={labelClass}>Excerpt</label>
        <input
          type="text"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          className={inputClass}
          placeholder="Short summary of the post"
        />
        {errors.excerpt && <p className={errorClass}>{errors.excerpt}</p>}
      </div>

      <div>
        <label className={labelClass}>Content</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className={`${inputClass} min-h-[200px] resize-y`}
          placeholder="Full post content. Use line breaks for paragraphs."
        />
        {errors.content && <p className={errorClass}>{errors.content}</p>}
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="bg-forest-green text-cream px-5 py-2 rounded shadow hover:bg-olive-green transition font-semibold"
        >
          {post ? "Update Post" : "Publish Post"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-dark-brown/10 text-dark-brown px-5 py-2 rounded hover:bg-dark-brown/20 transition font-semibold"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
