import React, { useState } from 'react';

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialState: FormState = { name: '', email: '', subject: '', message: '' };

const ContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>(initialState);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const errors = {
    name: !form.name ? 'Name is required' : undefined,
    email: !form.email
      ? 'Email is required'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      ? 'Enter a valid email'
      : undefined,
    subject: !form.subject ? 'Subject is required' : undefined,
    message: !form.message ? 'Message is required' : undefined,
  } as const;

  const hasErrors = Object.values(errors).some(Boolean);

  function handleChange<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    if (hasErrors) return;
    // Mock submit
    setSubmitted(true);
    setForm(initialState);
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-light-text dark:text-dark-text text-center mb-8">
          Contact Us
        </h1>

        {submitted && (
          <div className="mb-6 p-4 rounded-md bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300">
            Your message has been sent. We will get back to you soon.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-6 bg-white dark:bg-black rounded-2xl p-6 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-light-text dark:text-dark-text">Name</label>
              <input
                className={`input w-full ${touched.name && errors.name ? 'input-error' : ''}`}
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                onBlur={() => setTouched(t => ({ ...t, name: true }))}
                placeholder="Your full name"
              />
              {touched.name && errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-light-text dark:text-dark-text">Email</label>
              <input
                type="email"
                className={`input w-full ${touched.email && errors.email ? 'input-error' : ''}`}
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onBlur={() => setTouched(t => ({ ...t, email: true }))}
                placeholder="you@example.com"
              />
              {touched.email && errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-light-text dark:text-dark-text">Subject</label>
            <input
              className={`input w-full ${touched.subject && errors.subject ? 'input-error' : ''}`}
              value={form.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              onBlur={() => setTouched(t => ({ ...t, subject: true }))}
              placeholder="How can we help?"
            />
            {touched.subject && errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-light-text dark:text-dark-text">Message</label>
            <textarea
              rows={6}
              className={`input w-full ${touched.message && errors.message ? 'input-error' : ''}`}
              value={form.message}
              onChange={(e) => handleChange('message', e.target.value)}
              onBlur={() => setTouched(t => ({ ...t, message: true }))}
              placeholder="Write your message here..."
            />
            {touched.message && errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">We typically respond within 1-2 business days.</p>
            <button type="submit" className="btn-primary px-6 py-3" disabled={hasErrors && Object.keys(touched).length > 0}>
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
