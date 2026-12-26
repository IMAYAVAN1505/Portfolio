import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  Edit3,
  Upload,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  User,
  FolderGit2,
  Code2,
  Briefcase,
  GraduationCap,
  Award,
  Trophy,
  MessageSquare,
  Layers,
  Mail,
} from 'lucide-react';
import {
  fetchPortfolioData,
  fetchContactMessages,
  updateProfile,
  uploadResumeFile,
  uploadImageFile,
  createResource,
  updateResource,
  deleteResource,
  updateContactStatus,
  deleteContactMessage,
} from '../services/api';

const TABS = [
  { id: 'profile', label: 'Profile & Resume', icon: User },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
  { id: 'sections', label: 'Services, Stats & FAQs', icon: Layers },
  { id: 'messages', label: 'Messages', icon: Mail },
];

const inputClass =
  'w-full px-4 py-2.5 rounded-xl bg-[#06152B] border border-white/10 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#00D9FF] transition-colors';
const labelClass = 'block text-xs font-mono text-slate-300 mb-1.5';

const splitCsv = (val) =>
  String(val || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

const splitLines = (val) =>
  String(val || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ type: '', text: '' });

  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experience, setExperience] = useState([]);
  const [education, setEducation] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [messages, setMessages] = useState([]);

  // Editing item state per collection tab
  const [editingProject, setEditingProject] = useState(null);
  const [editingSkill, setEditingSkill] = useState(null);
  const [editingExp, setEditingExp] = useState(null);
  const [editingEdu, setEditingEdu] = useState(null);
  const [editingCert, setEditingCert] = useState(null);
  const [editingAch, setEditingAch] = useState(null);
  const [editingTest, setEditingTest] = useState(null);

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast({ type: '', text: '' }), 4500);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [portfolio, msgs] = await Promise.all([
        fetchPortfolioData(),
        fetchContactMessages(),
      ]);
      setProfile(portfolio.profile);
      setProjects(portfolio.projects);
      setSkills(portfolio.skills);
      setExperience(portfolio.experience);
      setEducation(portfolio.education);
      setCertificates(portfolio.certificates);
      setAchievements(portfolio.achievements);
      setTestimonials(portfolio.testimonials);
      setMessages(msgs || []);
    } catch (err) {
      showToast('error', err.response?.data?.message || 'Failed to load admin data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateProfile(profile);
      setProfile(res.data);
      showToast('success', 'Profile & portfolio settings updated! User page now reflects changes.');
    } catch (err) {
      showToast('error', err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      showToast('error', 'Please select a PDF file for the resume.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      setSaving(true);
      try {
        const res = await uploadResumeFile(file.name, reader.result);
        setProfile((prev) => ({ ...prev, resumeUrl: res.data.resumeUrl }));
        showToast('success', `Resume "${file.name}" uploaded and saved!`);
      } catch (err) {
        showToast('error', err.response?.data?.message || 'Resume upload failed.');
      } finally {
        setSaving(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleProfileImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('error', 'Please select an image file (JPG, PNG, WebP, or GIF).');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      setSaving(true);
      try {
        const res = await uploadImageFile(file.name, reader.result, 'profile');
        setProfile((prev) => ({
          ...prev,
          profileImage: { url: res.data.imageUrl, publicId: '' },
        }));
        showToast('success', `Profile image "${file.name}" uploaded and saved!`);
      } catch (err) {
        showToast('error', err.response?.data?.message || 'Profile image upload failed.');
      } finally {
        setSaving(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Generic Save & Delete for collection items
  const saveCollectionItem = async (resource, item, resetFn, label) => {
    setSaving(true);
    try {
      if (item._id) {
        await updateResource(resource, item._id, item);
        showToast('success', `${label} updated!`);
      } else {
        await createResource(resource, item);
        showToast('success', `${label} added!`);
      }
      resetFn(null);
      await loadAll();
    } catch (err) {
      showToast('error', err.response?.data?.message || `Failed to save ${label}.`);
    } finally {
      setSaving(false);
    }
  };

  const deleteCollectionItem = async (resource, id, label) => {
    setSaving(true);
    try {
      await deleteResource(resource, id);
      showToast('success', `${label} deleted.`);
      await loadAll();
    } catch (err) {
      showToast('error', err.response?.data?.message || `Failed to delete ${label}.`);
    } finally {
      setSaving(false);
    }
  };

  if (loading || !profile) {
    return (
      <div className="min-h-screen bg-[#06152B] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-8 h-8 text-[#00D9FF] animate-spin" />
        <p className="font-mono text-sm text-slate-300">Loading Admin Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#06152B] text-white pb-16">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 bg-[#06152B]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-[#00D9FF]/15 text-[#00D9FF] border border-[#00D9FF]/40">
              ADMIN PANEL
            </span>
            <h1 className="font-display font-bold text-lg sm:text-xl text-white hidden sm:block">
              {profile.brandName || 'MyProfile'} Manager
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadAll}
              className="btn-outline-neon !px-3.5 !py-2 text-xs"
            >
              <RefreshCw className="w-4 h-4 text-[#00D9FF]" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link to="/" className="btn-neon !px-4 !py-2 text-xs">
              <ArrowLeft className="w-4 h-4" />
              View User Page
            </Link>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast.text && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md">
          <div
            className={`px-5 py-3.5 rounded-2xl border shadow-neon flex items-center gap-3 text-sm backdrop-blur-xl ${
              toast.type === 'success'
                ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200'
                : 'bg-rose-950/90 border-rose-500/50 text-rose-200'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#00D9FF] to-[#287BFF] text-[#06152B] font-semibold shadow-neon-sm'
                    : 'bg-[#091C35] text-slate-300 border border-white/10 hover:border-[#00D9FF]/40 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            );
          })}
        </div>

        {/* 1. PROFILE & RESUME TAB */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="glass-card p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Profile, Bio & Resume Settings
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Changes saved here update the Hero, About, Contact Info, and Footer on the User page.
                </p>
              </div>
              <button type="submit" disabled={saving} className="btn-neon !py-2.5">
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Profile'}
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div>
                <label className={labelClass}>Full Name</label>
                <input
                  className={inputClass}
                  value={profile.fullName || ''}
                  onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className={labelClass}>Brand / Navbar Name</label>
                <input
                  className={inputClass}
                  value={profile.brandName || ''}
                  onChange={(e) => setProfile({ ...profile, brandName: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>Availability Badge</label>
                <input
                  className={inputClass}
                  value={profile.availability || ''}
                  onChange={(e) => setProfile({ ...profile, availability: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <label className={labelClass}>Hero Headline</label>
                <input
                  className={inputClass}
                  value={profile.headline || ''}
                  onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                  required
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <label className={labelClass}>Animated Roles (comma-separated)</label>
                <input
                  className={inputClass}
                  value={(profile.roles || []).join(', ')}
                  onChange={(e) => setProfile({ ...profile, roles: splitCsv(e.target.value) })}
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <label className={labelClass}>Hero Subtitle</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={profile.heroSubtitle || ''}
                  onChange={(e) => setProfile({ ...profile, heroSubtitle: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <label className={labelClass}>About Bio</label>
                <textarea
                  rows={3}
                  className={inputClass}
                  value={profile.bio || ''}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <label className={labelClass}>Extended About Paragraph</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={profile.aboutExtended || ''}
                  onChange={(e) => setProfile({ ...profile, aboutExtended: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input
                  className={inputClass}
                  value={profile.email || ''}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input
                  className={inputClass}
                  value={profile.phone || ''}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>Location</label>
                <input
                  className={inputClass}
                  value={profile.location || ''}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Profile Image URL (or upload image)</label>
                <div className="flex items-center gap-3">
                  {profile.profileImage?.url && (
                    <img
                      src={profile.profileImage.url}
                      alt="Profile preview"
                      className="w-10 h-10 rounded-full object-cover border border-[#00D9FF]/50 shrink-0 bg-[#06152B]"
                    />
                  )}
                  <input
                    className={inputClass}
                    value={profile.profileImage?.url || ''}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        profileImage: { ...profile.profileImage, url: e.target.value, publicId: '' },
                      })
                    }
                  />
                  <label className="btn-outline-neon !px-3 !py-2 text-xs cursor-pointer shrink-0">
                    <Upload className="w-4 h-4 text-[#00D9FF]" />
                    Image
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      className="hidden"
                      onChange={handleProfileImageUpload}
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className={labelClass}>Resume URL (or upload PDF below)</label>
                <div className="flex gap-2">
                  <input
                    className={inputClass}
                    value={profile.resumeUrl || ''}
                    onChange={(e) => setProfile({ ...profile, resumeUrl: e.target.value })}
                  />
                  <label className="btn-outline-neon !px-3 !py-2 text-xs cursor-pointer shrink-0">
                    <Upload className="w-4 h-4 text-[#00D9FF]" />
                    PDF
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={handleResumeUpload}
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className={labelClass}>GitHub URL</label>
                <input
                  className={inputClass}
                  value={profile.socialLinks?.github || ''}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      socialLinks: { ...profile.socialLinks, github: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelClass}>LinkedIn URL</label>
                <input
                  className={inputClass}
                  value={profile.socialLinks?.linkedin || ''}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      socialLinks: { ...profile.socialLinks, linkedin: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Twitter / X URL</label>
                <input
                  className={inputClass}
                  value={profile.socialLinks?.twitter || ''}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      socialLinks: { ...profile.socialLinks, twitter: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </form>
        )}

        {/* 2. PROJECTS TAB */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-display text-xl font-bold">Projects ({projects.length})</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingProject({
                    title: '',
                    slug: '',
                    category: 'Full-Stack MERN',
                    summary: '',
                    description: '',
                    image: { url: '', publicId: '' },
                    technologies: [],
                    githubUrl: '',
                    liveUrl: '',
                    featured: true,
                    order: projects.length + 1,
                  })
                }
                className="btn-neon !py-2 text-xs"
              >
                <Plus className="w-4 h-4" />
                Add Project
              </button>
            </div>

            {editingProject && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const payload = {
                    ...editingProject,
                    slug:
                      editingProject.slug ||
                      editingProject.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                  };
                  saveCollectionItem('projects', payload, setEditingProject, 'Project');
                }}
                className="glass-card p-6 space-y-4 border-[#00D9FF]/40"
              >
                <h3 className="font-display font-bold text-lg text-[#00D9FF]">
                  {editingProject._id ? 'Edit Project' : 'New Project'}
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Title *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingProject.title}
                      onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Category *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingProject.category}
                      onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Summary *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingProject.summary}
                      onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Description *</label>
                    <textarea
                      rows={3}
                      className={inputClass}
                      required
                      value={editingProject.description}
                      onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Image URL *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingProject.image?.url || ''}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          image: { ...editingProject.image, url: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Technologies (comma-separated)</label>
                    <input
                      className={inputClass}
                      value={(editingProject.technologies || []).join(', ')}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, technologies: splitCsv(e.target.value) })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>GitHub URL *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingProject.githubUrl}
                      onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Live Demo URL</label>
                    <input
                      className={inputClass}
                      value={editingProject.liveUrl || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="submit" disabled={saving} className="btn-neon !py-2 text-xs">
                    <Save className="w-4 h-4" />
                    Save Project
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="btn-outline-neon !py-2 text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid md:grid-cols-2 gap-5">
              {projects.map((p) => (
                <div key={p._id} className="glass-card p-5 flex flex-col justify-between gap-4">
                  <div className="flex gap-4">
                    <img
                      src={p.image?.url}
                      alt={p.title}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#06152B]"
                    />
                    <div>
                      <span className="text-[11px] font-mono text-[#00D9FF]">{p.category}</span>
                      <h3 className="font-display font-bold text-white">{p.title}</h3>
                      <p className="text-xs text-slate-300 line-clamp-2 mt-1">{p.summary}</p>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 border-t border-white/10 pt-3">
                    <button
                      type="button"
                      onClick={() => setEditingProject(p)}
                      className="btn-outline-neon !px-3 !py-1.5 text-xs"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#00D9FF]" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCollectionItem('projects', p._id, 'Project')}
                      className="px-3 py-1.5 rounded-xl text-xs bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500/25 inline-flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. SKILLS TAB */}
        {activeTab === 'skills' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-display text-xl font-bold">Skills ({skills.length})</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingSkill({
                    name: '',
                    category: 'Frontend',
                    proficiency: 85,
                    icon: 'Code2',
                    order: skills.length + 1,
                  })
                }
                className="btn-neon !py-2 text-xs"
              >
                <Plus className="w-4 h-4" />
                Add Skill
              </button>
            </div>

            {editingSkill && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveCollectionItem('skills', editingSkill, setEditingSkill, 'Skill');
                }}
                className="glass-card p-6 space-y-4 border-[#00D9FF]/40"
              >
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Skill Name *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingSkill.name}
                      onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Category *</label>
                    <select
                      className={inputClass}
                      value={editingSkill.category}
                      onChange={(e) => setEditingSkill({ ...editingSkill, category: e.target.value })}
                    >
                      <option value="Frontend">Frontend</option>
                      <option value="Backend">Backend</option>
                      <option value="Database & Cloud">Database & Cloud</option>
                      <option value="Tools & DevOps">Tools & DevOps</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Proficiency (0–100) *</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      className={inputClass}
                      required
                      value={editingSkill.proficiency}
                      onChange={(e) =>
                        setEditingSkill({ ...editingSkill, proficiency: Number(e.target.value) })
                      }
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="submit" disabled={saving} className="btn-neon !py-2 text-xs">
                    <Save className="w-4 h-4" />
                    Save Skill
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingSkill(null)}
                    className="btn-outline-neon !py-2 text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map((s) => (
                <div key={s._id} className="glass-card p-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-white">{s.name}</h3>
                    <p className="text-xs font-mono text-[#00D9FF]">
                      {s.category} • {s.proficiency}%
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingSkill(s)}
                      className="p-2 rounded-lg bg-[#06152B] border border-white/10 text-[#00D9FF]"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCollectionItem('skills', s._id, 'Skill')}
                      className="p-2 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. EXPERIENCE TAB */}
        {activeTab === 'experience' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-display text-xl font-bold">Work Experience ({experience.length})</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingExp({
                    role: '',
                    company: '',
                    location: 'Remote',
                    employmentType: 'Full-Time',
                    startDate: '',
                    endDate: 'Present',
                    current: false,
                    description: '',
                    responsibilities: [],
                    technologies: [],
                    order: experience.length + 1,
                  })
                }
                className="btn-neon !py-2 text-xs"
              >
                <Plus className="w-4 h-4" />
                Add Experience
              </button>
            </div>

            {editingExp && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveCollectionItem('experience', editingExp, setEditingExp, 'Experience');
                }}
                className="glass-card p-6 space-y-4 border-[#00D9FF]/40"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Role *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingExp.role}
                      onChange={(e) => setEditingExp({ ...editingExp, role: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Company *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingExp.company}
                      onChange={(e) => setEditingExp({ ...editingExp, company: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Start Date *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingExp.startDate}
                      onChange={(e) => setEditingExp({ ...editingExp, startDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>End Date</label>
                    <input
                      className={inputClass}
                      value={editingExp.endDate}
                      onChange={(e) => setEditingExp({ ...editingExp, endDate: e.target.value })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Description *</label>
                    <textarea
                      rows={2}
                      className={inputClass}
                      required
                      value={editingExp.description}
                      onChange={(e) => setEditingExp({ ...editingExp, description: e.target.value })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Responsibilities (one per line)</label>
                    <textarea
                      rows={3}
                      className={inputClass}
                      value={(editingExp.responsibilities || []).join('\n')}
                      onChange={(e) =>
                        setEditingExp({ ...editingExp, responsibilities: splitLines(e.target.value) })
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Technologies (comma-separated)</label>
                    <input
                      className={inputClass}
                      value={(editingExp.technologies || []).join(', ')}
                      onChange={(e) =>
                        setEditingExp({ ...editingExp, technologies: splitCsv(e.target.value) })
                      }
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="submit" disabled={saving} className="btn-neon !py-2 text-xs">
                    <Save className="w-4 h-4" />
                    Save Experience
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingExp(null)}
                    className="btn-outline-neon !py-2 text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp._id} className="glass-card p-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-white">{exp.role}</h3>
                    <p className="text-sm text-[#00D9FF]">
                      {exp.company} • {exp.startDate} — {exp.endDate}
                    </p>
                    <p className="text-xs text-slate-300 mt-1">{exp.description}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditingExp(exp)}
                      className="btn-outline-neon !px-3 !py-1.5 text-xs"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCollectionItem('experience', exp._id, 'Experience')}
                      className="px-3 py-1.5 rounded-xl text-xs bg-rose-500/15 border border-rose-500/30 text-rose-300"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. EDUCATION TAB */}
        {activeTab === 'education' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-display text-xl font-bold">Education ({education.length})</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingEdu({
                    degree: '',
                    institution: '',
                    location: '',
                    startYear: '',
                    endYear: '',
                    gpa: '',
                    description: '',
                    highlights: [],
                    order: education.length + 1,
                  })
                }
                className="btn-neon !py-2 text-xs"
              >
                <Plus className="w-4 h-4" />
                Add Education
              </button>
            </div>

            {editingEdu && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveCollectionItem('education', editingEdu, setEditingEdu, 'Education');
                }}
                className="glass-card p-6 space-y-4 border-[#00D9FF]/40"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Degree *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingEdu.degree}
                      onChange={(e) => setEditingEdu({ ...editingEdu, degree: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Institution *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingEdu.institution}
                      onChange={(e) => setEditingEdu({ ...editingEdu, institution: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Start Year *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingEdu.startYear}
                      onChange={(e) => setEditingEdu({ ...editingEdu, startYear: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>End Year *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingEdu.endYear}
                      onChange={(e) => setEditingEdu({ ...editingEdu, endYear: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>GPA / Grade</label>
                    <input
                      className={inputClass}
                      value={editingEdu.gpa || ''}
                      onChange={(e) => setEditingEdu({ ...editingEdu, gpa: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Location</label>
                    <input
                      className={inputClass}
                      value={editingEdu.location || ''}
                      onChange={(e) => setEditingEdu({ ...editingEdu, location: e.target.value })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Description</label>
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={editingEdu.description || ''}
                      onChange={(e) => setEditingEdu({ ...editingEdu, description: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="submit" disabled={saving} className="btn-neon !py-2 text-xs">
                    <Save className="w-4 h-4" />
                    Save Education
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingEdu(null)}
                    className="btn-outline-neon !py-2 text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              {education.map((edu) => (
                <div key={edu._id} className="glass-card p-5 flex justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-white">{edu.degree}</h3>
                    <p className="text-sm text-[#00D9FF]">{edu.institution}</p>
                    <p className="text-xs font-mono text-slate-400 mt-1">
                      {edu.startYear} — {edu.endYear} {edu.gpa ? `• ${edu.gpa}` : ''}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0 items-start">
                    <button
                      type="button"
                      onClick={() => setEditingEdu(edu)}
                      className="btn-outline-neon !px-3 !py-1.5 text-xs"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCollectionItem('education', edu._id, 'Education')}
                      className="px-3 py-1.5 rounded-xl text-xs bg-rose-500/15 border border-rose-500/30 text-rose-300"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. CERTIFICATES TAB */}
        {activeTab === 'certificates' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-display text-xl font-bold">Certificates ({certificates.length})</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingCert({
                    title: '',
                    issuer: '',
                    issueDate: '',
                    credentialId: '',
                    credentialUrl: '',
                    image: { url: '', publicId: '' },
                    skills: [],
                    order: certificates.length + 1,
                  })
                }
                className="btn-neon !py-2 text-xs"
              >
                <Plus className="w-4 h-4" />
                Add Certificate
              </button>
            </div>

            {editingCert && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveCollectionItem('certificates', editingCert, setEditingCert, 'Certificate');
                }}
                className="glass-card p-6 space-y-4 border-[#00D9FF]/40"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Title *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingCert.title}
                      onChange={(e) => setEditingCert({ ...editingCert, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Issuer *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingCert.issuer}
                      onChange={(e) => setEditingCert({ ...editingCert, issuer: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Issue Date *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingCert.issueDate}
                      onChange={(e) => setEditingCert({ ...editingCert, issueDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Image URL *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingCert.image?.url || ''}
                      onChange={(e) =>
                        setEditingCert({
                          ...editingCert,
                          image: { ...editingCert.image, url: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Credential ID</label>
                    <input
                      className={inputClass}
                      value={editingCert.credentialId || ''}
                      onChange={(e) => setEditingCert({ ...editingCert, credentialId: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Verify URL</label>
                    <input
                      className={inputClass}
                      value={editingCert.credentialUrl || ''}
                      onChange={(e) => setEditingCert({ ...editingCert, credentialUrl: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="submit" disabled={saving} className="btn-neon !py-2 text-xs">
                    <Save className="w-4 h-4" />
                    Save Certificate
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingCert(null)}
                    className="btn-outline-neon !py-2 text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid md:grid-cols-3 gap-4">
              {certificates.map((c) => (
                <div key={c._id} className="glass-card p-5 space-y-3">
                  <h3 className="font-display font-bold text-white text-sm">{c.title}</h3>
                  <p className="text-xs text-[#00D9FF]">
                    {c.issuer} • {c.issueDate}
                  </p>
                  <div className="flex gap-2 pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setEditingCert(c)}
                      className="btn-outline-neon !px-3 !py-1.5 text-xs"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCollectionItem('certificates', c._id, 'Certificate')}
                      className="px-3 py-1.5 rounded-xl text-xs bg-rose-500/15 border border-rose-500/30 text-rose-300"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. ACHIEVEMENTS TAB */}
        {activeTab === 'achievements' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-display text-xl font-bold">Achievements ({achievements.length})</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingAch({
                    title: '',
                    organization: '',
                    date: '',
                    category: 'Award',
                    metric: '',
                    description: '',
                    icon: 'Trophy',
                    order: achievements.length + 1,
                  })
                }
                className="btn-neon !py-2 text-xs"
              >
                <Plus className="w-4 h-4" />
                Add Achievement
              </button>
            </div>

            {editingAch && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveCollectionItem('achievements', editingAch, setEditingAch, 'Achievement');
                }}
                className="glass-card p-6 space-y-4 border-[#00D9FF]/40"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Title *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingAch.title}
                      onChange={(e) => setEditingAch({ ...editingAch, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Organization *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingAch.organization}
                      onChange={(e) => setEditingAch({ ...editingAch, organization: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Date *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingAch.date}
                      onChange={(e) => setEditingAch({ ...editingAch, date: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Metric Badge</label>
                    <input
                      className={inputClass}
                      value={editingAch.metric || ''}
                      onChange={(e) => setEditingAch({ ...editingAch, metric: e.target.value })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Description *</label>
                    <textarea
                      rows={2}
                      className={inputClass}
                      required
                      value={editingAch.description}
                      onChange={(e) => setEditingAch({ ...editingAch, description: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="submit" disabled={saving} className="btn-neon !py-2 text-xs">
                    <Save className="w-4 h-4" />
                    Save Achievement
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingAch(null)}
                    className="btn-outline-neon !py-2 text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              {achievements.map((a) => (
                <div key={a._id} className="glass-card p-5 flex justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-white">{a.title}</h3>
                    <p className="text-xs text-[#00D9FF]">
                      {a.organization} • {a.date} {a.metric ? `• ${a.metric}` : ''}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditingAch(a)}
                      className="btn-outline-neon !px-3 !py-1.5 text-xs"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCollectionItem('achievements', a._id, 'Achievement')}
                      className="px-3 py-1.5 rounded-xl text-xs bg-rose-500/15 border border-rose-500/30 text-rose-300"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8. TESTIMONIALS TAB */}
        {activeTab === 'testimonials' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-display text-xl font-bold">Testimonials ({testimonials.length})</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingTest({
                    name: '',
                    role: '',
                    company: '',
                    quote: '',
                    rating: 5,
                    avatar: { url: '', publicId: '' },
                    order: testimonials.length + 1,
                  })
                }
                className="btn-neon !py-2 text-xs"
              >
                <Plus className="w-4 h-4" />
                Add Testimonial
              </button>
            </div>

            {editingTest && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveCollectionItem('testimonials', editingTest, setEditingTest, 'Testimonial');
                }}
                className="glass-card p-6 space-y-4 border-[#00D9FF]/40"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Name *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingTest.name}
                      onChange={(e) => setEditingTest({ ...editingTest, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Role *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingTest.role}
                      onChange={(e) => setEditingTest({ ...editingTest, role: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Company *</label>
                    <input
                      className={inputClass}
                      required
                      value={editingTest.company}
                      onChange={(e) => setEditingTest({ ...editingTest, company: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Avatar URL</label>
                    <input
                      className={inputClass}
                      value={editingTest.avatar?.url || ''}
                      onChange={(e) =>
                        setEditingTest({
                          ...editingTest,
                          avatar: { ...editingTest.avatar, url: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Quote *</label>
                    <textarea
                      rows={3}
                      className={inputClass}
                      required
                      value={editingTest.quote}
                      onChange={(e) => setEditingTest({ ...editingTest, quote: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="submit" disabled={saving} className="btn-neon !py-2 text-xs">
                    <Save className="w-4 h-4" />
                    Save Testimonial
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingTest(null)}
                    className="btn-outline-neon !py-2 text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              {testimonials.map((t) => (
                <div key={t._id} className="glass-card p-5 space-y-3">
                  <p className="text-xs text-slate-300 italic">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-xs font-semibold text-[#00D9FF]">
                      {t.name} — {t.company}
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingTest(t)}
                        className="btn-outline-neon !px-3 !py-1.5 text-xs"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCollectionItem('testimonials', t._id, 'Testimonial')}
                        className="px-3 py-1.5 rounded-xl text-xs bg-rose-500/15 border border-rose-500/30 text-rose-300"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 9. SERVICES, STATS & FAQS TAB */}
        {activeTab === 'sections' && (
          <form onSubmit={handleSaveProfile} className="glass-card p-6 sm:p-8 space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-display text-xl font-bold">
                Statistics, Services & FAQs
              </h2>
              <button type="submit" disabled={saving} className="btn-neon !py-2">
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>

            {/* Stats */}
            <div className="space-y-3">
              <h3 className="font-display font-semibold text-[#00D9FF]">Statistics</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {(profile.stats || []).map((st, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#06152B] border border-white/10 space-y-2">
                    <input
                      className={inputClass}
                      placeholder="Label"
                      value={st.label}
                      onChange={(e) => {
                        const next = [...profile.stats];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setProfile({ ...profile, stats: next });
                      }}
                    />
                    <div className="flex gap-2">
                      <input
                        className={inputClass}
                        placeholder="Value"
                        value={st.value}
                        onChange={(e) => {
                          const next = [...profile.stats];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setProfile({ ...profile, stats: next });
                        }}
                      />
                      <input
                        className={inputClass}
                        placeholder="+"
                        value={st.suffix || ''}
                        onChange={(e) => {
                          const next = [...profile.stats];
                          next[idx] = { ...next[idx], suffix: e.target.value };
                          setProfile({ ...profile, stats: next });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-display font-semibold text-[#00D9FF]">FAQs</h3>
                <button
                  type="button"
                  onClick={() =>
                    setProfile({
                      ...profile,
                      faqs: [...(profile.faqs || []), { question: '', answer: '' }],
                    })
                  }
                  className="btn-outline-neon !px-3 !py-1.5 text-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add FAQ
                </button>
              </div>
              <div className="space-y-3">
                {(profile.faqs || []).map((faq, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#06152B] border border-white/10 space-y-2">
                    <div className="flex gap-2">
                      <input
                        className={inputClass}
                        placeholder="Question"
                        value={faq.question}
                        onChange={(e) => {
                          const next = [...profile.faqs];
                          next[idx] = { ...next[idx], question: e.target.value };
                          setProfile({ ...profile, faqs: next });
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = profile.faqs.filter((_, i) => i !== idx);
                          setProfile({ ...profile, faqs: next });
                        }}
                        className="px-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      className={inputClass}
                      placeholder="Answer"
                      value={faq.answer}
                      onChange={(e) => {
                        const next = [...profile.faqs];
                        next[idx] = { ...next[idx], answer: e.target.value };
                        setProfile({ ...profile, faqs: next });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </form>
        )}

        {/* 10. CONTACT MESSAGES TAB */}
        {activeTab === 'messages' && (
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold">
              Contact Messages ({messages.length})
            </h2>
            {messages.length === 0 ? (
              <div className="glass-card p-8 text-center text-slate-400 text-sm">
                No contact messages received yet.
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg._id} className="glass-card p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold text-white">{msg.subject}</h3>
                      <p className="text-xs text-[#00D9FF]">
                        {msg.name} ({msg.email}) •{' '}
                        {new Date(msg.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={msg.status}
                        onChange={async (e) => {
                          await updateContactStatus(msg._id, e.target.value);
                          await loadAll();
                          showToast('success', 'Message status updated.');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#06152B] border border-white/10 text-xs text-white"
                      >
                        <option value="new">New</option>
                        <option value="read">Read</option>
                        <option value="replied">Replied</option>
                      </select>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteContactMessage(msg._id);
                          await loadAll();
                          showToast('success', 'Message deleted.');
                        }}
                        className="p-2 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{msg.message}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
