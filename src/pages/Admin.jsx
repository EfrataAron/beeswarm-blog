import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { supabase } from '../lib/supabase';

const defaultAbout = {
  problem_statement: 'Bee colonies are at risk due to swarming and abscondment, leading to significant losses for beekeepers and negative impacts on agriculture and biodiversity. Early detection and intervention are crucial for sustainable beekeeping.',
  project_solution: 'The Bee Swarming and Abscondment Detection System (BSADS) leverages IoT sensors, machine learning, and cloud data processing to monitor hive conditions and alert beekeepers to potential swarming or abscondment events in real time.',
  technologies: [
    'IoT sensors for hive monitoring',
    'Machine learning for event detection',
    'Cloud data processing and analytics',
    'Mobile application for real-time alerts',
  ],
  goals: [
    'Reduce bee colony loss',
    'Enable data-driven beekeeping',
    'Support agricultural research',
    'Promote environmental sustainability',
  ],
  description: 'The system collects data from hive sensors, processes it in the cloud, and uses machine learning models to detect abnormal patterns. Alerts are sent to beekeepers via a mobile app, enabling timely intervention.',
};

/* ─── Tab definitions ─── */
const TABS = [
  { key: 'posts', label: 'Blog Posts' },
  { key: 'about', label: 'About Page' },
  { key: 'team', label: 'Team Members' },
];

/* ═══════════════════════════════════════════════════
   MAIN ADMIN COMPONENT
   ═══════════════════════════════════════════════════ */
