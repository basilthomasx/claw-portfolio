import React, { useEffect, useState } from 'react';
import { ArrowLeft, Plus, Pencil, Trash2, Save, FolderGit2, User } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const EMPTY_PROJECT = {
  name: '',
  context: '',
  techText: '',
  description: '',
  contribution: '',
  liveUrl: '',
  githubUrl: '',
};

export default function LocalAdminPage() {
  const [tab, setTab] = useState('projects'); // 'projects' | 'profile'
  const [projects, setProjects] = useState([]);
  const [profile, setProfile] = useState({
    role: '',
    homeSummary: '',
    bio: '',
    interestsText: '',
  });
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [editingIndex, setEditingIndex] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadPortfolio = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch(`${API_BASE}/api/v1/admin/portfolio`);
      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.success) {
        throw new Error(payload?.message || 'Could not load portfolio data');
      }
      setProjects(payload.data.projects || []);
      const p = payload.data.profile || {};
      setProfile({
        role: p.role || '',
        homeSummary: p.homeSummary || '',
        bio: p.bio || '',
        interestsText: (p.interests || []).join(', '),
      });
    } catch (err) {
      setErrorMsg(
        err?.message && err.message !== 'Failed to fetch'
          ? err.message
          : 'Start the Express server in development mode (cd server && npm run dev) to use the local admin editor.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolio();
  }, []);

  const buildProjectPayload = () => {
    const tech = form.techText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const links = [];
    if (form.liveUrl.trim()) {
      links.push({ label: 'Live Website', url: form.liveUrl.trim() });
    }
    if (form.githubUrl.trim()) {
      links.push({ label: 'GitHub Repository', url: form.githubUrl.trim() });
    }
    return {
      name: form.name.trim(),
      context: form.context.trim(),
      tech,
      description: form.description.trim(),
      contribution: form.contribution.trim(),
      links,
    };
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    setStatusMsg('');

    try {
      const body = buildProjectPayload();
      const isEdit = editingIndex !== null;
      const url = isEdit
        ? `${API_BASE}/api/v1/admin/projects/${editingIndex}`
        : `${API_BASE}/api/v1/admin/projects`;

      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.success) {
        const detail = payload?.details?.[0]?.message;
        throw new Error(detail || payload?.message || 'Failed to save project');
      }

      setProjects(payload.data.projects);
      setForm(EMPTY_PROJECT);
      setEditingIndex(null);
      setStatusMsg(isEdit ? 'Project updated in portfolio.json.' : 'Project added to portfolio.json.');
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEditClick = (proj, idx) => {
    const live = proj.links?.find((l) => !l.url.includes('github.com'))?.url || '';
    const gh = proj.links?.find((l) => l.url.includes('github.com'))?.url || '';
    setForm({
      name: proj.name || '',
      context: proj.context || '',
      techText: (proj.tech || []).join(', '),
      description: proj.description || '',
      contribution: proj.contribution || '',
      liveUrl: live,
      githubUrl: gh,
    });
    setEditingIndex(idx);
    setStatusMsg('');
    setErrorMsg('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProject = async (idx, name) => {
    if (!window.confirm(`Delete "${name}" from portfolio.json?`)) return;
    setErrorMsg('');
    setStatusMsg('');
    try {
      const res = await fetch(`${API_BASE}/api/v1/admin/projects/${idx}`, { method: 'DELETE' });
      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.success) {
        throw new Error(payload?.message || 'Failed to delete project');
      }
      setProjects(payload.data.projects);
      if (editingIndex === idx) {
        setEditingIndex(null);
        setForm(EMPTY_PROJECT);
      }
      setStatusMsg(`Removed "${name}" from portfolio.json.`);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      const interests = profile.interestsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await fetch(`${API_BASE}/api/v1/admin/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: profile.role.trim(),
          homeSummary: profile.homeSummary.trim(),
          bio: profile.bio.trim(),
          interests,
        }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.success) {
        const detail = payload?.details?.[0]?.message;
        throw new Error(detail || payload?.message || 'Failed to save profile');
      }
      setStatusMsg('Profile updated in portfolio.json.');
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#EFECE6] text-claw-black px-4 sm:px-8 py-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD8D0] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-claw-orange text-white font-mono text-[11px] font-bold uppercase">
                LOCAL DEV ONLY
              </span>
              <h1 className="font-display font-black text-2xl sm:text-3xl tracking-tight">
                Portfolio Admin
              </h1>
            </div>
            <p className="font-mono text-xs text-claw-steel mt-1">
              Edits write directly to client/src/data/portfolio.json · Disabled automatically in production builds
            </p>
          </div>

          <a
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-claw-black hover:bg-claw-orange text-white text-xs font-mono font-semibold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </a>
        </header>

        {/* Tabs */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTab('projects')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-bold transition-colors cursor-pointer ${
              tab === 'projects'
                ? 'bg-claw-black text-white'
                : 'bg-white text-claw-black border border-[#DDD8D0] hover:border-claw-orange'
            }`}
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Projects ({projects.length})</span>
          </button>
          <button
            onClick={() => setTab('profile')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-bold transition-colors cursor-pointer ${
              tab === 'profile'
                ? 'bg-claw-black text-white'
                : 'bg-white text-claw-black border border-[#DDD8D0] hover:border-claw-orange'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Profile &amp; Bio</span>
          </button>
        </div>

        {/* Alerts */}
        {statusMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 font-mono text-xs">
            {statusMsg} Run <code className="font-bold">git add . &amp;&amp; git commit &amp;&amp; git push</code> when ready to publish.
          </div>
        )}
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-orange-50 border border-claw-orange text-claw-orange font-mono text-xs">
            {errorMsg}
          </div>
        )}

        {loading ? (
          <div className="p-6 rounded-2xl bg-[#FAF6EE] border border-[#E5DAC8] font-mono text-xs text-claw-steel">
            Loading portfolio.json...
          </div>
        ) : tab === 'projects' ? (
          <div className="space-y-6">
            {/* Project Form */}
            <form
              onSubmit={handleSaveProject}
              className="p-6 rounded-2xl bg-[#CCA46E] border border-[#B58C54] space-y-4 shadow-md"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display font-extrabold text-xl text-claw-black">
                  {editingIndex !== null ? `Edit Project #${editingIndex + 1}` : 'Add New Project'}
                </h2>
                {editingIndex !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingIndex(null);
                      setForm(EMPTY_PROJECT);
                    }}
                    className="px-3 py-1 rounded-full bg-claw-black text-white text-xs font-mono cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs font-bold text-[#3E290E] uppercase mb-1">
                    Project Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Magnificat"
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF6EE] border border-[#E5DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-claw-orange"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold text-[#3E290E] uppercase mb-1">
                    Context / Client *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.context}
                    onChange={(e) => setForm({ ...form, context: e.target.value })}
                    placeholder="e.g., Client Project — Synbyte Technologies"
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF6EE] border border-[#E5DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-claw-orange"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs font-bold text-[#3E290E] uppercase mb-1">
                  Tech Stack (comma-separated) *
                </label>
                <input
                  required
                  type="text"
                  value={form.techText}
                  onChange={(e) => setForm({ ...form, techText: e.target.value })}
                  placeholder="React.js, Node.js, Express.js, PostgreSQL"
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF6EE] border border-[#E5DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-claw-orange"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-bold text-[#3E290E] uppercase mb-1">
                  Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="What the project does and its key features..."
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF6EE] border border-[#E5DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-claw-orange"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-bold text-[#3E290E] uppercase mb-1">
                  My Contribution *
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.contribution}
                  onChange={(e) => setForm({ ...form, contribution: e.target.value })}
                  placeholder="Your specific role and implementation work..."
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF6EE] border border-[#E5DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-claw-orange"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs font-bold text-[#3E290E] uppercase mb-1">
                    Live Website URL (optional)
                  </label>
                  <input
                    type="url"
                    value={form.liveUrl}
                    onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF6EE] border border-[#E5DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-claw-orange"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold text-[#3E290E] uppercase mb-1">
                    GitHub URL (optional)
                  </label>
                  <input
                    type="url"
                    value={form.githubUrl}
                    onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                    placeholder="https://github.com/..."
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF6EE] border border-[#E5DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-claw-orange"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-claw-orange hover:bg-claw-orangeHover text-white text-xs font-mono font-bold uppercase transition-colors cursor-pointer disabled:opacity-50"
              >
                {editingIndex !== null ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{saving ? 'Saving...' : editingIndex !== null ? 'Update Project' : 'Add Project'}</span>
              </button>
            </form>

            {/* Existing Projects List */}
            <div className="space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-claw-steel">
                Current Projects in portfolio.json
              </h2>
              {projects.map((proj, idx) => (
                <div
                  key={`${proj.name}-${idx}`}
                  className="p-4 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8] flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display font-bold text-base text-claw-black">{proj.name}</h3>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-claw-orange/15 text-claw-orange font-semibold">
                        {proj.context}
                      </span>
                    </div>
                    <p className="text-xs text-claw-darkCharcoal">{proj.description}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {(proj.tech || []).map((t, ti) => (
                        <span key={ti} className="px-2 py-0.5 rounded text-[10px] font-mono bg-claw-black text-white">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleEditClick(proj, idx)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-[#DDD8D0] hover:border-claw-orange text-xs font-mono cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteProject(idx, proj.name)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-[#DDD8D0] hover:bg-claw-orange hover:text-white text-xs font-mono cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Profile Tab */
          <form
            onSubmit={handleSaveProfile}
            className="p-6 rounded-2xl bg-[#CCA46E] border border-[#B58C54] space-y-4 shadow-md"
          >
            <h2 className="font-display font-extrabold text-xl text-claw-black">Edit Profile &amp; Bio</h2>
            <div>
              <label className="block font-mono text-xs font-bold text-[#3E290E] uppercase mb-1">
                Professional Positioning / Role *
              </label>
              <input
                required
                type="text"
                value={profile.role}
                onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#FAF6EE] border border-[#E5DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-claw-orange"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-bold text-[#3E290E] uppercase mb-1">
                Home Summary *
              </label>
              <textarea
                required
                rows={2}
                value={profile.homeSummary}
                onChange={(e) => setProfile({ ...profile, homeSummary: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#FAF6EE] border border-[#E5DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-claw-orange"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-bold text-[#3E290E] uppercase mb-1">
                About Bio *
              </label>
              <textarea
                required
                rows={4}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#FAF6EE] border border-[#E5DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-claw-orange"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-bold text-[#3E290E] uppercase mb-1">
                Areas of Interest (comma-separated) *
              </label>
              <input
                required
                type="text"
                value={profile.interestsText}
                onChange={(e) => setProfile({ ...profile, interestsText: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#FAF6EE] border border-[#E5DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-claw-orange"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-claw-orange hover:bg-claw-orangeHover text-white text-xs font-mono font-bold uppercase transition-colors cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save Profile'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
