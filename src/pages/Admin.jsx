import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PostForm from "../components/PostForm";
import {
  defaultAbout,
  generatePostId,
  getAbout,
  getPosts,
  getTeam,
  saveAbout,
  savePosts,
  saveTeam,
} from "../lib/localContent";

/* ─── Tab definitions ─── */
const TABS = [
  { key: "posts", label: "Blog Posts" },
  { key: "about", label: "About Page" },
  { key: "team", label: "Team Members" },
];

/* ═══════════════════════════════════════════════════
   MAIN ADMIN COMPONENT
   ═══════════════════════════════════════════════════ */
export default function Admin() {
  const [tab, setTab] = useState("posts");
  const [message, setMessage] = useState("");

  function flash(msg) {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold text-dark-brown">Admin Panel</h1>
        <Link
          to="/blog"
          className="text-forest-green hover:text-olive-green font-semibold text-sm"
        >
          &larr; Back to site
        </Link>
      </div>

      <div className="bg-forest-green/10 border border-forest-green rounded-lg px-4 py-3 mb-4 text-forest-green text-sm">
        This admin area is now frontend-only. Changes are saved in your
        browser&apos;s local storage.
      </div>

      {message && (
        <div className="bg-forest-green/10 border border-forest-green rounded-lg px-4 py-2 mb-4 text-forest-green font-semibold text-sm">
          {message}
        </div>
      )}

      {/* Tab bar */}
      <div className="flex gap-1 border-b-2 border-dark-brown/10 mb-6">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 font-semibold text-sm rounded-t transition ${
              tab === t.key
                ? "bg-forest-green text-cream"
                : "bg-light-beige text-dark-brown hover:bg-honey-gold/30"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "posts" && <PostsTab flash={flash} />}
      {tab === "about" && <AboutTab flash={flash} />}
      {tab === "team" && <TeamTab flash={flash} />}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   POSTS TAB
   ═══════════════════════════════════════════════════ */
function PostsTab({ flash }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setPosts(getPosts());
    setLoading(false);
  }, []);

  function persistPosts(nextPosts) {
    const sortedPosts = [...nextPosts].sort(
      (left, right) => new Date(right.date) - new Date(left.date),
    );
    setPosts(sortedPosts);
    savePosts(sortedPosts);
  }

  function handleCreate(formData) {
    const newPost = {
      id: generatePostId(formData.title),
      title: formData.title,
      date: formData.date,
      featuredImage: formData.featuredImage || null,
      excerpt: formData.excerpt,
      content: formData.content,
    };
    persistPosts([newPost, ...posts]);
    setShowForm(false);
    flash("Post created successfully!");
  }

  function handleUpdate(formData) {
    persistPosts(
      posts.map((post) =>
        post.id === editing.id
          ? {
              ...post,
              title: formData.title,
              date: formData.date,
              featuredImage: formData.featuredImage || post.featuredImage,
              excerpt: formData.excerpt,
              content: formData.content,
            }
          : post,
      ),
    );
    setEditing(null);
    setShowForm(false);
    flash("Post updated successfully!");
  }

  function handleDelete(postId) {
    if (!window.confirm("Delete this post?")) return;
    persistPosts(posts.filter((post) => post.id !== postId));
    flash("Post deleted.");
  }

  if (showForm) {
    return (
      <PostForm
        post={editing}
        onSubmit={editing ? handleUpdate : handleCreate}
        onCancel={() => {
          setEditing(null);
          setShowForm(false);
        }}
      />
    );
  }

  return (
    <>
      <button
        onClick={() => {
          setEditing(null);
          setShowForm(true);
        }}
        className="mb-6 bg-forest-green text-cream px-5 py-2 rounded shadow hover:bg-olive-green transition font-semibold"
      >
        + New Post
      </button>
      {loading ? (
        <p className="text-charcoal">Loading…</p>
      ) : posts.length === 0 ? (
        <p className="text-charcoal">No posts yet.</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-light-beige rounded-lg shadow p-4 flex items-center justify-between"
            >
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-dark-brown truncate">
                  {post.title}
                </h3>
                <p className="text-sm text-olive-green">{post.date}</p>
                <p className="text-sm text-charcoal truncate">{post.excerpt}</p>
              </div>
              <div className="flex gap-2 ml-4 shrink-0">
                <button
                  onClick={() => {
                    setEditing(post);
                    setShowForm(true);
                  }}
                  className="bg-warm-amber text-dark-brown px-3 py-1 rounded text-sm font-semibold hover:bg-honey-gold transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded text-sm font-semibold hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/* ═══════════════════════════════════════════════════
   ABOUT TAB
   ═══════════════════════════════════════════════════ */
function AboutTab({ flash }) {
  const [about, setAbout] = useState(defaultAbout);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setAbout(getAbout());
    setLoading(false);
  }, []);

  function update(field, value) {
    setAbout((prev) => ({ ...prev, [field]: value }));
  }

  function handleListChange(field, index, value) {
    setAbout((prev) => {
      const list = [...prev[field]];
      list[index] = value;
      return { ...prev, [field]: list };
    });
  }

  function addListItem(field) {
    setAbout((prev) => ({ ...prev, [field]: [...prev[field], ""] }));
  }

  function removeListItem(field, index) {
    setAbout((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  }

  function handleSave() {
    const payload = {
      problem_statement: about.problem_statement,
      project_solution: about.project_solution,
      technologies: about.technologies.filter(Boolean),
      goals: about.goals.filter(Boolean),
      description: about.description,
    };
    saveAbout(payload);
    setAbout(payload);
    flash("About page updated!");
  }

  const inputClass =
    "w-full border border-dark-brown/20 rounded px-3 py-2 text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-honey-gold";
  const labelClass = "block text-sm font-semibold text-dark-brown mb-1";

  if (loading) return <p className="text-charcoal">Loading…</p>;

  return (
    <div className="bg-light-beige rounded-lg shadow-md p-6 space-y-5">
      <h2 className="text-xl font-bold text-dark-brown">Edit About Page</h2>

      <div>
        <label className={labelClass}>Problem Statement</label>
        <textarea
          value={about.problem_statement}
          onChange={(e) => update("problem_statement", e.target.value)}
          className={`${inputClass} min-h-[80px] resize-y`}
        />
      </div>

      <div>
        <label className={labelClass}>Project Solution</label>
        <textarea
          value={about.project_solution}
          onChange={(e) => update("project_solution", e.target.value)}
          className={`${inputClass} min-h-[80px] resize-y`}
        />
      </div>

      <div>
        <label className={labelClass}>Key Technologies</label>
        {about.technologies.map((t, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input
              value={t}
              onChange={(e) =>
                handleListChange("technologies", i, e.target.value)
              }
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => removeListItem("technologies", i)}
              className="text-red-600 font-bold px-2 hover:text-red-800"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => addListItem("technologies")}
          className="text-forest-green text-sm font-semibold hover:text-olive-green"
        >
          + Add technology
        </button>
      </div>

      <div>
        <label className={labelClass}>Project Goals</label>
        {about.goals.map((g, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input
              value={g}
              onChange={(e) => handleListChange("goals", i, e.target.value)}
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => removeListItem("goals", i)}
              className="text-red-600 font-bold px-2 hover:text-red-800"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => addListItem("goals")}
          className="text-forest-green text-sm font-semibold hover:text-olive-green"
        >
          + Add goal
        </button>
      </div>

      <div>
        <label className={labelClass}>Additional Description</label>
        <textarea
          value={about.description}
          onChange={(e) => update("description", e.target.value)}
          className={`${inputClass} min-h-[80px] resize-y`}
        />
      </div>

      <button
        onClick={handleSave}
        className="bg-forest-green text-cream px-5 py-2 rounded shadow hover:bg-olive-green transition font-semibold"
      >
        Save About Page
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   TEAM TAB
   ═══════════════════════════════════════════════════ */
function TeamTab({ flash }) {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    setTeam(getTeam());
    setLoading(false);
  }, []);

  function persistTeam(nextTeam) {
    setTeam(nextTeam);
    saveTeam(nextTeam);
  }

  function updateMember(id, field, value) {
    setTeam((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m)),
    );
  }

  function updateContribution(memberId, index, value) {
    setTeam((prev) =>
      prev.map((m) => {
        if (m.id !== memberId) return m;
        const contributions = [...m.contributions];
        contributions[index] = value;
        return { ...m, contributions };
      }),
    );
  }

  function addContribution(memberId) {
    setTeam((prev) =>
      prev.map((m) => {
        if (m.id !== memberId) return m;
        return { ...m, contributions: [...m.contributions, ""] };
      }),
    );
  }

  function removeContribution(memberId, index) {
    setTeam((prev) =>
      prev.map((m) => {
        if (m.id !== memberId) return m;
        return {
          ...m,
          contributions: m.contributions.filter((_, i) => i !== index),
        };
      }),
    );
  }

  function addMember() {
    const newMember = {
      id: Date.now(),
      name: "",
      role: "",
      contributions: [""],
      image: null,
    };
    persistTeam([...team, newMember]);
    setEditingId(newMember.id);
  }

  function removeMember(id) {
    if (!window.confirm("Remove this team member?")) return;
    persistTeam(team.filter((member) => member.id !== id));
    if (editingId === id) setEditingId(null);
    flash("Member removed.");
  }

  function handleSave() {
    const normalizedTeam = team.map((member) => ({
      ...member,
      contributions: member.contributions.filter(Boolean),
      image: member.image || null,
    }));
    persistTeam(normalizedTeam);
    setEditingId(null);
    flash("Team updated!");
  }

  const inputClass =
    "w-full border border-dark-brown/20 rounded px-3 py-2 text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-honey-gold";

  if (loading) return <p className="text-charcoal">Loading…</p>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-dark-brown">Edit Team Members</h2>
        <button
          onClick={addMember}
          className="bg-forest-green text-cream px-4 py-2 rounded shadow hover:bg-olive-green transition font-semibold text-sm"
        >
          + Add Member
        </button>
      </div>

      {team.map((member) => (
        <div key={member.id} className="bg-light-beige rounded-lg shadow p-4">
          {editingId === member.id ? (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-dark-brown mb-1">
                    Name
                  </label>
                  <input
                    value={member.name}
                    onChange={(e) =>
                      updateMember(member.id, "name", e.target.value)
                    }
                    className={inputClass}
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-dark-brown mb-1">
                    Role
                  </label>
                  <input
                    value={member.role}
                    onChange={(e) =>
                      updateMember(member.id, "role", e.target.value)
                    }
                    className={inputClass}
                    placeholder="e.g. ML Lead"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-dark-brown mb-1">
                  Image URL (optional)
                </label>
                <input
                  value={member.image || ""}
                  onChange={(e) =>
                    updateMember(member.id, "image", e.target.value)
                  }
                  className={inputClass}
                  placeholder="https://... or leave blank for default"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-dark-brown mb-1">
                  Contributions
                </label>
                {member.contributions.map((c, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input
                      value={c}
                      onChange={(e) =>
                        updateContribution(member.id, i, e.target.value)
                      }
                      className={inputClass}
                      placeholder="Contribution description"
                    />
                    <button
                      type="button"
                      onClick={() => removeContribution(member.id, i)}
                      className="text-red-600 font-bold px-2 hover:text-red-800"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addContribution(member.id)}
                  className="text-forest-green text-sm font-semibold hover:text-olive-green"
                >
                  + Add contribution
                </button>
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  onClick={handleSave}
                  className="bg-forest-green text-cream px-4 py-1.5 rounded text-sm font-semibold hover:bg-olive-green transition"
                >
                  Save All
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="bg-dark-brown/10 text-dark-brown px-4 py-1.5 rounded text-sm font-semibold hover:bg-dark-brown/20 transition"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-dark-brown">
                  {member.name || "(Unnamed)"}
                </h3>
                <p className="text-sm text-olive-green">
                  {member.role || "(No role)"}
                </p>
                <ul className="text-sm text-charcoal list-disc list-inside mt-1">
                  {member.contributions.filter(Boolean).map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-2 ml-4 shrink-0">
                <button
                  onClick={() => setEditingId(member.id)}
                  className="bg-warm-amber text-dark-brown px-3 py-1 rounded text-sm font-semibold hover:bg-honey-gold transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => removeMember(member.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded text-sm font-semibold hover:bg-red-700 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          )}
        </div>
      ))}

      {team.length > 0 && (
        <button
          onClick={handleSave}
          className="bg-forest-green text-cream px-5 py-2 rounded shadow hover:bg-olive-green transition font-semibold"
        >
          Save Team Changes
        </button>
      )}
    </div>
  );
}
