import React, { useState } from 'react';
import { CheckCircle2, Mail, ShieldCheck, FileText } from 'lucide-react';
import { PageRoute } from '../types';

interface LegalPageProps {
  activeSection: 'privacy' | 'terms' | 'contact';
  onNavigate: (route: PageRoute) => void;
  onNotify: (message: string, type?: 'success' | 'info' | 'error') => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({
  activeSection,
  onNavigate,
  onNotify,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Prototype Feedback');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 15) {
      setError('Please enter a message of at least 15 characters.');
      return;
    }
    setError('');
    setSubmitted(true);
    onNotify('Demo feedback recorded locally. No external email was sent in this prototype.', 'info');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-1 w-fit">
        {(
          [
            { id: 'privacy', label: 'Privacy Policy', icon: ShieldCheck },
            { id: 'terms', label: 'Terms of Use', icon: FileText },
            { id: 'contact', label: 'Contact & Feedback', icon: Mail },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                active ? 'bg-[#102A43] text-white' : 'text-[#243B53] hover:bg-slate-50'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeSection === 'privacy' && (
        <article className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h1 className="font-display text-2xl font-bold text-[#102A43]">
            Privacy Notice & Data Protection Principles
          </h1>
          <p className="text-sm leading-relaxed text-[#243B53]">
            Refugee Talent Bridge is built around privacy-by-design to protect displaced
            professionals and vulnerable individuals exploring career opportunities.
          </p>

          <section className="space-y-2 border-t border-slate-100 pt-4">
            <h2 className="font-display text-base font-bold text-[#102A43]">
              1. Minimal Professional Data Only
            </h2>
            <p className="text-sm leading-relaxed text-[#243B53]">
              This platform collects only information relevant to professional networking and skills
              matching—such as skills, languages, professional field, education, work history, and
              portfolio projects. We never ask for refugee identity numbers, asylum records,
              immigration papers, passports, or sensitive legal documents.
            </p>
          </section>

          <section className="space-y-2 border-t border-slate-100 pt-4">
            <h2 className="font-display text-base font-bold text-[#102A43]">
              2. Private Contact Information & No Passwords
            </h2>
            <p className="text-sm leading-relaxed text-[#243B53]">
              Private email addresses are never displayed on public network cards. Because this is
              a static frontend prototype, it does not create production user accounts and never
              stores passwords or secret credentials in LocalStorage.
            </p>
          </section>

          <section className="space-y-2 border-t border-slate-100 pt-4">
            <h2 className="font-display text-base font-bold text-[#102A43]">
              3. LocalStorage Demonstration Persistence
            </h2>
            <p className="text-sm leading-relaxed text-[#243B53]">
              Any edits you make to your profile, saved opportunities, mentorship requests, or
              admin demonstration listings are stored solely inside your own browser&apos;s{' '}
              <code>localStorage</code>. Nothing is transmitted to an external server or third-party
              database. You can reset all stored data at any time from the Admin Demo page.
            </p>
          </section>

          <section className="space-y-2 border-t border-slate-100 pt-4">
            <h2 className="font-display text-base font-bold text-[#102A43]">
              4. Ethical Matching Guarantee
            </h2>
            <p className="text-sm leading-relaxed text-[#243B53]">
              Skill recommendations compare only professional skills, industry field, languages, and
              stated career goals. Nationality, refugee status, ethnicity, and religion are never
              used for matching or ranking.
            </p>
          </section>
        </article>
      )}

      {activeSection === 'terms' && (
        <article className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h1 className="font-display text-2xl font-bold text-[#102A43]">
            Terms of Use & Independent Verification Disclaimer
          </h1>

          <section className="space-y-2">
            <h2 className="font-display text-base font-bold text-[#102A43]">
              1. Prototype Scope
            </h2>
            <p className="text-sm leading-relaxed text-[#243B53]">
              Refugee Talent Bridge is an independent hackathon prototype created in alignment with
              the ILO Mini-Hackathon Track 3 theme (Local Experience & Professional Networks). It is
              not an official ILO platform and does not imply ILO endorsement or partnership.
            </p>
          </section>

          <section className="space-y-2 border-t border-slate-100 pt-4">
            <h2 className="font-display text-base font-bold text-[#102A43]">
              2. Demonstration Data & Simulated Workflows
            </h2>
            <p className="text-sm leading-relaxed text-[#243B53]">
              All preloaded mentor profiles, opportunity listings, community groups, events,
              testimonials, and pilot targets are illustrative demonstration content. Submitting a
              mentorship request or application inside this prototype does not establish contact
              with a real employer or real mentor.
            </p>
          </section>

          <section className="space-y-2 border-t border-slate-100 pt-4">
            <h2 className="font-display text-base font-bold text-[#102A43]">
              3. Independent Verification Requirement
            </h2>
            <p className="text-sm leading-relaxed text-[#243B53]">
              When this architecture is adapted for live cohorts, all job listings, organizations,
              external links, and mentor identities must be independently verified by authorized
              administrators and users before sharing personal contact details or entering work
              arrangements.
            </p>
          </section>
        </article>
      )}

      {activeSection === 'contact' && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h1 className="font-display text-2xl font-bold text-[#102A43]">
            Contact & Prototype Feedback
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#243B53]">
            Share feedback on this Track 3 prototype, suggest partnership ideas, or report usability
            issues. Note: in this static frontend version, form submissions are confirmed locally in
            the browser without sending external emails.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-[#0F766E]/30 bg-[#F5F8FA] p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0F766E]" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-base font-bold text-[#102A43]">
                    Thank you, {name}
                  </h2>
                  <p className="mt-1 text-sm text-[#243B53]">
                    Your demonstration note regarding <strong>{topic}</strong> has been recorded in
                    this session.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="mt-4 min-h-[40px] rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contactName" className="block text-sm font-medium text-[#102A43]">
                    Your Name *
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contactEmail" className="block text-sm font-medium text-[#102A43]">
                    Email Address *
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contactTopic" className="block text-sm font-medium text-[#102A43]">
                  Topic
                </label>
                <select
                  id="contactTopic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm"
                >
                  <option>General Prototype Feedback</option>
                  <option>Mentor Onboarding Inquiry</option>
                  <option>Employer Placement Partnership</option>
                  <option>Accessibility or Privacy Question</option>
                </select>
              </div>

              <div>
                <label htmlFor="contactMsg" className="block text-sm font-medium text-[#102A43]">
                  Message *
                </label>
                <textarea
                  id="contactMsg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              {error && <p className="text-xs font-medium text-red-700">{error}</p>}

              <button
                type="submit"
                className="min-h-[44px] rounded-lg bg-[#0F766E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0D655E]"
              >
                Submit Demo Note
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
