# Refugee Talent Bridge

**Tagline:** Your Skills Deserve an Opportunity.

> **Disclaimer:** Refugee Talent Bridge is an independent hackathon prototype developed in alignment with the ILO Mini-Hackathon Track 3 theme (*Local Experience & Professional Networks*). It is not an official ILO platform and does not imply ILO endorsement. All preloaded mentor profiles, opportunities, impact figures, and testimonials are clearly labeled illustrative demonstration data.

---

## 1. Problem Statement

Millions of skilled refugees and displaced professionals hold university degrees, technical certifications, and years of specialized work experience. Yet when entering new local or international labor markets, they frequently encounter structural barriers—often referred to as *"brain waste"* or underemployment:

- Lack of recognized local work experience and local employer references.
- Limited access to professional networks, industry mentors, and hiring communities.
- Difficulty translating prior international projects into locally legible portfolios.

## 2. Solution

**Refugee Talent Bridge** is a mobile-first, privacy-by-design career bridge platform that helps displaced professionals connect with industry mentors, discover practical experience placements (internships, fellowships, returnships, short-term projects, and remote roles), build verifiable project portfolios, and participate in professional industry networks.

## 3. Target Users

1. **Skilled Refugees & Displaced Professionals** — Create skill-centered profiles, build portfolios, request mentorship, and apply to experience-building placements without exposing sensitive legal or identity documents.
2. **Professional Mentors & Industry Experts** — Offer structured career guidance, portfolio reviews, and local industry context.
3. **Employers & Recruitment Partners** — Publish internships, fellowships, returnships, and skills-based projects.
4. **Platform Administrators (Demo Mode)** — Curate demonstration opportunities, mentor listings, and review request workflows.

## 4. Track 3 Focus & SDGs Supported

- **Track 3 Focus:** *Local Experience & Professional Networks* — Bridging the gap between existing professional capability and local market access through mentorship, skills-based placements, and community ties.
- **SDG 8 — Decent Work and Economic Growth:** Expanding access to fair, skills-aligned career pathways and productive employment.
- **SDG 10 — Reduced Inequalities:** Reducing structural barriers to labor market inclusion through transparent, skills-first matching.
- **SDG 17 — Partnerships for the Goals:** Fostering collaboration between displaced talent, mentors, civic organizations, and hiring partners.

## 5. Main Features

- **Home Page:** Value proposition, 3-step workflow, featured opportunities, featured mentors, clearly labeled illustrative statistics, SDG alignment, and sample testimonials.
- **Talent Registration & Profile:** Full form validation, dynamic skills/languages/interests editors, education and work experience entries, portfolio links, and privacy-by-design protections (no passports, immigration records, or sensitive legal documents requested).
- **Skill-Based Matching Engine:** Matches candidates with mentors and opportunities using strictly professional criteria (skills, industry field, career interests, and goals)—never nationality, refugee status, ethnicity, or religion—with plain-language match explanations.
- **Mentorship Directory & Requests:** Multi-facet filtering (field, skills, language, experience) and working mentorship request workflow stored in LocalStorage.
- **Opportunities Directory:** Search and filter across internships, fellowships, returnships, short-term projects, volunteering, remote work, and skills-based placements, with saved bookmarks and verified-only external application links.
- **Professional Network:** Searchable directory of professionals, mentors, industry communities, and career development events across 8 sectors (Technology, Healthcare, Education, Business, Engineering, Finance, Agriculture, Social Development).
- **Portfolio Builder & Preview:** Add, edit, and delete portfolio projects and certificates with live professional preview.
- **User Dashboard:** Profile completion percentage, matched mentors, recommended opportunities, mentorship request tracking, saved opportunities, and recent activity feed.
- **Admin Dashboard (Demo):** Manage opportunities, mentor profiles, talent profiles (with private contact info masked), mentorship requests, and Reset Demo Data control.
- **About, Impact, Privacy & Terms:** Transparent impact indicator framework, privacy notice, terms of use, and independent verification guidance.

## 6. Technologies Used

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4**
- **Lucide React** icons
- **Browser LocalStorage** for client-side demonstration persistence (no paid database or API key required)

## 7. Project Structure

```text
├── index.html
├── metadata.json
├── netlify.toml
├── package.json
├── README.md
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── types/
    │   └── index.ts
    ├── data/
    │   └── demoData.ts
    ├── utils/
    │   ├── matching.ts
    │   └── storage.ts
    ├── hooks/
    │   └── useBridgeData.ts
    ├── components/
    │   ├── ConfirmModal.tsx
    │   ├── Layout.tsx
    │   ├── ResilientImage.tsx
    │   └── Toast.tsx
    └── pages/
        ├── AboutImpactPage.tsx
        ├── AdminPage.tsx
        ├── DashboardPage.tsx
        ├── HomePage.tsx
        ├── LegalPage.tsx
        ├── MentorshipPage.tsx
        ├── NetworkPage.tsx
        ├── OpportunitiesPage.tsx
        ├── PortfolioPage.tsx
        └── ProfilePage.tsx
```

## 8. How to Install and Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the local development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

## 9. How to Build

Generate the production bundle in `dist/`:

```bash
npm run build
```

You can preview the production build locally with:

```bash
npm run preview
```

## 10. How to Deploy on Netlify

1. Push this repository to **GitHub**.
2. Log in to **Netlify** and select **Add new site → Import an existing project**.
3. Connect your GitHub repository. Netlify will automatically read `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **SPA Routing:** All routes redirect to `/index.html` with status `200` so refreshing any page works seamlessly.
4. Click **Deploy site**. No environment variables or API keys are required.

## 11. Current Prototype Limitations

- Data is persisted solely in the user's browser `localStorage` for demonstration purposes; clearing browser storage or switching devices resets changes.
- Mentorship requests, opportunity applications, and community RSVPs are simulated locally—no real emails or external messages are sent.
- The Admin Dashboard is an open demonstration workspace without server-side authentication or production role-based access control.

## 12. Future Improvements

- Secure server-side authentication (OAuth / passkeys) and role-based access control.
- Real encrypted messaging and calendar scheduling between mentors and mentees.
- Verified employer onboarding portal with automated link validation and moderation queues.
- Multilingual interface localization (Arabic, Ukrainian, French, Spanish, Dari, Swahili) and offline-first PWA synchronization.
