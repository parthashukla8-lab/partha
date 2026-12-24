import './style.css';
import diplomacyGavelImg from './assets/diplomacy-gavel.jpg';
import {
  PROFILE,
  TRUST_INSTITUTIONS,
  HERO_STATS,
  MARQUEE_ITEMS,
  GLOBE_PINS,
  EDUCATION,
  DELEGATE_ACHIEVEMENTS,
  DELEGATE_TOTAL,
  DELEGATE_AWARDS_TOTAL,
  EXECUTIVE_BOARDS,
  SECRETARIAT_ROLES,
  ADVISORY_ROLES,
  KEY_ACHIEVEMENTS,
  WORK_EXPERIENCE,
  JOB_SIMULATIONS,
  SEASON_HIGHLIGHTS,
  CONCIERGE_TOPICS
} from './data.js';
import { initHeroGlobe, initQuoteGyro, initDelegateMonoliths } from './scene3d.js';
import {
  createIcons,
  Award,
  Mail,
  Phone,
  MapPin,
  Search,
  Menu,
  X,
  ArrowUpRight,
  Check,
  Globe,
  MessageSquare,
  ShieldCheck,
  Send
} from 'lucide';

const app = document.querySelector('#app');

const marqueeDup = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

app.innerHTML = `
  <!-- FIXED TOP NAVIGATION -->
  <header class="nav" id="site-nav">
    <div class="pw nav-inner">
      <a href="#home" class="brand" aria-label="Partha Sarthi Shukla Home">
        Partha Sarthi <em>Shukla</em>
      </a>
      <nav aria-label="Primary Navigation">
        <ul class="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#delegate">Delegate</a></li>
          <li><a href="#executive-board">Executive Board</a></li>
          <li><a href="#leadership">Leadership</a></li>
          <li><a href="#honors">Honors</a></li>
          <li><a href="#credentials">Credentials</a></li>
          <li><a href="#season">Highlights</a></li>
        </ul>
      </nav>
      <a href="#contact" class="btn btn-gold nav-cta" id="nav-cta-btn">Invite to Chair</a>
      <button class="nav-burger" id="nav-burger" aria-label="Open menu">
        <i data-lucide="menu"></i>
      </button>
    </div>
  </header>

  <!-- MOBILE DRAWER -->
  <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
    <button class="drawer-close" id="drawer-close" aria-label="Close menu">
      <i data-lucide="x"></i>
    </button>
    <a href="#home">Home</a>
    <a href="#about">About &amp; Education</a>
    <a href="#delegate">Delegate Record</a>
    <a href="#executive-board">Executive Board</a>
    <a href="#leadership">Secretariat &amp; Advisory</a>
    <a href="#honors">Key Achievements</a>
    <a href="#credentials">Credentials &amp; Simulations</a>
    <a href="#season">Season Highlights</a>
    <a href="#contact">Contact</a>
  </div>

  <main>
    <!-- HERO SECTION -->
    <section class="hero" id="home">
      <div class="pw hero-grid">
        <div class="hero-copy">
          <div class="hero-role">${PROFILE.tagline}</div>
          <h1 class="hero-title">
            ${PROFILE.firstName}
            <em>${PROFILE.lastName}</em>
          </h1>
          <p class="hero-lead">
            20 and running, pursuing BTech CSE with specialization in AI &amp; ML (IBM) at JECRC University.
            Active in Model United Nations since 2016 with <strong>${PROFILE.totalMuns} conferences</strong>,
            crisis committee expertise, UN OHCHR certification, and published AI research.
          </p>
          <ul class="hero-highlights">
            ${PROFILE.heroHighlights
              .map(
                (item) => `
              <li>
                <i data-lucide="award"></i>
                <span>${item}</span>
              </li>`
              )
              .join('')}
          </ul>
          <div class="hero-meta-strip">
            JECRC University · DPS Kalyanpur · UNSC Chair (New York &amp; Paris)
          </div>
          <div class="hero-actions">
            <a href="#executive-board" class="btn btn-gold" id="hero-explore-btn">Explore Diplomacy</a>
            <a href="#contact" class="btn btn-outline-light" id="hero-contact-btn">Work With Me</a>
          </div>
        </div>

        <div class="hero-3d-wrap">
          <div class="hero-float-badge">
            <strong>112+</strong>
            <span>MUNs · Since 2016</span>
          </div>
          <div class="globe-stage" id="hero-globe" aria-label="Interactive 3D Diplomatic Globe">
            <span class="globe-hint">Drag 3D Globe · Click Pins</span>
          </div>
          <div class="pin-bar" id="pin-bar" role="tablist" aria-label="Key Global Locations">
            ${GLOBE_PINS.map(
              (p, i) => `
              <button class="pin-btn ${i === 2 ? 'active' : ''}" data-pin="${p.id}" role="tab">
                ${p.name.split(',')[0]}
              </button>`
            ).join('')}
          </div>
          <div class="pin-dossier" id="pin-dossier">
            <div class="pin-dossier-head">
              <strong>${GLOBE_PINS[2].name}</strong>
              <span>${GLOBE_PINS[2].role}</span>
            </div>
            <div>${GLOBE_PINS[2].detail}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- INTENT / QUICK ACTION BAND -->
    <section class="intent-band">
      <div class="pw">
        <h2>How can we collaborate?</h2>
        <p>Available for Executive Board appointments, Secretariat advisory, AI/ML research collaborations, and speaking invitations.</p>
        <div class="intent-grid">
          <a href="#executive-board" class="btn btn-gold btn-sm">Executive Board</a>
          <a href="#leadership" class="btn btn-gold btn-sm">Advisory &amp; Secretariat</a>
          <a href="#honors" class="btn btn-gold btn-sm">AI/ML &amp; Research</a>
          <a href="#contact" class="btn btn-gold btn-sm">Direct Contact</a>
        </div>
      </div>
    </section>

    <!-- TRUST STRIP -->
    <div class="trust-strip">
      <div class="pw trust-inner">
        <span class="trust-label">Featured Across</span>
        <div class="trust-list">
          ${TRUST_INSTITUTIONS.map((item) => `<span>${item}</span>`).join('')}
        </div>
      </div>
    </div>

    <!-- STATS BAR -->
    <section class="stats-bar" aria-label="Key Milestones">
      <div class="pw stats-grid">
        ${HERO_STATS.map(
          (s) => `
          <div class="stat-item reveal">
            <div class="stat-num" data-target="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</div>
            <div class="stat-label">${s.label}</div>
            <div class="stat-sub">${s.sub}</div>
          </div>`
        ).join('')}
      </div>
    </section>

    <!-- COMMITTEES & HONORS MARQUEE -->
    <div class="marquee-bar" aria-hidden="true">
      <div class="marquee-track">
        ${marqueeDup
          .map((item) => `<span>${item}</span><span class="sep">✦</span>`)
          .join('')}
      </div>
    </div>

    <!-- ABOUT & EDUCATION -->
    <section class="ps ps-white" id="about">
      <div class="pw about-grid">
        <div class="about-media-wrap reveal">
          <div class="about-frame tilt-card light-glare">
            <img
              src="${diplomacyGavelImg}"
              alt="Sculptural brushed gold diplomatic gavel on dark deep navy marble plinth"
            />
            <div class="about-badge">
              <strong>Since <br />2016</strong>
              <span>Crisis Specialist</span>
            </div>
          </div>
        </div>

        <div class="about-body reveal">
          <span class="eyebrow">About</span>
          <h2 class="about-heading">Diplomacy Meets Machine Intelligence</h2>
          <p class="about-subtitle">JECRC University · BTech CSE with AI &amp; ML (IBM)</p>
          <div class="gold-rule"></div>
          ${PROFILE.bio.map((p) => `<p>${p}</p>`).join('')}
          <blockquote class="about-quote">
            “Over 112+ conferences since 2016—shaping crisis rooms, chairing global Security Councils, and bringing analytical rigor from AI research into every chamber.”
          </blockquote>
          <div class="pill-row">
            ${PROFILE.credentialPills.map((c) => `<span class="cred-pill">${c}</span>`).join('')}
          </div>

          <div class="edu-table-wrap">
            <h3 class="edu-title">Educational Qualifications</h3>
            <table class="edu-table">
              <thead>
                <tr>
                  <th>Examination / Course</th>
                  <th>Institution</th>
                  <th>Year</th>
                </tr>
              </thead>
              <tbody>
                ${EDUCATION.map(
                  (ed) => `
                  <tr>
                    <td>
                      <strong>${ed.course}</strong>
                      <small>${ed.note}</small>
                    </td>
                    <td>
                      <strong>${ed.institution}</strong>
                      <small>${ed.batch}</small>
                    </td>
                    <td class="edu-year">${ed.year}</td>
                  </tr>`
                ).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- SIGNATURE QUOTE WITH 3D BRASS GYROSCOPE -->
    <section class="sig-quote" aria-label="Signature Philosophy">
      <div class="quote-gyro-bg" id="quote-gyro"></div>
      <div class="pw sig-quote-inner reveal">
        <div class="sig-rule"></div>
        <blockquote>
          “${PROFILE.quote.text} <em>${PROFILE.quote.accent}</em>”
        </blockquote>
        <div class="sig-cite">— ${PROFILE.quote.author}</div>
      </div>
    </section>

    <!-- DELEGATE RECORD — INTERACTIVE 3D MONOLITHS -->
    <section class="ps ps-cream" id="delegate">
      <div class="pw">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow-center">Experience — As Delegate</span>
          <h2 class="section-title">A Decade of <em>Podium Excellence</em></h2>
          <p class="section-sub">
            Interactive 3D architectural breakdown of Partha’s ${DELEGATE_TOTAL} delegate conferences, achieving ${DELEGATE_AWARDS_TOTAL} formal recognitions—a 90% award rate across national and crisis committees.
          </p>
        </div>

        <div class="delegate-grid">
          <div class="monolith-box reveal">
            <div class="monolith-canvas" id="delegate-monoliths" aria-label="Interactive 3D Delegate Achievements Bar Stage"></div>
            <div class="monolith-caption">
              <span>Drag to orbit 3D plinth</span>
              <span>Click any pillar to inspect</span>
            </div>
          </div>

          <div class="delegate-panel reveal">
            <div class="delegate-summary">
              <div class="summary-kpi">
                <strong>${DELEGATE_TOTAL}</strong>
                <span>Total Delegate MUNs</span>
              </div>
              <div class="summary-kpi">
                <strong>90%</strong>
                <span>Award Rate (${DELEGATE_AWARDS_TOTAL} Honors)</span>
              </div>
            </div>
            ${DELEGATE_ACHIEVEMENTS.map(
              (m, idx) => `
              <button class="metric-row ${idx === 0 ? 'active' : ''}" data-metric="${idx}">
                <div>
                  <h4>${m.label}</h4>
                  <p>${m.note} · ${m.share} of delegate conferences</p>
                </div>
                <span class="metric-count">${m.count}</span>
              </button>`
            ).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- EXECUTIVE BOARD — 34 IN-PERSON + 14 ONLINE -->
    <section class="ps ps-dark" id="executive-board">
      <div class="pw">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow-center">Experience — As Executive Board</span>
          <h2 class="section-title">Chairing the <em>World’s Chambers</em></h2>
          <p class="section-sub">
            34 in-person Executive Board appointments spanning UNSC, War Cabinets, JCC, HCC, FCC, Lok Sabha, and international conferences in New York &amp; Paris—plus 14 online Executive Boards.
          </p>
        </div>

        <div class="filter-bar">
          <div class="filter-chips" id="eb-filters" role="group" aria-label="Filter Executive Boards">
            <button class="chip active" data-filter="all">All (34)</button>
            <button class="chip" data-filter="crisis">Crisis &amp; War Cabinet</button>
            <button class="chip" data-filter="un">UN Organs</button>
            <button class="chip" data-filter="indian">Indian &amp; G20</button>
            <button class="chip" data-filter="international">Global &amp; Special</button>
          </div>
          <div class="search-box">
            <i data-lucide="search"></i>
            <input type="search" id="eb-search" placeholder="Search conference or committee..." aria-label="Search Executive Boards" />
          </div>
        </div>

        <div class="eb-grid" id="eb-grid"></div>

        <div class="online-eb-banner reveal">
          <div>
            <strong>+ ${PROFILE.onlineEBCount} Online Executive Boards</strong>
            <p>Additionally chaired and moderated 14 virtual conferences alongside 34 in-person Executive Board appointments.</p>
          </div>
          <div class="online-eb-total">48 Total Executive Boards</div>
        </div>
      </div>
    </section>

    <!-- SECRETARIAT, CORE & ADVISORY -->
    <section class="ps ps-champagne" id="leadership">
      <div class="pw">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow-center">Governance &amp; Mentorship</span>
          <h2 class="section-title">Secretariat, Core &amp; <em>Advisory Roles</em></h2>
          <p class="section-sub">
            Leading organizing secretariats, operations teams, and advising flagship circuits across India and international youth forums.
          </p>
        </div>

        <div class="lead-grid">
          <div class="reveal">
            <div class="lead-column-head">
              <h3>Secretariat &amp; Core</h3>
              <span>${SECRETARIAT_ROLES.length} Appointments</span>
            </div>
            <div class="role-list">
              ${SECRETARIAT_ROLES.map(
                (r, i) => `
                <article class="role-card tilt-card light-glare">
                  <div>
                    <strong>${r.role}</strong>
                    <small>${r.org} · ${r.tier}</small>
                  </div>
                  <span class="role-index">${String(i + 1).padStart(2, '0')}</span>
                </article>`
              ).join('')}
            </div>
          </div>

          <div class="reveal">
            <div class="lead-column-head">
              <h3>Advisory Roles</h3>
              <span>${ADVISORY_ROLES.length} Appointments</span>
            </div>
            <div class="role-list">
              ${ADVISORY_ROLES.map(
                (r, i) => `
                <article class="role-card tilt-card light-glare">
                  <div>
                    <strong>${r.role}</strong>
                    <small>${r.org}</small>
                  </div>
                  <span class="role-index">${String(i + 1).padStart(2, '0')}</span>
                </article>`
              ).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- KEY ACHIEVEMENTS -->
    <section class="ps ps-dark" id="honors">
      <div class="pw">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow-center">Credibility Vault</span>
          <h2 class="section-title">Key <em>Achievements</em></h2>
          <p class="section-sub">
            Published artificial intelligence research, international prompt engineering certification, and formal United Nations human rights recognition.
          </p>
        </div>

        <div class="honors-grid">
          ${KEY_ACHIEVEMENTS.map(
            (h) => `
            <article class="honor-card tilt-card reveal">
              <div class="honor-media">
                <img src="${h.image}" alt="${h.alt}" />
                <span class="honor-num">${h.index}</span>
              </div>
              <div class="honor-body">
                <span class="honor-eyebrow">${h.eyebrow}</span>
                <h3>${h.title}</h3>
                <p class="honor-sub">${h.subtitle}</p>
                <p>${h.description}</p>
              </div>
            </article>`
          ).join('')}
        </div>
      </div>
    </section>

    <!-- LICENSES, INTERNSHIPS & JOB SIMULATIONS -->
    <section class="ps ps-white" id="credentials">
      <div class="pw">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow-center">Licenses, Internships &amp; Certifications</span>
          <h2 class="section-title">Industry Experience &amp; <em>Technical Depth</em></h2>
          <p class="section-sub">
            Hands-on AI/ML internship experience, campus leadership, and five applied industry job simulations spanning software engineering, quantitative research, and executive analytics.
          </p>
        </div>

        <div class="exp-row">
          ${WORK_EXPERIENCE.map(
            (w) => `
            <article class="exp-card tilt-card light-glare reveal">
              <div class="exp-meta">
                <span class="exp-type">${w.type}</span>
                <span class="exp-period">${w.period}</span>
              </div>
              <h3>${w.org}</h3>
              <div class="exp-role">${w.role}</div>
              <p>${w.summary}</p>
              <ul class="detail-list">
                ${w.bullets.map((b) => `<li>${b}</li>`).join('')}
              </ul>
            </article>`
          ).join('')}
        </div>

        <div class="sim-subheading reveal">
          <h3>Forage Job Simulations</h3>
          <span>${JOB_SIMULATIONS.length} Completed Programs</span>
        </div>

        <div class="sim-grid">
          ${JOB_SIMULATIONS.map(
            (sim) => `
            <article class="sim-card tilt-card light-glare reveal">
              <div class="sim-top">
                <span class="sim-org">${sim.org} · ${sim.platform}</span>
                <span class="sim-tag">${sim.tag}</span>
              </div>
              <h4>${sim.title}</h4>
              <ul class="detail-list">
                ${sim.bullets.map((b) => `<li>${b}</li>`).join('')}
              </ul>
            </article>`
          ).join('')}
        </div>
      </div>
    </section>

    <!-- MUN SEASON HIGHLIGHTS (ALL 29) -->
    <section class="ps ps-cream" id="season">
      <div class="pw">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow-center">Chronicle 2025–2026</span>
          <h2 class="section-title">MUN Season <em>Highlights</em></h2>
          <p class="section-sub">
            All 29 standout appearances across the 2025 and 2026 circuit—including Best Delegate victories, guest speaking, New York UNSC Chairpersonship, and Paris upcoming.
          </p>
        </div>

        <div class="filter-bar">
          <div class="filter-chips" id="season-filters" role="group" aria-label="Filter Season Highlights">
            <button class="chip chip-light active" data-sfilter="all">All (29)</button>
            <button class="chip chip-light" data-sfilter="2025">2025 Season</button>
            <button class="chip chip-light" data-sfilter="2026">2026 Season</button>
            <button class="chip chip-light" data-sfilter="award">Best Delegate &amp; Speaker</button>
            <button class="chip chip-light" data-sfilter="upcoming">Upcoming</button>
          </div>
        </div>

        <div class="season-grid" id="season-grid"></div>
      </div>
    </section>

    <!-- CONTACT SECTION -->
    <section class="ps ps-dark" id="contact">
      <div class="pw contact-grid">
        <div class="reveal">
          <span class="eyebrow">Direct Connection</span>
          <h2 class="contact-heading">Let’s <em>Collaborate</em></h2>
          <p class="contact-intro">
            For Executive Board invitations, Secretariat advisory, guest lectures, or AI/ML and software collaborations, reach out directly using the details below or send a message through the inquiry form.
          </p>

          <div class="contact-items">
            <div class="contact-item">
              <div class="contact-icon"><i data-lucide="mail"></i></div>
              <div>
                <small>Work Email</small>
                <a href="mailto:${PROFILE.email}" id="work-email-link">${PROFILE.email}</a>
              </div>
              <button class="copy-email-btn" id="copy-email-btn" type="button">Copy</button>
            </div>
            <div class="contact-item">
              <div class="contact-icon"><i data-lucide="phone"></i></div>
              <div>
                <small>Phone</small>
                <a href="tel:${PROFILE.phoneHref}">${PROFILE.phone}</a>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/>
                </svg>
              </div>
              <div>
                <small>LinkedIn</small>
                <a href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer">
                  partha-sarthi-shukla-002543326
                </a>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon"><i data-lucide="map-pin"></i></div>
              <div>
                <small>Base &amp; University</small>
                <span>JECRC University, Jaipur · Kanpur, India</span>
              </div>
            </div>
          </div>
        </div>

        <form class="contact-form reveal" id="contact-form">
          <div class="form-grid">
            <div class="field">
              <label for="c-name">Full Name</label>
              <input id="c-name" name="name" type="text" placeholder="Your name" required />
            </div>
            <div class="field">
              <label for="c-email">Email Address</label>
              <input id="c-email" name="email" type="email" placeholder="you@organization.com" required />
            </div>
          </div>
          <div class="field">
            <label for="c-reason">Reason for Contact</label>
            <select id="c-reason" name="reason">
              <option value="Executive Board Invitation">Executive Board / Chairperson Invitation</option>
              <option value="Advisory / Secretariat Role">Advisory / Secretariat Role</option>
              <option value="Speaking & Workshops">Guest Speaking &amp; MUN Workshops</option>
              <option value="AI/ML Research & Projects">AI/ML Research &amp; Collaboration</option>
              <option value="Internship / Opportunity">Software / Internship Opportunity</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>
          </div>
          <div class="field">
            <label for="c-msg">Message</label>
            <textarea id="c-msg" name="message" placeholder="Share conference dates, committee details, or project scope..." required></textarea>
          </div>
          <button type="submit" class="btn btn-gold" style="width:100%" id="contact-submit-btn">
            <i data-lucide="send"></i>
            <span>Compose Email to Partha</span>
          </button>
          <p class="form-note">Direct delivery opens a pre-filled draft to <strong>${PROFILE.email}</strong>.</p>
          <div class="form-status" id="form-status" role="status"></div>
        </form>
      </div>
    </section>
  </main>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="pw">
      <div class="footer-grid">
        <div class="footer-about">
          <h3 class="footer-brand">Partha Sarthi <em>Shukla</em></h3>
          <p>Model United Nations Delegate, Executive Board Chairperson, and BTech CSE (AI &amp; ML, IBM) scholar at JECRC University. Bridging global diplomacy and machine intelligence since 2016.</p>
          <p style="color:var(--gl);font-size:13px;margin:0">${PROFILE.email} · ${PROFILE.phone}</p>
        </div>
        <div class="footer-col">
          <h4>Navigate</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About &amp; Education</a></li>
            <li><a href="#delegate">Delegate Record</a></li>
            <li><a href="#honors">Key Achievements</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Diplomacy</h4>
          <ul>
            <li><a href="#executive-board">34 In-Person EBs</a></li>
            <li><a href="#executive-board">+14 Online EBs</a></li>
            <li><a href="#leadership">Secretariat &amp; Advisory</a></li>
            <li><a href="#season">2025–26 Highlights</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Connect</h4>
          <ul>
            <li><a href="mailto:${PROFILE.email}">Work Email</a></li>
            <li><a href="tel:${PROFILE.phoneHref}">Call ${PROFILE.phone}</a></li>
            <li><a href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a></li>
            <li><a href="#credentials">Internships &amp; Forage</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Partha Sarthi Shukla. All rights reserved.</span>
        <span>${PROFILE.tagline}</span>
      </div>
    </div>
  </footer>

  <!-- FLOATING QUICK-GUIDE CONCIERGE -->
  <button class="concierge-launch" id="concierge-toggle" aria-expanded="false" aria-controls="concierge-panel" aria-label="Open Quick Guide" title="Quick Guide">
    <i data-lucide="message-square"></i>
  </button>
  <aside class="concierge-panel" id="concierge-panel" aria-label="Portfolio Quick Guide">
    <div class="concierge-head">
      <strong>Ask about Partha</strong>
      <button class="concierge-close" id="concierge-close" aria-label="Close Quick Guide">×</button>
    </div>
    <div class="concierge-body">
      <div>Select a topic to inspect key highlights or jump straight to that section:</div>
      <div class="concierge-chips">
        ${CONCIERGE_TOPICS.map(
          (t) => `<button class="c-chip" data-topic="${t.key}">${t.label}</button>`
        ).join('')}
      </div>
      <div class="concierge-reply" id="concierge-reply">
        <div>Partha has completed <strong>112+ MUNs</strong> since 2016, chaired UNSC at Change The World MUN New York, and holds certifications from UN OHCHR &amp; Dubai Centre of AI.</div>
        <a href="#about" class="concierge-jump">Read About →</a>
      </div>
    </div>
  </aside>
`;