export default function Admin() {
  const [tab, setTab] = useState('posts');
  const [message, setMessage] = useState('');

  function flash(msg) {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  }

  if (!supabase) {
    return (
      <div className="max-w-4xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold text-dark-brown mb-4">Admin Panel</h1>
        <div className="bg-red-100 border border-red-400 rounded-lg px-6 py-4 text-red-800">
          <h2 className="font-bold text-lg mb-2">Supabase Not Configured</h2>
          <p className="mb-2">The admin panel requires a Supabase database. Please set up your environment variables:</p>
          <ol className="list-decimal list-inside space-y-1 text-sm">
            <li>Create a <code className="bg-red-200 px-1 rounded">.env</code> file in the project root</li>
            <li>Add <code className="bg-red-200 px-1 rounded">VITE_SUPABASE_URL=your-url</code></li>
            <li>Add <code className="bg-red-200 px-1 rounded">VITE_SUPABASE_ANON_KEY=your-key</code></li>
            <li>Run the <code className="bg-red-200 px-1 rounded">supabase-schema.sql</code> in the Supabase SQL Editor</li>
            <li>Restart the dev server</li>
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold text-dark-brown">Admin Panel</h1>
        <Link to="/blog" className="text-forest-green hover:text-olive-green font-semibold text-sm">&larr; Back to site</Link>
      </div>

      {message && (
        <div className="bg-forest-green/10 border border-forest-green rounded-lg px-4 py-2 mb-4 text-forest-green font-semibold text-sm">
          {message}
        </div>
      )}

      {/* Tab bar */}
      <div className="flex gap-1 border-b-2 border-dark-brown/10 mb-6">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 font-semibold text-sm rounded-t transition ${
              tab === t.key
                ? 'bg-forest-green text-cream'
                : 'bg-light-beige text-dark-brown hover:bg-honey-gold/30'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'posts' && <PostsTab flash={flash} />}
      {tab === 'about' && <AboutTab flash={flash} />}
      {tab === 'team' && <TeamTab flash={flash} />}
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

  useEffect(() => { fetchPosts(); }, []);

  async function fetchPosts() {
    setLoading(true);
    const { data, error } = await supabase.from('posts').select('*').order('date', { ascending: false });
    if (error) { flash('Error loading posts: ' + error.message); }
    setPosts(data || []);
    setLoading(false);
  }

  function generateId(title) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60);
  }

  async function handleCreate(formData) {
    const id = generateId(formData.title);
    const { error } = await supabase.from('posts').insert({
      id, title: formData.title, date: formData.date,
      featured_image: formData.featuredImage || null,
      excerpt: formData.excerpt, content: formData.content,
    });
    if (error) { flash('Error creating post: ' + error.message); return; }
    await fetchPosts();
    setShowForm(false);
    flash('Post created successfully!');
  }

  async function handleUpdate(formData) {
    const { error } = await supabase.from('posts').update({
      title: formData.title, date: formData.date,
      featured_image: formData.featuredImage || editing.featured_image,
      excerpt: formData.excerpt, content: formData.content,
    }).eq('id', editing.id);
    if (error) { flash('Error updating post: ' + error.message); return; }
    await fetchPosts();
    setEditing(null);
    setShowForm(false);
    flash('Post updated successfully!');
  }

  async function handleDelete(postId) {
    if (!window.confirm('Delete this post?')) return;
    const { error } = await supabase.from('posts').delete().eq('id', postId);
    if (error) { flash('Error deleting: ' + error.message); return; }
    await fetchPosts();
    flash('Post deleted.');
  }

  if (showForm) {
    return (
      <PostForm
        post={editing}
        onSubmit={editing ? handleUpdate : handleCreate}
        onCancel={() => { setEditing(null); setShowForm(false); }}
      />
    );
  }

  return (
    <>
      <button onClick={() => { setEditing(null); setShowForm(true); }} className="mb-6 bg-forest-green text-cream px-5 py-2 rounded shadow hover:bg-olive-green transition font-semibold">+ New Post</button>
      {loading ? <p className="text-charcoal">Loading…</p> : posts.length === 0 ? <p className="text-charcoal">No posts yet.</p> : (
        <div className="space-y-4">
          {posts.map(post => (
            <div key={post.id} className="bg-light-beige rounded-lg shadow p-4 flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-dark-brown truncate">{post.title}</h3>
                <p className="text-sm text-olive-green">{post.date}</p>
                <p className="text-sm text-charcoal truncate">{post.excerpt}</p>
              </div>
              <div className="flex gap-2 ml-4 shrink-0">
                <button onClick={() => { setEditing(post); setShowForm(true); }} className="bg-warm-amber text-dark-brown px-3 py-1 rounded text-sm font-semibold hover:bg-honey-gold transition">Edit</button>
                <button onClick={() => handleDelete(post.id)} className="bg-red-600 text-white px-3 py-1 rounded text-sm font-semibold hover:bg-red-700 transition">Delete</button>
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

  useEffect(() => { fetchAbout(); }, []);

  async function fetchAbout() {
    setLoading(true);
    const { data, error } = await supabase.from('about_content').select('*').eq('id', 1).single();
    if (!error && data) setAbout(data);
    setLoading(false);
  }

  function update(field, value) {
    setAbout(prev => ({ ...prev, [field]: value }));
  }

  function handleListChange(field, index, value) {
    setAbout(prev => {
      const list = [...prev[field]];
      list[index] = value;
      return { ...prev, [field]: list };
    });
  }

  function addListItem(field) {
    setAbout(prev => ({ ...prev, [field]: [...prev[field], ''] }));
  }

  function removeListItem(field, index) {
    setAbout(prev => ({ ...prev, [field]: prev[field].filter((_, i) => i !== index) }));
  }

  async function handleSave() {
    const payload = {
      problem_statement: about.problem_statement,
      project_solution: about.project_solution,
      technologies: about.technologies.filter(Boolean),
      goals: about.goals.filter(Boolean),
      description: about.description,
    };
    // upsert: insert if not exists, update if exists
    const { error } = await supabase.from('about_content').upsert({ id: 1, ...payload });
    if (error) { flash('Error saving: ' + error.message); return; }
    flash('About page updated!');
  }

  const inputClass = 'w-full border border-dark-brown/20 rounded px-3 py-2 text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-honey-gold';
  const labelClass = 'block text-sm font-semibold text-dark-brown mb-1';

  if (loading) return <p className="text-charcoal">Loading…</p>;

  return (
    <div className="bg-light-beige rounded-lg shadow-md p-6 space-y-5">
      <h2 className="text-xl font-bold text-dark-brown">Edit About Page</h2>

      <div>
        <label className={labelClass}>Problem Statement</label>
        <textarea value={about.problem_statement} onChange={e => update('problem_statement', e.target.value)} className={`${inputClass} min-h-[80px] resize-y`} />
      </div>

      <div>
        <label className={labelClass}>Project Solution</label>
        <textarea value={about.project_solution} onChange={e => update('project_solution', e.target.value)} className={`${inputClass} min-h-[80px] resize-y`} />
      </div>

      <div>
        <label className={labelClass}>Key Technologies</label>
        {about.technologies.map((t, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input value={t} onChange={e => handleListChange('technologies', i, e.target.value)} className={inputClass} />
            <button type="button" onClick={() => removeListItem('technologies', i)} className="text-red-600 font-bold px-2 hover:text-red-800">✕</button>
          </div>
        ))}
        <button type="button" onClick={() => addListItem('technologies')} className="text-forest-green text-sm font-semibold hover:text-olive-green">+ Add technology</button>
      </div>

      <div>
        <label className={labelClass}>Project Goals</label>
        {about.goals.map((g, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input value={g} onChange={e => handleListChange('goals', i, e.target.value)} className={inputClass} />
            <button type="button" onClick={() => removeListItem('goals', i)} className="text-red-600 font-bold px-2 hover:text-red-800">✕</button>
          </div>
        ))}
        <button type="button" onClick={() => addListItem('goals')} className="text-forest-green text-sm font-semibold hover:text-olive-green">+ Add goal</button>
      </div>

      <div>
        <label className={labelClass}>Additional Description</label>
        <textarea value={about.description} onChange={e => update('description', e.target.value)} className={`${inputClass} min-h-[80px] resize-y`} />
      </div>

      <button onClick={handleSave} className="bg-forest-green text-cream px-5 py-2 rounded shadow hover:bg-olive-green transition font-semibold">Save About Page</button>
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

  useEffect(() => { fetchTeam(); }, []);

  async function fetchTeam() {
    setLoading(true);
    const { data, error } = await supabase.from('team').select('*').order('id');
    if (error) { flash('Error loading team: ' + error.message); }
    setTeam(data || []);
    setLoading(false);
  }

  function updateMember(id, field, value) {
    setTeam(prev => prev.map(m => (m.id === id ? { ...m, [field]: value } : m)));
  }

  function updateContribution(memberId, index, value) {
    setTeam(prev => prev.map(m => {
      if (m.id !== memberId) return m;
      const contributions = [...m.contributions];
      contributions[index] = value;
      return { ...m, contributions };
    }));
  }

  function addContribution(memberId) {
    setTeam(prev => prev.map(m => {
      if (m.id !== memberId) return m;
      return { ...m, contributions: [...m.contributions, ''] };
    }));
  }

  function removeContribution(memberId, index) {
    setTeam(prev => prev.map(m => {
      if (m.id !== memberId) return m;
      return { ...m, contributions: m.contributions.filter((_, i) => i !== index) };
    }));
  }

  async function addMember() {
    const { data, error } = await supabase.from('team').insert({
      name: '', role: '', contributions: [''], image: null,
    }).select().single();
    if (error) { flash('Error adding member: ' + error.message); return; }
    setTeam(prev => [...prev, data]);
    setEditingId(data.id);
  }

  async function removeMember(id) {
    if (!window.confirm('Remove this team member?')) return;
    const { error } = await supabase.from('team').delete().eq('id', id);
    if (error) { flash('Error removing member: ' + error.message); return; }
    setTeam(prev => prev.filter(m => m.id !== id));
    if (editingId === id) setEditingId(null);
    flash('Member removed.');
  }

  async function handleSave() {
    // Update all team members
    for (const member of team) {
      const { error } = await supabase.from('team').update({
        name: member.name,
        role: member.role,
        contributions: member.contributions.filter(Boolean),
        image: member.image || null,
      }).eq('id', member.id);
      if (error) { flash('Error saving member ' + member.name + ': ' + error.message); return; }
    }
    setEditingId(null);
    flash('Team updated!');
  }

  const inputClass = 'w-full border border-dark-brown/20 rounded px-3 py-2 text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-honey-gold';

  if (loading) return <p className="text-charcoal">Loading…</p>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-dark-brown">Edit Team Members</h2>
        <button onClick={addMember} className="bg-forest-green text-cream px-4 py-2 rounded shadow hover:bg-olive-green transition font-semibold text-sm">+ Add Member</button>
      </div>

      {team.map(member => (
        <div key={member.id} className="bg-light-beige rounded-lg shadow p-4">
          {editingId === member.id ? (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-dark-brown mb-1">Name</label>
                  <input value={member.name} onChange={e => updateMember(member.id, 'name', e.target.value)} className={inputClass} placeholder="Full name" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-dark-brown mb-1">Role</label>
                  <input value={member.role} onChange={e => updateMember(member.id, 'role', e.target.value)} className={inputClass} placeholder="e.g. ML Lead" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-dark-brown mb-1">Image URL (optional)</label>
                <input value={member.image || ''} onChange={e => updateMember(member.id, 'image', e.target.value)} className={inputClass} placeholder="https://... or leave blank for default" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-dark-brown mb-1">Contributions</label>
                {member.contributions.map((c, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input value={c} onChange={e => updateContribution(member.id, i, e.target.value)} className={inputClass} placeholder="Contribution description" />
                    <button type="button" onClick={() => removeContribution(member.id, i)} className="text-red-600 font-bold px-2 hover:text-red-800">✕</button>
                  </div>
                ))}
                <button type="button" onClick={() => addContribution(member.id)} className="text-forest-green text-sm font-semibold hover:text-olive-green">+ Add contribution</button>
              </div>
              <div className="flex gap-2 pt-1">
                <button onClick={handleSave} className="bg-forest-green text-cream px-4 py-1.5 rounded text-sm font-semibold hover:bg-olive-green transition">Save All</button>
                <button onClick={() => setEditingId(null)} className="bg-dark-brown/10 text-dark-brown px-4 py-1.5 rounded text-sm font-semibold hover:bg-dark-brown/20 transition">Done</button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-dark-brown">{member.name || '(Unnamed)'}</h3>
                <p className="text-sm text-olive-green">{member.role || '(No role)'}</p>
                <ul className="text-sm text-charcoal list-disc list-inside mt-1">
                  {member.contributions.filter(Boolean).map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </div>
              <div className="flex gap-2 ml-4 shrink-0">
                <button onClick={() => setEditingId(member.id)} className="bg-warm-amber text-dark-brown px-3 py-1 rounded text-sm font-semibold hover:bg-honey-gold transition">Edit</button>
                <button onClick={() => removeMember(member.id)} className="bg-red-600 text-white px-3 py-1 rounded text-sm font-semibold hover:bg-red-700 transition">Remove</button>
              </div>
            </div>
          )}
        </div>
      ))}

      {team.length > 0 && (
        <button onClick={handleSave} className="bg-forest-green text-cream px-5 py-2 rounded shadow hover:bg-olive-green transition font-semibold">Save Team Changes</button>
      )}
    </div>
  );
}
