/**
 * SMIU Events Portal - Events Data, Search, Category Filter & Details Loader
 * Keeps events.html and event-details.html 100% consistent.
 */

const SMIU_EVENTS = [
  {
    id: "ai-hackathon",
    title: "SMIU AI & Web Hackathon 2026",
    category: "Technology",
    badgeClass: "bg-primary",
    date: "April 18, 2026",
    time: "09:00 AM - 06:00 PM",
    venue: "Sir Shahnawaz Bhutto Auditorium & CS Lab 2",
    organizer: "SMIU Computing & Tech Society",
    fee: "PKR 500 per team (Free for SMIU IEEE Members)",
    image: "images/events/ai-hackathon.jpg",
    shortDesc:
      "A 9-hour campus coding sprint where student teams build practical AI and web solutions for civic challenges.",
    fullDesc:
      "Join SMIU's flagship annual technology sprint! Teams of 2 to 4 students will collaborate across ideation, UI prototyping, and live deployment to tackle real-world campus and urban sustainability challenges under the mentorship of industry engineers and CS faculty.",
    schedule: [
      "09:00 AM - 09:45 AM: Check-in, Team Verification & Problem Track Briefing",
      "10:00 AM - 01:00 PM: Architecture Design & Core Sprint Session I",
      "01:00 PM - 02:00 PM: Networking Lunch & Mentor Clinic",
      "02:00 PM - 04:30 PM: Sprint Session II & Live Prototype Integration",
      "04:45 PM - 06:00 PM: Pitch Demos, Jury Evaluation & Award Ceremony"
    ],
    speakers: [
      "Dr. Kamran Siddiqui - Chairperson, Department of Computer Science",
      "Engr. Sana Tariq - Senior Full-Stack Architect, TechHub Karachi",
      "Bilal Mehmood - AI Lead & SMIU Alumnus (Class of 2022)"
    ],
    rules: [
      "Each team must consist of 2 to 4 currently enrolled SMIU students with valid university ID cards.",
      "All source code must be written during the event window; open-source libraries and Bootstrap are permitted.",
      "Teams must push their final project to a public GitHub repository before 04:30 PM.",
      "Plagiarism or pre-built commercial projects will result in immediate disqualification."
    ]
  },
  {
    id: "cultural-fest",
    title: "Indus Heritage & Cultural Night",
    category: "Cultural",
    badgeClass: "bg-danger",
    date: "April 24, 2026",
    time: "05:30 PM - 09:30 PM",
    venue: "SMIU Main Courtyard & Heritage Lawn",
    organizer: "Cultural & Performing Arts Society",
    fee: "Free (SMIU Student ID Required)",
    image: "images/events/cultural-fest.jpg",
    shortDesc:
      "An evening celebrating regional music, folk performances, traditional attire, and student theatre under the stars.",
    fullDesc:
      "Celebrate Sindh's rich artistic heritage and student creativity at SMIU's historic courtyard. The evening features live instrumental fusion, regional folk ensembles, a student drama showcase, and curated artisan stalls organized by our Cultural Society.",
    schedule: [
      "05:30 PM - 06:15 PM: Guest Arrival, Traditional Art Exhibits & Photography Walk",
      "06:15 PM - 07:00 PM: Opening Lamp Lighting & Welcome Address by Student Affairs",
      "07:00 PM - 08:15 PM: Student Musical Performances & Regional Folk Showcase",
      "08:15 PM - 09:00 PM: One-Act Stage Play by SMIU Dramatics Wing",
      "09:00 PM - 09:30 PM: Closing Ensemble & Cultural Parade"
    ],
    speakers: [
      "Prof. Nadia Qureshi - Faculty Advisor, Cultural & Performing Arts Society",
      "Ustad Farooq Baloch - Guest Folk Percussionist",
      "Zainab Mirza - President, Cultural & Performing Arts Society"
    ],
    rules: [
      "Entry is strictly open to SMIU students, faculty, and pre-registered guests.",
      "Attendees must present their physical SMIU ID card at the main gate.",
      "Stage performers must complete soundcheck by 04:00 PM on event day.",
      "Maintain campus decorum and respect all cultural traditions represented."
    ]
  },
  {
    id: "sports-gala",
    title: "Inter-Departmental Sports Gala",
    category: "Sports",
    badgeClass: "bg-success",
    date: "May 02, 2026",
    time: "08:30 AM - 05:00 PM",
    venue: "SMIU Sports Complex & Cricket Ground",
    organizer: "SMIU Sports & Athletics Club",
    fee: "PKR 300 per squad",
    image: "images/events/sports-gala.jpg",
    shortDesc:
      "Five days of high-energy cricket, futsal, badminton, table tennis, and athletics across all academic departments.",
    fullDesc:
      "Cheer for your department in SMIU's biggest athletic showdown of the semester! Featuring knockout tournaments in tape-ball cricket, 5-a-side futsal, badminton singles/doubles, tug-of-war, and sprint finals with trophies for the overall Champion Department.",
    schedule: [
      "08:30 AM - 09:15 AM: Athletes March-Past & Oath Ceremony",
      "09:30 AM - 12:30 PM: Cricket & Futsal Quarter-Final Fixtures",
      "12:30 PM - 01:30 PM: Break & Refreshments",
      "01:30 PM - 04:00 PM: Badminton, Table Tennis & Track Sprint Finals",
      "04:15 PM - 05:00 PM: Trophy Distribution & Best Athlete Awards"
    ],
    speakers: [
      "Coach Tariq Mahmood - Director of Sports, SMIU",
      "Hamza Javed - Captain, SMIU Varsity Cricket Team",
      "Areeba Shaikh - Women's Badminton Coordinator"
    ],
    rules: [
      "Departmental team rosters must be verified by the respective Department Coordinator.",
      "Proper athletic kit and non-marking sports shoes are mandatory for court events.",
      "Referee and umpire decisions are final; unsporting conduct leads to match forfeiture.",
      "Players may represent only one department per tournament."
    ]
  },
  {
    id: "mun-debate",
    title: "SMIU Model UN & Declamation",
    category: "Academic",
    badgeClass: "bg-warning text-dark",
    date: "May 09, 2026",
    time: "09:30 AM - 04:30 PM",
    venue: "Quaid-e-Azam Conference Hall",
    organizer: "Literary & Debating Society",
    fee: "PKR 400 per delegate",
    image: "images/events/mun-debate.jpg",
    shortDesc:
      "Sharpen diplomacy, public speaking, and critical policy drafting in simulated UN committees and bilingual debates.",
    fullDesc:
      "Hosted in the historic halls where Quaid-e-Azam Muhammad Ali Jinnah once studied, the SMIU Model UN & Declamation brings together aspiring diplomats and speakers for UNSC/UNDP committee sessions plus English and Urdu parliamentary debates.",
    schedule: [
      "09:30 AM - 10:15 AM: Delegate Registration & Opening Plenary",
      "10:15 AM - 01:00 PM: Committee Session I - Agenda Setting & Moderated Caucus",
      "01:00 PM - 02:00 PM: Diplomatic Lunch",
      "02:00 PM - 03:45 PM: Draft Resolution Debate & Bilingual Declamation Finals",
      "03:45 PM - 04:30 PM: Best Delegate & Best Speaker Awards"
    ],
    speakers: [
      "Amb. (R) Sohail Ahmed - Keynote Speaker on Youth Diplomacy",
      "Dr. Farah Naz - Faculty Patron, Literary & Debating Society",
      "Usman Ghani - Secretary General, SMIU MUN 2026"
    ],
    rules: [
      "Formal business attire is required for all MUN committee sessions.",
      "Position papers must be submitted 48 hours prior to the conference.",
      "Declamation speeches are limited to 5 minutes with a 30-second grace period.",
      "Use of unparliamentary language is strictly prohibited."
    ]
  },
  {
    id: "robotics-expo",
    title: "Autonomous Robotics & IoT Expo",
    category: "Technology",
    badgeClass: "bg-primary",
    date: "May 14, 2026",
    time: "10:00 AM - 04:00 PM",
    venue: "Talpur House Innovation Courtyard",
    organizer: "Robotics & Innovation Guild",
    fee: "Free Entry for Visitors / PKR 350 Exhibitor",
    image: "images/events/robotics-expo.jpg",
    shortDesc:
      "Live demonstrations of line-following rovers, smart-campus IoT sensors, and student-engineered hardware prototypes.",
    fullDesc:
      "Explore hands-on engineering marvels built by SMIU students. The expo includes a live robo-race track, smart agriculture IoT booths, drone safety demos, and an industry feedback corner for hardware startups.",
    schedule: [
      "10:00 AM - 11:00 AM: Booth Setup & Hardware Safety Inspection",
      "11:00 AM - 01:00 PM: Public Exhibition & Live Sensor Demonstrations",
      "01:30 PM - 03:00 PM: Line-Follower & Obstacle Rover Speed Challenge",
      "03:15 PM - 04:00 PM: Best Prototype Awards & Lab Tour"
    ],
    speakers: [
      "Engr. Danish Raza - Embedded Systems Lead",
      "Dr. Shumaila Hussain - Coordinator, IoT Research Group"
    ],
    rules: [
      "All battery-powered bots must comply with 12V-24V LiPo safety guidelines.",
      "Robots must fit within the 30cm x 30cm starting zone dimensions.",
      "Teams must bring their own spare parts, chargers, and laptops."
    ]
  },
  {
    id: "startup-pitch",
    title: "SMIU Startup Pitch & Career Fair",
    category: "Career",
    badgeClass: "bg-info text-dark",
    date: "May 19, 2026",
    time: "09:30 AM - 04:00 PM",
    venue: "Main Campus Incubation Hall",
    organizer: "Entrepreneurship & Business Society",
    fee: "Free (Pre-registration Required)",
    image: "images/events/startup-pitch.jpg",
    shortDesc:
      "Connect with 25+ hiring partners, get on-spot CV reviews, and watch student founders pitch seed-stage ventures.",
    fullDesc:
      "Bridge the gap between university life and industry! Graduating and undergraduate students can meet recruiters from software houses, banks, and media agencies while student startups pitch to angel mentors for incubation grants.",
    schedule: [
      "09:30 AM - 10:30 AM: Employer Booth Opening & CV Drop-off",
      "10:30 AM - 12:30 PM: On-Spot Mock Interviews & LinkedIn Clinic",
      "01:30 PM - 03:15 PM: Student Venture Pitch Finals (7 Minutes per Team)",
      "03:15 PM - 04:00 PM: Seed Grant Announcement & Closing"
    ],
    speakers: [
      "Mehwish Alam - HR Director, Nexus Digital Systems",
      "Saad Lakhani - Startup Mentor, National Incubation Center"
    ],
    rules: [
      "Bring at least 5 printed copies of your updated resume for recruiter booths.",
      "Business casual attire is recommended for mock interviews.",
      "Pitch decks must be submitted in PDF format 24 hours before the event."
    ]
  },
  {
    id: "photo-walk",
    title: "Heritage Campus Photo Walk",
    category: "Arts",
    badgeClass: "bg-secondary",
    date: "May 23, 2026",
    time: "04:00 PM - 07:00 PM",
    venue: "SMIU Clock Tower & Historic Quadrangle",
    organizer: "Photography & Media Club",
    fee: "Free (Open to All Cameras & Smartphones)",
    image: "images/events/photo-walk.jpg",
    shortDesc:
      "Capture SMIU's 140-year-old sandstone architecture during golden hour with guided composition tips.",
    fullDesc:
      "Whether you shoot on a DSLR or a smartphone, join our Photography & Media Club for a golden-hour architectural and street photo walk around SMIU's iconic heritage buildings, followed by a lightroom editing mini-workshop and mini gallery showcase.",
    schedule: [
      "04:00 PM - 04:30 PM: Assembly at Clock Tower & Framing Basics",
      "04:30 PM - 06:00 PM: Guided Golden-Hour Walk Across Heritage Blocks",
      "06:00 PM - 07:00 PM: Photo Critique, Editing Tips & Best Shot Contest"
    ],
    speakers: [
      "Omer Farooq - Documentary Photographer",
      "Hira Nadeem - Lead Editor, SMIU Media Club"
    ],
    rules: [
      "Submit up to 3 unedited/minimally edited photos taken during the walk for the contest.",
      "Respect classroom zones and ask permission before photographing individuals closely.",
      "No tripods in narrow staircase corridors."
    ]
  },
  {
    id: "blood-drive",
    title: "Annual Community Blood & Health Drive",
    category: "Community",
    badgeClass: "bg-danger",
    date: "May 27, 2026",
    time: "09:00 AM - 03:00 PM",
    venue: "Student Affairs Medical Wing & Courtyard Canopy",
    organizer: "Community Service & Welfare Society",
    fee: "Free Voluntary Participation",
    image: "images/events/blood-drive.jpg",
    shortDesc:
      "Partnering with certified blood banks to host voluntary donations, free BMI/blood-group screening, and wellness talks.",
    fullDesc:
      "One donation can save three lives. In collaboration with licensed regional hematology partners, the Community Service & Welfare Society invites healthy students and staff to participate in blood donation and free basic health checkups.",
    schedule: [
      "09:00 AM - 10:00 AM: Volunteer Briefing & Medical Screening Setup",
      "10:00 AM - 02:30 PM: Donor Registration, Hemoglobin Check & Blood Donation",
      "02:30 PM - 03:00 PM: Appreciation Certificates & Refreshments"
    ],
    speakers: [
      "Dr. Asma Karim - Chief Medical Officer, Partner Blood Center",
      "Faizan Ali - General Secretary, Welfare Society"
    ],
    rules: [
      "Donors must be 18+ years old, weigh at least 50 kg, and have eaten a proper meal beforehand.",
      "Pre-donation hemoglobin and blood pressure screening is mandatory.",
      "Volunteers must attend the hygiene and donor-care orientation."
    ]
  },
  {
    id: "cyber-workshop",
    title: "Cybersecurity & Ethical Hacking Bootcamp",
    category: "Technology",
    badgeClass: "bg-primary",
    date: "June 03, 2026",
    time: "10:00 AM - 03:30 PM",
    venue: "IT Building - Network Security Lab 1",
    organizer: "SMIU Computing & Tech Society",
    fee: "PKR 250 (Includes Digital Lab Manual)",
    image: "images/events/cyber-workshop.jpg",
    shortDesc:
      "Hands-on Capture The Flag (CTF) challenges covering web app security, OWASP Top 10, and defensive hardening.",
    fullDesc:
      "Learn how modern web applications are secured against vulnerabilities. Participants will work in sandboxed lab environments to spot XSS, SQL injection, and broken authentication flaws, culminating in a friendly 90-minute Capture The Flag contest.",
    schedule: [
      "10:00 AM - 11:30 AM: Web Security Fundamentals & OWASP Top 10",
      "11:30 AM - 01:00 PM: Guided Sandbox Lab Walkthrough",
      "01:30 PM - 03:00 PM: Mini Capture The Flag (CTF) Challenge",
      "03:00 PM - 03:30 PM: Leaderboard Reveal & Certificates"
    ],
    speakers: [
      "Razaullah Khan - Penetration Tester & InfoSec Trainer",
      "Sanaullah Memon - Network Lab Instructor, SMIU"
    ],
    rules: [
      "Testing is strictly confined to the isolated local CTF lab servers provided.",
      "Bringing a personal laptop with a modern browser is recommended.",
      "Any unauthorized scanning outside the lab target IP is strictly forbidden."
    ]
  },
  {
    id: "book-fair",
    title: "SMIU Literature & Book Festival",
    category: "Academic",
    badgeClass: "bg-warning text-dark",
    date: "June 08, 2026",
    time: "10:00 AM - 05:00 PM",
    venue: "SMIU Central Library Lawn",
    organizer: "Literary & Debating Society",
    fee: "Free Entry",
    image: "images/events/book-fair.jpg",
    shortDesc:
      "Discounted academic & fiction book stalls, author meetups, poetry recitals, and a student book-swap corner.",
    fullDesc:
      "Celebrate reading culture on campus! Over 15 local publishers and independent bookstores will offer student discounts of up to 40%, alongside open-mic poetry sessions, author Q&As, and a peer book-exchange shelf.",
    schedule: [
      "10:00 AM - 12:00 PM: Book Stalls Open & Student Book-Swap Desk",
      "12:00 PM - 01:30 PM: Author Conversation: Contemporary Pakistani Fiction",
      "02:30 PM - 04:15 PM: Bilingual Mushaira & Open-Mic Poetry",
      "04:15 PM - 05:00 PM: Book Raffle & Closing"
    ],
    speakers: [
      "Dr. Rukhsana Baloch - Chair, Department of English",
      "Yasir Hussain - Fiction Author & Columnist"
    ],
    rules: [
      "For the book-swap desk, bring books in clean, readable condition.",
      "Open-mic participants must register their 3-minute piece at the help desk.",
      "Keep noise low near the Central Library reading rooms."
    ]
  },
  {
    id: "esports-cup",
    title: "SMIU Campus E-Sports Championship",
    category: "Sports",
    badgeClass: "bg-success",
    date: "June 12, 2026",
    time: "11:00 AM - 06:00 PM",
    venue: "Student Activity Center - Gaming Arena",
    organizer: "SMIU Sports & Athletics Club",
    fee: "PKR 200 per player",
    image: "images/events/esports-cup.jpg",
    shortDesc:
      "Competitive campus brackets in FIFA, Tekken 8, and Valorant with live shoutcasting and finals on stage.",
    fullDesc:
      "Step into the arena! Gamers from every department compete in double-elimination brackets for campus supremacy in FC/FIFA, Tekken 8, and 5v5 tactical shooters, complete with live commentary and trophy ceremonies.",
    schedule: [
      "11:00 AM - 01:00 PM: Group Stage Qualifiers (FIFA & Tekken 8)",
      "01:30 PM - 04:00 PM: Tactical Shooter Semi-Finals",
      "04:00 PM - 06:00 PM: Grand Finals on Main Projector & Prize Distribution"
    ],
    speakers: [
      "Zohaib Raza - E-Sports Lead Coordinator",
      "Daniyal Qazi - Campus Shoutcaster"
    ],
    rules: [
      "Bring your own wired controller or headset if preferred; standard gear is provided.",
      "Any form of macros, scripts, or toxic behavior results in immediate disqualification.",
      "Players must arrive 15 minutes before their scheduled match bracket."
    ]
  },
  {
    id: "green-campus",
    title: "Green Campus Tree Plantation Day",
    category: "Community",
    badgeClass: "bg-info text-dark",
    date: "June 18, 2026",
    time: "08:30 AM - 12:30 PM",
    venue: "SMIU Botanical Strip & New Academic Block",
    organizer: "Community Service & Welfare Society",
    fee: "Free (Saplings & Gloves Provided)",
    image: "images/events/green-campus.jpg",
    shortDesc:
      "Join environmental sciences students to plant 250 native saplings and launch campus recycling stations.",
    fullDesc:
      "Help build a cooler, greener SMIU! Together with the Department of Environmental Sciences, student volunteers will plant indigenous shade trees and native shrubs, install color-coded recycling bins, and attend a brief urban ecology session.",
    schedule: [
      "08:30 AM - 09:00 AM: Volunteer Sign-In & Gardening Kit Distribution",
      "09:00 AM - 11:00 AM: Guided Native Sapling Plantation",
      "11:00 AM - 12:00 PM: Campus Recycling Drive & Zero-Waste Pledge",
      "12:00 PM - 12:30 PM: Volunteer Certificates & Group Photo"
    ],
    speakers: [
      "Dr. Lubna Sheraz - Department of Environmental Sciences",
      "Mariam Noor - Eco-Club Lead"
    ],
    rules: [
      "Wear comfortable closed-toe shoes and sun protection.",
      "Follow horticultural spacing guidelines marked by the faculty team.",
      "Each volunteer adopts a sapling to water during the first month."
    ]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initEventsPage();
  initEventDetailsPage();
  populateRegistrationEventDropdown();
});