createIcons({
  icons: {
    Award,
    Mail,
    Phone,
    MapPin,
    Search,
    Menu,
    X,
    ArrowUpRight,
    Check,
    Globe,
    MessageSquare,
    ShieldCheck,
    Send
  }
});

// =========================================================
// RENDER EXECUTIVE BOARDS (WITH FILTER + SEARCH)
// =========================================================
const ebGrid = document.querySelector('#eb-grid');
const ebSearch = document.querySelector('#eb-search');
let ebFilter = 'all';

function renderEBs() {
  const q = (ebSearch?.value || '').trim().toLowerCase();
  const list = EXECUTIVE_BOARDS.filter((item) => {
    const matchCat = ebFilter === 'all' || item.category === ebFilter;
    const matchQ =
      !q ||
      item.conference.toLowerCase().includes(q) ||
      item.committee.toLowerCase().includes(q) ||
      item.badge.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (!list.length) {
    ebGrid.innerHTML = `<div class="empty-state">No Executive Boards match “${q}”. Try clearing the search or filter.</div>`;
    return;
  }

  ebGrid.innerHTML = list
    .map(
      (item) => `
      <article class="eb-card tilt-card ${item.featured ? 'is-featured' : ''}">
        <div class="eb-card-top">
          <span class="eb-num">${String(item.id).padStart(2, '0')}</span>
          ${
            item.badge
              ? `<span class="eb-tag ${item.upcoming ? 'is-upcoming' : ''}">${item.badge}</span>`
              : ''
          }
        </div>
        <h3>${item.conference}</h3>
        <p>${item.committee}</p>
      </article>`
    )
    .join('');

  bindTiltCards(ebGrid.querySelectorAll('.tilt-card'));
}

renderEBs();

document.querySelectorAll('#eb-filters .chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#eb-filters .chip').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    ebFilter = btn.dataset.filter;
    renderEBs();
  });
});

