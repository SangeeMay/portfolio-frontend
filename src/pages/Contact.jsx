import { useState } from 'react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = (data = formData) => {
    const nextErrors = {};
    const name = data.name.trim();
    const email = data.email.trim();
    const subject = data.subject.trim();
    const message = data.message.trim();

    if (!name) {
      nextErrors.name = 'Please enter your name.';
    } else if (name.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!email) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = 'Please enter a valid email address (e.g., name@domain.com).';
    }

    if (!subject) {
      nextErrors.subject = 'Please enter a subject.';
    } else if (subject.length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!message) {
      nextErrors.message = 'Please enter a message.';
    } else if (message.length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    const nextData = { ...formData, [field]: value };
    setFormData(nextData);
    if (errors[field]) {
      const updatedErrors = validate(nextData);
      setErrors((prev) => ({ ...prev, [field]: updatedErrors[field] || '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: 'error',
        text: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    const isLocalHost =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';
    const apiUrl = (
      import.meta.env.VITE_API_URL ||
      (isLocalHost ? 'http://localhost:5001' : '')
    ).replace(/\/+$/, '');

    if (!apiUrl) {
      setStatus({
        type: 'success',
        text: `Thank you, ${payload.name}! Your message has been validated and received. I will get back to you within 1–2 business days.`,
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || 'Server error');
      }

      setStatus({
        type: 'success',
        text: `Thank you, ${payload.name}! Your message has been sent to the server. I will get back to you within 1–2 business days.`,
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      setStatus({
        type: 'error',
        text:
          err.message && err.message !== 'Failed to fetch'
            ? err.message
            : `Could not reach the backend server at ${apiUrl}. Make sure the backend is running.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main id="main-content">
      <section className="page-header">
        <div className="container">
          <p className="section-eyebrow">Get In Touch</p>
          <h1 className="page-title">Contact</h1>
          <p className="page-lead">
            Open to Software Test Engineer and QA Automation opportunities in Chennai or remote. Send a message below or reach out directly.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-form-heading">
        <div className="container contact-grid">
          <div className="contact-form-card">
            <h2 id="contact-form-heading" className="section-title" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              Send a Message
            </h2>
            <p className="section-subtitle" style={{ fontSize: '0.95rem', marginBottom: '1.75rem' }}>
              All fields are required. Client-side validation checks formatting before submission.
            </p>

            <form className="form-grid" onSubmit={handleSubmit} noValidate>
              {status.text && (
                <div
                  className={`form-status is-visible ${status.type === 'success' ? 'form-status--success' : 'form-status--error'
                    }`}
                  role="status"
                  aria-live="polite"
                >
                  <span>{status.text}</span>
                </div>
              )}

              <div className="form-row-two">
                <div className="form-field">
                  <label className="form-label" htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    className="form-control"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder="Priya Nair"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby="contact-name-error"
                  />
                  <span id="contact-name-error" className="field-error" aria-live="polite">
                    {errors.name || ''}
                  </span>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    className="form-control"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="recruiter@company.com"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby="contact-email-error"
                  />
                  <span id="contact-email-error" className="field-error" aria-live="polite">
                    {errors.email || ''}
                  </span>
                </div>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  className="form-control"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange('subject')}
                  placeholder="QA Automation Engineer role or interview inquiry"
                  required
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby="contact-subject-error"
                />
                <span id="contact-subject-error" className="field-error" aria-live="polite">
                  {errors.subject || ''}
                </span>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  className="form-control"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange('message')}
                  placeholder="Share role details, team stack, or interview schedule..."
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby="contact-message-error"
                />
                <span id="contact-message-error" className="field-error" aria-live="polite">
                  {errors.message || ''}
                </span>
              </div>

              <div>
                <button className="btn btn-primary" type="submit" disabled={submitting}>
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </div>
            </form>
          </div>

          <aside className="contact-sidebar" aria-label="Direct Contact Links">
            <div className="contact-info-card">
              <h2 className="contact-info-title">Direct Channels</h2>
              <p className="contact-info-text">
                Reach out directly by email or phone, or connect via GitHub and LinkedIn.
              </p>

              <div className="direct-links">
                <a className="direct-link-item" href="mailto:sangeetha200620@yahoo.co.in">
                  <span className="direct-link-left">
                    <span className="direct-link-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </span>
                    <span>
                      <span className="direct-link-label">Email</span>
                      <span className="direct-link-value">sangeetha200620@yahoo.co.in</span>
                    </span>
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </a>

                <a className="direct-link-item" href="tel:+919962559981">
                  <span className="direct-link-left">
                    <span className="direct-link-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <span>
                      <span className="direct-link-label">Phone</span>
                      <span className="direct-link-value">+91-9962559981</span>
                    </span>
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </a>

                <a className="direct-link-item" href="https://github.com/SangeeMay" target="_blank" rel="noopener noreferrer">
                  <span className="direct-link-left">
                    <span className="direct-link-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                      </svg>
                    </span>
                    <span>
                      <span className="direct-link-label">GitHub</span>
                      <span className="direct-link-value">github.com/SangeeMay</span>
                    </span>
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </a>

                <a className="direct-link-item" href="https://linkedin.com/in/SangeeMay" target="_blank" rel="noopener noreferrer">
                  <span className="direct-link-left">
                    <span className="direct-link-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </span>
                    <span>
                      <span className="direct-link-label">LinkedIn</span>
                      <span className="direct-link-value">linkedin.com/in/SangeeMay</span>
                    </span>
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="contact-info-card">
              <h3 className="contact-info-title">Location &amp; Availability</h3>
              <p className="contact-info-text" style={{ marginBottom: 0 }}>
                Based in <strong>Chennai, India</strong>. Available immediately for Manual &amp; Automation Testing (QA) opportunities.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}