/**
 * Initializes events.html: renders event grid, search/category filter, empty state, and schedule table.
 */
function initEventsPage() {
  const grid = document.getElementById("eventsGrid");
  if (!grid) return;

  const searchInput = document.getElementById("eventSearchInput");
  const categorySelect = document.getElementById("eventCategorySelect");
  const resetBtn = document.getElementById("resetEventFilters");
  const countLabel = document.getElementById("eventsCountLabel");
  const emptyState = document.getElementById("noEventsMessage");
  const scheduleBody = document.getElementById("eventScheduleTableBody");

  const renderEvents = (list) => {
    grid.innerHTML = "";

    if (!list.length) {
      if (emptyState) emptyState.classList.remove("d-none");
      if (countLabel) countLabel.textContent = "Showing 0 events";
      return;
    }

    if (emptyState) emptyState.classList.add("d-none");
    if (countLabel) {
      countLabel.textContent = `Showing ${list.length} of ${SMIU_EVENTS.length} events`;
    }

    list.forEach((ev) => {
      const col = document.createElement("div");
      col.className = "col-12 col-md-6 col-lg-3";
      col.innerHTML = `
        <article class="card portal-card h-100">
          <div class="card-img-wrapper">
            <img src="${ev.image}" class="card-img-top" alt="${ev.title} at SMIU" loading="lazy">
            <span class="badge ${ev.badgeClass} card-category-badge">${ev.category}</span>
          </div>
          <div class="card-body d-flex flex-column">
            <div class="event-date-chip">
              <i class="bi bi-calendar-event" aria-hidden="true"></i>
              <span>${ev.date}</span>
            </div>
            <h2 class="h5 card-title mb-2">${ev.title}</h2>
            <p class="card-text text-muted small flex-grow-1">${ev.shortDesc}</p>
            <a href="event-details.html?id=${encodeURIComponent(ev.id)}" class="btn btn-smiu btn-sm mt-3 w-100">
              View Details <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>
            </a>
          </div>
        </article>
      `;
      grid.appendChild(col);
    });
  };

  const renderScheduleTable = (list) => {
    if (!scheduleBody) return;
    scheduleBody.innerHTML = "";

    list.forEach((ev) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="fw-semibold">${ev.title}</td>
        <td><span class="badge ${ev.badgeClass}">${ev.category}</span></td>
        <td>${ev.date}<br><small class="text-muted">${ev.time}</small></td>
        <td>${ev.venue}</td>
        <td>${ev.fee}</td>
        <td>
          <a href="event-details.html?id=${encodeURIComponent(ev.id)}" class="btn btn-outline-primary btn-sm">
            Details
          </a>
        </td>
      `;
      scheduleBody.appendChild(tr);
    });
  };

  const applyFilters = () => {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const category = categorySelect ? categorySelect.value : "All";

    const filtered = SMIU_EVENTS.filter((ev) => {
      const matchesTitle =
        ev.title.toLowerCase().includes(query) ||
        ev.shortDesc.toLowerCase().includes(query);
      const matchesCategory = category === "All" || ev.category === category;
      return matchesTitle && matchesCategory;
    });

    renderEvents(filtered);
  };

  renderEvents(SMIU_EVENTS);
  renderScheduleTable(SMIU_EVENTS);

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }
  if (categorySelect) {
    categorySelect.addEventListener("change", applyFilters);
  }
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (categorySelect) categorySelect.value = "All";
      renderEvents(SMIU_EVENTS);
    });
  }

  const emptyResetBtn = document.getElementById("emptyStateResetBtn");
  if (emptyResetBtn) {
    emptyResetBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (categorySelect) categorySelect.value = "All";
      renderEvents(SMIU_EVENTS);
    });
  }
}

/**
 * Initializes event-details.html using the ?id= query parameter (defaults to first event).
 */
function initEventDetailsPage() {
  const detailsContainer = document.getElementById("eventDetailsSection");
  if (!detailsContainer) return;

  const params = new URLSearchParams(window.location.search);
  const eventId = params.get("id");
  const ev = SMIU_EVENTS.find((item) => item.id === eventId) || SMIU_EVENTS[0];

  document.title = `${ev.title} | SMIU Events Portal`;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  const bannerImg = document.getElementById("detailBannerImg");
  if (bannerImg) {
    bannerImg.src = ev.image;
    bannerImg.alt = `${ev.title} banner`;
  }

  const categoryBadge = document.getElementById("detailCategoryBadge");
  if (categoryBadge) {
    categoryBadge.textContent = ev.category;
    categoryBadge.className = `badge ${ev.badgeClass} mb-2`;
  }

  setText("detailTitle", ev.title);
  setText("detailBreadcrumbTitle", ev.title);
  setText("detailDescription", ev.fullDesc);
  setText("detailDate", ev.date);
  setText("detailTime", ev.time);
  setText("detailVenue", ev.venue);
  setText("detailOrganizer", ev.organizer);
  setText("detailFee", ev.fee);

  const modalEventInput = document.getElementById("modalEventName");
  if (modalEventInput) {
    modalEventInput.value = ev.title;
  }

  const renderList = (id, items) => {
    const listEl = document.getElementById(id);
    if (!listEl) return;
    listEl.innerHTML = items
      .map((item) => `<li class="list-group-item px-0 bg-transparent">${item}</li>`)
      .join("");
  };

  renderList("detailScheduleList", ev.schedule);
  renderList("detailSpeakersList", ev.speakers);
  renderList("detailRulesList", ev.rules);
}

/**
 * Populates the Event Selection dropdown on register.html if present.
 */
function populateRegistrationEventDropdown() {
  const select = document.getElementById("regEvent");
  if (!select) return;

  const existingValues = Array.from(select.options).map((opt) => opt.value);
  SMIU_EVENTS.forEach((ev) => {
    if (!existingValues.includes(ev.title)) {
      const option = document.createElement("option");
      option.value = ev.title;
      option.textContent = `${ev.title} (${ev.date})`;
      select.appendChild(option);
    }
  });
}