ebSearch?.addEventListener('input', renderEBs);

// =========================================================
// RENDER MUN SEASON HIGHLIGHTS
// =========================================================
const seasonGrid = document.querySelector('#season-grid');
let sFilter = 'all';

function renderSeason() {
  const list = SEASON_HIGHLIGHTS.filter((item) => {
    if (sFilter === 'all') return true;
    if (sFilter === '2025' || sFilter === '2026') return item.year === sFilter;
    return item.tag === sFilter;
  });

  seasonGrid.innerHTML = list
    .map(
      (item) => `
      <article class="season-card tilt-card light-glare ${item.featured ? 'is-featured' : ''}">
        <div class="season-meta">
          <span>#${String(item.id).padStart(2, '0')} · ${item.year}</span>
          <span>${
            item.tag === 'upcoming'
              ? 'Upcoming'
              : item.tag === 'award'
                ? 'Honor'
                : item.tag === 'eb'
                  ? 'Executive Board'
                  : 'Featured'
          }</span>
        </div>
        <h4>${item.title}</h4>
        <p>${item.detail}</p>
      </article>`
    )
    .join('');

  bindTiltCards(seasonGrid.querySelectorAll('.tilt-card'));
}

renderSeason();

document.querySelectorAll('#season-filters .chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#season-filters .chip').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    sFilter = btn.dataset.sfilter;
    renderSeason();
  });
});

