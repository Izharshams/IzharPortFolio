import React, { useState, useEffect } from 'react';
import { Send, Trash2, Mail, MessageSquareQuote } from 'lucide-react';
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { INITIAL_FEEDBACKS } from '../data/portfolioData';
import './FeedbackSection.css';

const isFirebaseConfigured = () => {
  const apiKey = db?.app?.options?.apiKey || '';
  return apiKey && !apiKey.startsWith('YOUR_');
};

const FeedbackSection = () => {
  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = localStorage.getItem('izhar_portfolio_feedbacks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_FEEDBACKS;
      }
    }
    return INITIAL_FEEDBACKS;
  });

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      localStorage.setItem('izhar_portfolio_feedbacks', JSON.stringify(feedbacks));
      return;
    }

    const q = query(collection(db, 'feedbacks'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs = snapshot.docs.map((d) => {
          const data = d.data();
          const formattedDate = data.createdAt?.toDate
            ? data.createdAt.toDate().toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric',
              })
            : data.date || 'Just now';
          return {
            id: d.id,
            email: data.email || '',
            message: data.message || '',
            date: formattedDate,
          };
        });
        setFeedbacks(docs);
      },
      (err) => {
        console.warn('Firestore snapshot error, using local cache:', err);
      }
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      localStorage.setItem('izhar_portfolio_feedbacks', JSON.stringify(feedbacks));
    }
  }, [feedbacks]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !message.trim() || submitting) return;

    const cleanEmail = email.trim();
    const cleanMsg = message.trim();
    const dateLabel = new Date().toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });

    setSubmitting(true);
    try {
      if (isFirebaseConfigured()) {
        await addDoc(collection(db, 'feedbacks'), {
          email: cleanEmail,
          message: cleanMsg,
          date: dateLabel,
          createdAt: serverTimestamp(),
        });
      } else {
        const newEntry = {
          id: `fb-${Date.now()}`,
          email: cleanEmail,
          message: cleanMsg,
          date: dateLabel,
        };
        setFeedbacks((prev) => [newEntry, ...prev]);
      }

      setEmail('');
      setMessage('');
      setStatusMsg('Thank you! Your feedback has been published.');
      setTimeout(() => setStatusMsg(''), 3500);
    } catch (err) {
      console.error('Error adding feedback:', err);
      setStatusMsg('Could not publish feedback. Please check Firebase rules/config.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      if (isFirebaseConfigured()) {
        await deleteDoc(doc(db, 'feedbacks', id));
      } else {
        setFeedbacks((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err) {
      console.error('Error deleting feedback:', err);
    }
  };

  return (
    <section id="feedback" className="section feedback-section reveal">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Client &amp; Visitor Feedback</span>
          <h2 className="section-title">
            Leave Your <span>Feedback</span> &amp; Thoughts
          </h2>
          <p className="section-subtitle">
            Enter your email address and leave a quick message below. Published
            feedbacks are visible to visitors and can be deleted anytime.
          </p>
        </div>

        <div className="feedback-layout">
          <form className="feedback-form-card" onSubmit={handleSubmit}>
            <h3>Post a Feedback Message</h3>

            <div className="form-group">
              <label htmlFor="fb-email">Your Email Address</label>
              <div className="input-with-icon">
                <Mail size={17} />
                <input
                  id="fb-email"
                  type="email"
                  placeholder="client@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="fb-message">Your Feedback Message</label>
              <textarea
                id="fb-message"
                rows="4"
                placeholder="Write your review, suggestion, or message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-gold feedback-submit-btn"
              disabled={submitting}
            >
              <Send size={17} />
              <span>{submitting ? 'Publishing...' : 'Submit Feedback'}</span>
            </button>

            {statusMsg && <p className="feedback-success-note">{statusMsg}</p>}
          </form>

          <div className="feedback-list-wrap">
            <div className="feedback-list-header">
              <MessageSquareQuote size={20} />
              <h3>Recent Feedback ({feedbacks.length})</h3>
            </div>

            {feedbacks.length === 0 ? (
              <div className="feedback-empty">
                No feedback messages yet. Be the first to leave one!
              </div>
            ) : (
              <div className="feedback-cards">
                {feedbacks.map((item) => (
                  <div key={item.id} className="feedback-item-card">
                    <div className="feedback-item-top">
                      <div>
                        <strong>{item.email}</strong>
                        <span>{item.date}</span>
                      </div>

                      <button
                        type="button"
                        className="delete-fb-btn"
                        title="Delete Feedback"
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash2 size={16} />
                        <span>Delete</span>
                      </button>
                    </div>

                    <p className="feedback-item-msg">{item.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeedbackSection;
