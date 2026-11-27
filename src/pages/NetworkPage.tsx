import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Search, ShieldCheck, Users } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import {
  DEMO_COMMUNITIES,
  DEMO_EVENTS,
  PROFESSIONAL_CATEGORIES,
} from '../data/demoData';
import {
  MentorProfile,
  PageRoute,
  PublicPeerProfile,
} from '../types';

interface NetworkPageProps {
  peers: PublicPeerProfile[];
  mentors: MentorProfile[];
  joinedCommunityIds: string[];
  registeredEventIds: string[];
  onToggleCommunity: (id: string, name: string) => void;
  onToggleEvent: (id: string, title: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type NetworkTab = 'professionals' | 'mentors' | 'communities' | 'events';

export const NetworkPage: React.FC<NetworkPageProps> = ({
  peers,
  mentors,
  joinedCommunityIds,
  registeredEventIds,
  onToggleCommunity,
  onToggleEvent,
  onNavigate,
}) => {
  const [tab, setTab] = useState<NetworkTab>('professionals');
  const [category, setCategory] = useState<string>('All');
  const [search, setSearch] = useState('');

  const q = search.trim().toLowerCase();

  const filteredPeers = useMemo(() => {
    return peers.filter((p) => {
      if (category !== 'All' && p.field !== category) return false;
      if (q) {
        const text = `${p.displayName} ${p.headline} ${p.cityRegion} ${p.skills.join(' ')} ${p.bio}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [peers, category, q]);

  const filteredMentors = useMemo(() => {
    return mentors.filter((m) => {
      if (category !== 'All' && m.field !== category) return false;
      if (q) {
        const text = `${m.name} ${m.role} ${m.organization} ${m.skills.join(' ')} ${m.bio}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [mentors, category, q]);

  const filteredCommunities = useMemo(() => {
    return DEMO_COMMUNITIES.filter((c) => {
      if (category !== 'All' && c.category !== category) return false;
      if (q) {
        const text = `${c.name} ${c.category} ${c.description}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [category, q]);

  const filteredEvents = useMemo(() => {
    return DEMO_EVENTS.filter((e) => {
      if (category !== 'All' && e.category !== category) return false;
      if (q) {
        const text = `${e.title} ${e.host} ${e.category} ${e.description}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [category, q]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div>
        <p className="text-xs font-semibold text-[#0F766E]">
          Professional Network · Demonstration Directory
        </p>
        <h1 className="font-display mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
          Communities, Peers & Career Events
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-[#243B53]">
          Discover fellow skilled professionals, industry mentors, peer circles, and career
          development sessions across eight core sectors.
        </p>
      </div>

      {/* Privacy Notice */}
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-[#243B53] sm:text-sm">
          <strong className="text-[#102A43]">Privacy Safeguard:</strong> Public directory cards
          display only professional skills, languages, city/region, and career focus. Private
          contact emails and sensitive legal records are never exposed.
        </p>
      </div>

      {/* Interactive Category & Tab Controls */}
      <div className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1 rounded-lg bg-[#F5F8FA] p-1">
            {(
              [
                { id: 'professionals', label: 'Skilled Professionals' },
                { id: 'mentors', label: 'Mentors' },
                { id: 'communities', label: 'Communities' },
                { id: 'events', label: 'Events & Sessions' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  tab === item.id
                    ? 'bg-white text-[#102A43] shadow-xs'
                    : 'text-slate-600 hover:text-[#102A43]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search network directory"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skills, sector, or topic..."
              className="min-h-[42px] w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm text-[#102A43]"
            />
          </div>
        </div>

        {/* 8 Required Sector Categories */}
        <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={() => setCategory('All')}
            className={`min-h-[34px] rounded-lg border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
              category === 'All'
                ? 'border-[#102A43] bg-[#102A43] text-white'
                : 'border-slate-200 bg-white text-[#243B53] hover:bg-slate-50'
            }`}
          >
            All Categories
          </button>
          {PROFESSIONAL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`min-h-[34px] rounded-lg border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                category === cat
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-slate-200 bg-white text-[#243B53] hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {tab === 'professionals' && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredPeers.length === 0 ? (
              <EmptyState onReset={() => { setCategory('All'); setSearch(''); }} />
            ) : (
              filteredPeers.map((peer) => (
                <article
                  key={peer.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {peer.field} · {peer.cityRegion}
                    </p>
                    <h2 className="font-display mt-1 text-lg font-bold text-[#102A43]">
                      {peer.displayName}
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-[#0F766E]">{peer.headline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#243B53]">{peer.bio}</p>
                    <p className="mt-3 text-xs text-slate-600">
                      <strong className="text-[#102A43]">Skills:</strong> {peer.skills.join(' · ')}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      <strong className="text-[#102A43]">Languages:</strong>{' '}
                      {peer.languages.join(', ')}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                    Interests: {peer.careerInterests.join(' · ')}
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {tab === 'mentors' && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredMentors.length === 0 ? (
              <EmptyState onReset={() => { setCategory('All'); setSearch(''); }} />
            ) : (
              filteredMentors.map((mentor) => (
                <article
                  key={mentor.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <ResilientImage
                        src={mentor.avatarUrl}
                        alt={mentor.name}
                        fallbackTitle={mentor.name}
                        className="h-12 w-12 shrink-0 rounded-xl border border-slate-200 object-cover"
                      />
                      <div>
                        <h2 className="font-display text-base font-bold text-[#102A43]">
                          {mentor.name}
                        </h2>
                        <p className="text-xs font-medium text-[#0F766E]">{mentor.role}</p>
                        <p className="text-xs text-slate-500">
                          {mentor.field} · {mentor.experienceYears} yrs
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#243B53]">{mentor.bio}</p>
                    <p className="mt-3 text-xs text-slate-600">
                      Skills: {mentor.skills.join(' · ')}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('mentors')}
                      className="min-h-[40px] w-full rounded-lg bg-[#102A43] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1E3A5F]"
                    >
                      Open in Mentorship Directory
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {tab === 'communities' && (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredCommunities.length === 0 ? (
              <EmptyState onReset={() => { setCategory('All'); setSearch(''); }} />
            ) : (
              filteredCommunities.map((comm) => {
                const joined = joinedCommunityIds.includes(comm.id);
                return (
                  <article
                    key={comm.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
                  >
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        {comm.category} · {comm.memberCount} demo members · {comm.cadence}
                      </p>
                      <h2 className="font-display mt-1 text-lg font-bold text-[#102A43]">
                        {comm.name}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#243B53]">
                        {comm.description}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                        <Users className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                        Peer-led practice circle
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleCommunity(comm.id, comm.name)}
                        className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          joined
                            ? 'border border-[#0F766E]/30 bg-[#0F766E]/10 text-[#0F766E]'
                            : 'bg-[#0F766E] text-white hover:bg-[#0D655E]'
                        }`}
                      >
                        {joined ? 'Joined (Demo)' : 'Join Community'}
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}

        {tab === 'events' && (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredEvents.length === 0 ? (
              <EmptyState onReset={() => { setCategory('All'); setSearch(''); }} />
            ) : (
              filteredEvents.map((evt) => {
                const registered = registeredEventIds.includes(evt.id);
                return (
                  <article
                    key={evt.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
                  >
                    <div>
                      <p className="font-mono-tabular text-xs font-medium text-slate-500">
                        {evt.category} · {evt.format} · {evt.dateLabel}
                      </p>
                      <h2 className="font-display mt-1 text-lg font-bold text-[#102A43]">
                        {evt.title}
                      </h2>
                      <p className="mt-1 text-xs font-medium text-[#0F766E]">Hosted by {evt.host}</p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#243B53]">
                        {evt.description}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                        <Calendar className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                        Career development session
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleEvent(evt.id, evt.title)}
                        className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          registered
                            ? 'border border-[#0F766E]/30 bg-[#0F766E]/10 text-[#0F766E]'
                            : 'bg-[#102A43] text-white hover:bg-[#1E3A5F]'
                        }`}
                      >
                        {registered && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>{registered ? 'RSVP Saved (Demo)' : 'RSVP to Session'}</span>
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const EmptyState: React.FC<{ onReset: () => void }> = ({ onReset }) => (
  <div className="col-span-full rounded-xl border border-slate-200 bg-white p-10 text-center">
    <p className="font-display text-lg font-bold text-[#102A43]">No network entries found</p>
    <p className="mt-1 text-sm text-slate-600">
      Try selecting All Categories or clearing your search query.
    </p>
    <button
      type="button"
      onClick={onReset}
      className="mt-4 min-h-[40px] rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D655E]"
    >
      Show All Entries
    </button>
  </div>
);