// =========================================================
// 3D PERSPECTIVE TILT EFFECT
// =========================================================
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function bindTiltCards(nodes) {
  if (prefersReduced) return;
  nodes.forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -7.5;
      const ry = ((x / rect.width) - 0.5) * 7.5;
      card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
      card.style.transform = `perspective(960px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

bindTiltCards(document.querySelectorAll('.tilt-card'));

// =========================================================
// THREE.JS 3D SCENES
// =========================================================
const pinDossier = document.querySelector('#pin-dossier');
const pinButtons = document.querySelectorAll('.pin-btn');

function updatePinUI(pin) {
  pinButtons.forEach((b) => b.classList.toggle('active', b.dataset.pin === pin.id));
  pinDossier.innerHTML = `
    <div class="pin-dossier-head">
      <strong>${pin.name}</strong>
      <span>${pin.role}</span>
    </div>
    <div>${pin.detail}</div>
  `;
}

const globeCtrl = initHeroGlobe(document.querySelector('#hero-globe'), GLOBE_PINS, (pin) => {
  updatePinUI(pin);
});

pinButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const pin = GLOBE_PINS.find((p) => p.id === btn.dataset.pin);
    if (!pin) return;
    updatePinUI(pin);
    if (globeCtrl.focusOnPin) globeCtrl.focusOnPin(pin.id);
  });
});

initQuoteGyro(document.querySelector('#quote-gyro'));

const metricButtons = document.querySelectorAll('.metric-row');
const monolithCtrl = initDelegateMonoliths(
  document.querySelector('#delegate-monoliths'),
  DELEGATE_ACHIEVEMENTS,
  (idx) => {
    metricButtons.forEach((b, i) => b.classList.toggle('active', i === idx));
  }
);

metricButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.metric);
    metricButtons.forEach((b, i) => b.classList.toggle('active', i === idx));
    if (monolithCtrl.setActive) monolithCtrl.setActive(idx);
  });
});

// =========================================================
// SCROLL REVEAL, NAV STATE & STAT COUNTERS
// =========================================================
const nav = document.querySelector('#site-nav');
window.addEventListener(
  'scroll',
  () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
  },
  { passive: true }
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        revealObserver.unobserve(en.target);
      }
    });
  },
  { threshold: 0.04 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Count-up stat numbers
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = Number(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const duration = 1100;
      const start = performance.now();

      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      statObserver.unobserve(el);
    });
  },
  { threshold: 0.4 }
);

document.querySelectorAll('.stat-num').forEach((el) => statObserver.observe(el));

// =========================================================
// MOBILE DRAWER
// =========================================================
const drawer = document.querySelector('#mobile-drawer');
const burger = document.querySelector('#nav-burger');
const closeBtn = document.querySelector('#drawer-close');

function setDrawer(open) {
  drawer.classList.toggle('is-open', open);
  drawer.setAttribute('aria-hidden', String(!open));
}

burger?.addEventListener('click', () => setDrawer(true));
closeBtn?.addEventListener('click', () => setDrawer(false));
drawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

// =========================================================
// COPY WORK EMAIL & CONTACT FORM
// =========================================================
const copyBtn = document.querySelector('#copy-email-btn');
copyBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(PROFILE.email);
    copyBtn.textContent = 'Copied!';
    setTimeout(() => (copyBtn.textContent = 'Copy'), 1800);
  } catch {
    copyBtn.textContent = PROFILE.email;
  }
});

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = data.get('name');
  const email = data.get('email');
  const reason = data.get('reason');
  const message = data.get('message');

  const subject = encodeURIComponent(`[Portfolio] ${reason} — ${name}`);
  const body = encodeURIComponent(
    `Hello Partha,\n\n${message}\n\nBest regards,\n${name}\n(${email})`
  );
  window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

  formStatus.textContent = `Draft prepared for ${PROFILE.email}. If your mail client did not open automatically, email Partha directly at ${PROFILE.email}.`;
  formStatus.classList.add('show');
});

// =========================================================
// QUICK-GUIDE CONCIERGE WIDGET
// =========================================================
const cToggle = document.querySelector('#concierge-toggle');
const cPanel = document.querySelector('#concierge-panel');
const cClose = document.querySelector('#concierge-close');
const cReply = document.querySelector('#concierge-reply');

function setConcierge(open) {
  cPanel.classList.toggle('is-open', open);
  cToggle.setAttribute('aria-expanded', String(open));
}

cToggle?.addEventListener('click', () => setConcierge(!cPanel.classList.contains('is-open')));
cClose?.addEventListener('click', () => setConcierge(false));

document.querySelectorAll('.c-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const topic = CONCIERGE_TOPICS.find((t) => t.key === chip.dataset.topic);
    if (!topic) return;
    cReply.innerHTML = `
      <div>${topic.answer}</div>
      <a href="${topic.jump}" class="concierge-jump">Jump to section →</a>
    `;
    cReply.querySelector('.concierge-jump')?.addEventListener('click', () => setConcierge(false));
  });
});
