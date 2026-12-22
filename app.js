(function () {
  var PROGRAMS = [
    { title: "Residential Treatment Program", division: "treatment", divisionLabel: "Clinical Treatment", summary: "Vermont’s only residential facility where pregnant or parenting individuals live with their children ages birth through 5 while receiving substance use and mental health care.", location: "76 Glen Road, Burlington", url: "https://lundvt.org/treatment/residential-program/", keywords: "residential substance use mental health mom parent child live together referral openings" },
    { title: "Outpatient Treatment Services", division: "treatment", divisionLabel: "Clinical Treatment", summary: "Individual and group mental health and substance use counseling designed specifically for parents and caregivers.", location: "South Burlington & Community", url: "https://lundvt.org/treatment/outpatient-treatment-services/", keywords: "outpatient counseling therapy mental health substance use clinical treatment" },
    { title: "Regional Partnership Program (RPP)", division: "treatment", divisionLabel: "Clinical Treatment", summary: "Coordinated, cross-agency care supporting families affected by substance use disorder with wraparound clinical and community resources.", location: "Statewide / Chittenden County", url: "https://lundvt.org/treatment/regional-partnership-program/", keywords: "regional partnership rpp dcf clinical coordination family" },
    { title: "Private & Infant Adoption", division: "adoption", divisionLabel: "Adoption", summary: "Full-service domestic infant adoption guidance, home studies, education, and compassionate support for birth parents and adoptive families.", location: "Statewide Vermont", url: "https://lundvt.org/adoption/private-adoption/", keywords: "private infant adoption birth parent adoptive family home study" },
    { title: "Older Child Adoption (Project Family)", division: "adoption", divisionLabel: "Adoption", summary: "Partnership with the Vermont Department for Children and Families (DCF) connecting waiting children and youth in foster care with permanent families.", location: "Statewide Vermont", url: "https://lundvt.org/adoption/older-child-adoption/", keywords: "older child foster care project family dcf adoption" },
    { title: "Options Counseling", division: "adoption", divisionLabel: "Adoption", summary: "Free, confidential, unbiased, and non-directive counseling for pregnant individuals and their support people exploring all available choices.", location: "Office, Home, or Community", url: "https://lundvt.org/adoption/options-counseling/", keywords: "pregnant pregnancy options counseling confidential karisat" },
    { title: "Ongoing Post-Permanency Support", division: "adoption", divisionLabel: "Adoption", summary: "Lifelong support, resources, and community connections for adoptive families, guardians, birth parents, and adoptees.", location: "Statewide Vermont", url: "https://lundvt.org/adoption/ongoing-support/", keywords: "post permanency ongoing support guardianship adoptive family" },
    { title: "Discovering Your Roots (Search & Reunion)", division: "adoption", divisionLabel: "Adoption", summary: "Respectful assistance helping adoptees, birth parents, and adoptive parents access records, information, and connection.", location: "Statewide Vermont", url: "https://lundvt.org/adoption/discovering-your-roots/", keywords: "search reunion birth records adoptee roots" },
    { title: "Early Childhood Education Program (5-STAR)", division: "pcc", divisionLabel: "Parent Child Center", summary: "5-STAR rated, trauma-informed, play-based early care and education for children ages six weeks to five years, Monday through Friday.", location: "50 Joy Drive, South Burlington", url: "https://lundvt.org/child-and-family-services/early-childhood-education-program/", keywords: "childcare preschool 5 star early childhood education 0-5" },
    { title: "Home Visits & DULCE", division: "pcc", divisionLabel: "Parent Child Center", summary: "In-home parenting support, child development check-ins, and DULCE family specialists partnering with pediatric clinics for families with infants.", location: "Chittenden County Homes", url: "https://lundvt.org/child-and-family-services/home-visits/", keywords: "home visits dulce newborn infant parent support pediatric" },
    { title: "Kids-A-Part Parenting Program", division: "pcc", divisionLabel: "Parent Child Center", summary: "Reducing the traumatic impact of parental incarceration on children through case coordination and family visits at CRCF and NSCF.", location: "CRCF & NSCF / Statewide", url: "https://lundvt.org/child-and-family-services/kids-a-part/", keywords: "kids a part incarcerated parents prison crcf nscf visitation" },
    { title: "Supervised Visitation & Exchange", division: "pcc", divisionLabel: "Parent Child Center", summary: "Safe, child-centered spaces for supervised parent-child visits and neutral custody exchanges.", location: "South Burlington", url: "https://lundvt.org/child-and-family-services/supervised-visitation-exchange/", keywords: "supervised visitation exchange custody family court" },
    { title: "Family Resources & Playgroups", division: "pcc", divisionLabel: "Parent Child Center", summary: "Parent education classes, community playgroups, housing stability navigation, and concrete supports for families with young children.", location: "Chittenden County", url: "https://lundvt.org/child-and-family-services/family-resources-2/", keywords: "playgroups housing concrete supports parent education resources" },
    { title: "First Steps Workforce Development", division: "pcc", divisionLabel: "Parent Child Center", summary: "Job-skill training and career pathways supporting parents and early childhood educators building financial stability.", location: "South Burlington", url: "https://lundvt.org/first-steps-early-childhood-workforce-development-program/", keywords: "first steps workforce job training career early childhood" }
  ];

  var EXTRA_SEARCH_ITEMS = [
    { title: "Make a Confidential Referral (Treatment, PCC & Adoption)", type: "Form / Pathway", summary: "Direct referral instructions, Residential Referral Team email, and intake phone lines.", url: "#forms-hub", keywords: "referral intake form dcf provider clinician residential" },
    { title: "Lund Annual Reports & 990 Financial Documents (PDF)", type: "PDF Document", summary: "Indexed annual impact reports (FY2025/FY2026) and audited nonprofit financial statements.", url: "https://lundvt.org/about-lund/publications-and-financial-documents/", keywords: "annual report pdf 990 financials audit transparency" },
    { title: "Volunteer & Internship Opportunities Guide", type: "Page", summary: "Respite provider roles in Residential Treatment and Kids-A-Part volunteer visits.", url: "https://lundvt.org/get-involved/volunteers-internships/", keywords: "volunteer internship respite kids a part" },
    { title: "Donate to Lund — Tax-Deductible Giving (EIN 03-0179434)", type: "Action", summary: "Online Blackbaud donation form, planned giving, stock gifts, and in-kind donations.", url: "#donate-section", keywords: "donate give blackbaud ein stock planned giving" },
    { title: "Katherine Boise Named Vermont’s 2026 Congressional Angel in Adoption", type: "News", summary: "News story recognizing Lund’s adoption work across Vermont.", url: "https://lundvt.org/katherine-boise-named-vermonts-2026-congressional-angel-in-adoption/", keywords: "news katherine boise angel in adoption 2026" }
  ];

  var SEARCH_INDEX = PROGRAMS.map(function (p) {
    return { title: p.title, type: p.divisionLabel, summary: p.summary, url: p.url, external: true, keywords: (p.title + ' ' + p.divisionLabel + ' ' + p.summary + ' ' + p.location + ' ' + p.keywords).toLowerCase() };
  }).concat(EXTRA_SEARCH_ITEMS.map(function (item) {
    return { title: item.title, type: item.type, summary: item.summary, url: item.url, external: item.url.indexOf('http') === 0, keywords: (item.title + ' ' + item.type + ' ' + item.summary + ' ' + item.keywords).toLowerCase() };
  }));

  var programsGrid = document.getElementById("programs-grid");
  var countStatus = document.getElementById("program-count-status");
  var filterBtns = document.querySelectorAll(".filter-btn");

  function renderPrograms(division) {
    var filtered = division === "all" ? PROGRAMS : PROGRAMS.filter(function (p) { return p.division === division; });
    programsGrid.innerHTML = filtered.map(function (p) {
      return '<article class="program-card">' +
        '<span class="program-card__tag program-card__tag--' + p.division + '">' + p.divisionLabel + '</span>' +
        '<h3>' + p.title + '</h3>' +
        '<p>' + p.summary + '</p>' +
        '<div class="program-card__footer"><span>' + p.location + '</span>' +
        '<a href="' + p.url + '" target="_blank" rel="noopener noreferrer">Learn more →</a></div></article>';
    }).join("");
    countStatus.textContent = "Showing " + filtered.length + " Lund programs.";
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var div = btn.getAttribute('data-division');
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderPrograms(div);
    });
  });

  document.querySelectorAll("[data-filter-division]").forEach(function (link) {
    link.addEventListener("click", function () {
      var div = link.getAttribute('data-filter-division');
      var targetBtn = document.querySelector('.filter-btn[data-division="' + div + '"]');
      if (targetBtn) targetBtn.click();
    });
  });

  renderPrograms("all");

  var searchInput = document.getElementById("site-search-input");
  var searchClear = document.getElementById("site-search-clear");
  var searchResults = document.getElementById("site-search-results");

  function runSearch(rawQuery) {
    var q = rawQuery.trim().toLowerCase();
    searchClear.hidden = q.length === 0;
    if (q.length < 2) { searchResults.hidden = true; searchResults.innerHTML = ''; return; }
    var terms = q.split(/\s+/).filter(Boolean);
    var matches = SEARCH_INDEX.filter(function (item) { return terms.every(function (t) { return item.keywords.indexOf(t) !== -1; }); });
    searchResults.hidden = false;
    if (matches.length === 0) {
      var safeQ = rawQuery.replace(/[<>&"]/g, "");
      searchResults.innerHTML = '<p style="margin:6px 4px;font-size:0.9rem;color:#4A5550;">No direct match for “' + safeQ + '”. Try searching “adoption”, “residential”, “childcare”, or call <a href="tel:+18028647467">(802) 864-7467</a>.</p>';
      return;
    }
    searchResults.innerHTML = matches.slice(0, 6).map(function (m) {
      var extAttrs = m.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      var typeCls = m.type.indexOf("PDF") !== -1 ? "result-type result-type--pdf" : "result-type";
      return '<a class="search-result-item" href="' + m.url + '"' + extAttrs + '><div><strong>' + m.title + '</strong><span>' + m.summary + '</span></div><span class="' + typeCls + '">' + m.type + '</span></a>';
    }).join("");
  }

  searchInput.addEventListener("input", function (e) { runSearch(e.target.value); });
  searchClear.addEventListener("click", function () { searchInput.value = ""; runSearch(""); searchInput.focus(); });
  document.querySelectorAll(".chip[data-search]").forEach(function (chip) {
    chip.addEventListener("click", function () { searchInput.value = chip.getAttribute("data-search"); runSearch(searchInput.value); searchInput.focus(); });
  });

  var tabs = document.querySelectorAll('[role="tab"]');
  var panels = document.querySelectorAll('[role="tabpanel"]');
  function activateTab(tabId) {
    tabs.forEach(function (t) { var active = t.id === tabId; t.setAttribute('aria-selected', String(active)); t.classList.toggle('is-active', active); });
    panels.forEach(function (p) { p.hidden = p.getAttribute('aria-labelledby') !== tabId; });
  }
  tabs.forEach(function (t) { t.addEventListener("click", function () { activateTab(t.id); }); });
  document.querySelectorAll("[data-open-tab]").forEach(function (link) {
    link.addEventListener("click", function () { activateTab("tab-" + link.getAttribute("data-open-tab")); });
  });

  var inquiryForm = document.getElementById("general-inquiry-form");
  var inquiryStatus = document.getElementById("inq-status");
  if (inquiryForm) {
    inquiryForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("inq-name").value.trim();
      var email = document.getElementById("inq-email").value.trim();
      var msg = document.getElementById("inq-message").value.trim();
      if (!name || !email || !msg) {
        inquiryStatus.textContent = "Please complete your name, email address, and message to preview submission.";
        return;
      }
      inquiryStatus.textContent = "Prototype validated for " + name + ". In production, this non-sensitive inquiry routes directly to the matching Lund department inbox with zero third-party ad tracking.";
      inquiryForm.reset();
    });
  }

  var impactNotes = {
    "50": "A $50 gift helps provide diapers, books, and concrete family supports for a Vermont parent with a newborn.",
    "100": "A $100 gift helps provide essential supplies, playgroup materials, and concrete family supports through Lund’s Parent Child Center.",
    "250": "A $250 gift supports trauma-informed early childhood learning materials in Lund’s 5-STAR classrooms.",
    "500": "A $500 gift helps sustain wraparound residential and post-permanency family services across Vermont."
  };
  var impactNoteEl = document.getElementById("donate-impact-note");
  document.querySelectorAll(".amount-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".amount-btn").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      if (impactNoteEl) impactNoteEl.textContent = impactNotes[btn.getAttribute("data-amount")] || impactNotes["100"];
    });
  });

  var navToggle = document.getElementById("nav-toggle");
  var primaryNav = document.getElementById("primary-nav");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var open = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    primaryNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { primaryNav.classList.remove("is-open"); navToggle.setAttribute("aria-expanded", "false"); });
    });
  }

  function quickExit() { window.location.replace("https://www.weather.gov/"); }
  var quickExitBtn = document.getElementById("quick-exit-btn");
  if (quickExitBtn) quickExitBtn.addEventListener("click", quickExit);
  var lastEsc = 0;
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { var now = Date.now(); if (now - lastEsc < 700) quickExit(); lastEsc = now; }
  });
})();