import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  Video,
  PlusCircle,
  Film,
  Sparkles,
  CheckCircle,
  Trash2,
  Lock,
  LogOut,
} from 'lucide-react';
import {
  collection,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { db, auth, storage } from '../firebase/firebaseConfig';
import { INITIAL_PROJECTS } from '../data/portfolioData';
import './ProjectsSection.css';

const OWNER_EMAIL = 'izharshams173@gmail.com';

const isFirebaseConfigured = () => {
  const apiKey = db?.app?.options?.apiKey || '';
  return apiKey && !apiKey.startsWith('YOUR_');
};

const ProjectsSection = () => {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('izhar_portfolio_projects');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_PROJECTS;
      }
    }
    return INITIAL_PROJECTS;
  });

  const [user, setUser] = useState(null);
  const [ownerPanelOpen, setOwnerPanelOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState(OWNER_EMAIL);
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Web Application');
  const [newUrl, setNewUrl] = useState('');
  const [newLine1, setNewLine1] = useState('');
  const [newLine2, setNewLine2] = useState('');
  const [newLine3, setNewLine3] = useState('');
  const [newTags, setNewTags] = useState('React, CSS3, Responsive');
  const [newVideoFile, setNewVideoFile] = useState(null);
  const [newVideoPreview, setNewVideoPreview] = useState('');

  const isOwner = Boolean(
    user && user.email?.toLowerCase() === OWNER_EMAIL.toLowerCase()
  );

  useEffect(() => {
    if (!isFirebaseConfigured()) return;
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      localStorage.setItem('izhar_portfolio_projects', JSON.stringify(projects));
      return;
    }

    const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const unsubDocs = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const list = snapshot.docs.map((d) => ({
            id: d.id,
            ...d.data(),
            description: Array.isArray(d.data().description)
              ? d.data().description
              : [],
            tags: Array.isArray(d.data().tags) ? d.data().tags : [],
          }));
          setProjects(list);
        }
      },
      (err) => {
        console.warn('Projects Firestore listener fallback:', err);
      }
    );

    return () => unsubDocs();
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      localStorage.setItem('izhar_portfolio_projects', JSON.stringify(projects));
    }
  }, [projects]);

  const uploadVideoToStorage = async (file) => {
    if (!file) return '';
    if (!isFirebaseConfigured()) {
      return URL.createObjectURL(file);
    }
    const storageRef = ref(storage, `project-videos/${Date.now()}-${file.name}`);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  const handleOwnerLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      await signInWithEmailAndPassword(auth, loginEmail.trim(), loginPassword);
      setLoginPassword('');
      setOwnerPanelOpen(false);
    } catch {
      setAuthError(
        'Sign-in failed. Firebase Console mein Email/Password Auth enable karein for ' +
          OWNER_EMAIL
      );
    }
  };

  const handleOwnerLogout = async () => {
    await signOut(auth);
    setShowAddForm(false);
  };

  const handleCardVideoUpload = async (projectId, e) => {
    if (!isOwner) return;
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const videoUrl = await uploadVideoToStorage(file);
      setProjects((prev) =>
        prev.map((proj) =>
          proj.id === projectId ? { ...proj, videoSrc: videoUrl } : proj
        )
      );

      if (isFirebaseConfigured()) {
        await updateDoc(doc(db, 'projects', projectId), {
          videoSrc: videoUrl,
        });
      }
    } catch (err) {
      console.error('Video upload error:', err);
    } finally {
      setUploading(false);
    }
  };

  const handleNewFormVideo = (e) => {
    if (!isOwner) return;
    const file = e.target.files?.[0];
    if (!file) return;
    setNewVideoFile(file);
    setNewVideoPreview(URL.createObjectURL(file));
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    if (!isOwner || !newTitle.trim() || !newUrl.trim() || uploading) return;

    setUploading(true);
    try {
      const finalVideoUrl = newVideoFile
        ? await uploadVideoToStorage(newVideoFile)
        : '';

      const lines = [newLine1, newLine2, newLine3]
        .map((l) => l.trim())
        .filter(Boolean);

      const payload = {
        title: newTitle.trim(),
        category: newCategory.trim() || 'Web Project',
        liveUrl: newUrl.startsWith('http')
          ? newUrl.trim()
          : `https://${newUrl.trim()}`,
        videoSrc: finalVideoUrl,
        description:
          lines.length > 0
            ? lines
            : [
                'Custom web solution crafted with clean, responsive UI and fast performance.',
                'Built to solve real user workflows with intuitive navigation.',
                'Benefit: Ready for mobile and desktop visitors with smooth animations.',
              ],
        tags: newTags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      };

      if (isFirebaseConfigured()) {
        await addDoc(collection(db, 'projects'), {
          ...payload,
          createdAt: serverTimestamp(),
        });
      } else {
        setProjects((prev) => [{ id: `proj-${Date.now()}`, ...payload }, ...prev]);
      }

      setNewTitle('');
      setNewUrl('');
      setNewLine1('');
      setNewLine2('');
      setNewLine3('');
      setNewVideoFile(null);
      setNewVideoPreview('');
      setShowAddForm(false);
    } catch (err) {
      console.error('Error saving project:', err);
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveProject = async (id) => {
    if (!isOwner) return;
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (isFirebaseConfigured()) {
      try {
        await deleteDoc(doc(db, 'projects', id));
      } catch (err) {
        console.warn('Could not delete from Firestore:', err);
      }
    }
  };

  return (
    <section id="projects" className="section projects-section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Live Portfolio &amp; Demos</span>
          <h2 className="section-title">
            Featured Projects &amp; <span>Auto-Loop Video</span> Previews
          </h2>
          <p className="section-subtitle">
            Explore live deployed links with clear 3-line project breakdowns and
            continuous auto-playing video previews.
          </p>

          <div className="projects-toolbar">
            {isOwner ? (
              <div className="owner-controls-bar">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowAddForm((prev) => !prev)}
                >
                  <PlusCircle size={18} />
                  <span>
                    {showAddForm ? 'Close Add Project Panel' : 'Add New Project + Video'}
                  </span>
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={handleOwnerLogout}
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn-outline owner-lock-btn"
                onClick={() => setOwnerPanelOpen((prev) => !prev)}
              >
                <Lock size={16} />
                <span>{ownerPanelOpen ? 'Close Owner Login' : 'Owner Upload Access'}</span>
              </button>
            )}
          </div>
        </div>

        {!isOwner && ownerPanelOpen && (
          <form className="owner-login-card" onSubmit={handleOwnerLogin}>
            <h3>Owner Login (Only Izhar Can Upload / Edit Projects)</h3>
            <p className="owner-login-hint">
              Clients and visitors can view all projects and loop videos freely, while
              uploading or removing projects is restricted to the portfolio owner.
            </p>
            <div className="owner-login-grid">
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Owner Email"
                required
              />
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Firebase Password"
                required
              />
              <button type="submit" className="btn-gold">
                <span>Unlock Upload</span>
              </button>
            </div>
            {authError && <p className="owner-auth-error">{authError}</p>}
          </form>
        )}

        {isOwner && showAddForm && (
          <form className="add-project-card" onSubmit={handleAddProject}>
            <h3>Add a New Project Link &amp; Auto-Loop Video</h3>
            <div className="add-project-grid">
              <input
                type="text"
                placeholder="Project Title (e.g. E-Commerce Store)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Category (e.g. Full-Stack MERN)"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
              />
              <input
                type="url"
                placeholder="Live Project Link (https://...)"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Tech Tags (comma separated: React, Node, API)"
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
              />
            </div>

            <div className="add-project-lines">
              <input
                type="text"
                placeholder="Line 1: What this project does..."
                value={newLine1}
                onChange={(e) => setNewLine1(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Line 2: Key features included..."
                value={newLine2}
                onChange={(e) => setNewLine2(e.target.value)}
              />
              <input
                type="text"
                placeholder="Line 3: Main benefit for the client/business..."
                value={newLine3}
                onChange={(e) => setNewLine3(e.target.value)}
              />
            </div>

            <div className="add-project-footer">
              <label className="video-file-picker">
                <Video size={17} />
                <span>
                  {newVideoPreview
                    ? 'Loop Video Selected ✓'
                    : 'Select Project Loop Video (.mp4)'}
                </span>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleNewFormVideo}
                  hidden
                />
              </label>

              <button type="submit" className="btn-gold" disabled={uploading}>
                <Sparkles size={17} />
                <span>{uploading ? 'Uploading...' : 'Publish Project Card'}</span>
              </button>
            </div>
          </form>
        )}

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-media-box">
                {project.videoSrc ? (
                  <video
                    src={project.videoSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="project-loop-video"
                  />
                ) : (
                  <div className="video-placeholder">
                    <Film size={34} />
                    <strong>Auto-Loop Video Preview Slot</strong>
                    <span>Continuous loop demo video for this project</span>
                  </div>
                )}

                <span className="project-cat-badge">{project.category}</span>

                {isOwner && (
                  <label className="upload-video-overlay">
                    <Video size={15} />
                    <span>
                      {uploading
                        ? 'Uploading...'
                        : project.videoSrc
                        ? 'Replace Loop Video'
                        : 'Upload Loop Video'}
                    </span>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => handleCardVideoUpload(project.id, e)}
                      hidden
                    />
                  </label>
                )}
              </div>

              <div className="project-body">
                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  {isOwner && (
                    <button
                      type="button"
                      className="icon-delete-btn"
                      title="Remove Project"
                      onClick={() => handleRemoveProject(project.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                <ul className="project-summary-list">
                  {project.description.map((line, index) => (
                    <li key={index}>
                      <CheckCircle size={15} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold project-live-btn"
                  >
                    <span>View Live Project</span>
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
