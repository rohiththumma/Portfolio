/* ===================================================================
   PROJECTS DATA  —  add a new project by adding ONE object to this list.
   Newest first. Both Portfolio.html (top 3) and projects.html (all) read it.
   Fields: id, k (accent: orange|teal|green|blue|purple), group (design|dev|ai),
   title, cat, tags[], summary, points[], stats[[value,label]], facts[[label,value]],
   img (file name in /images, without .png), btn (button label), link
   =================================================================== */
window.PROJECTS = [
  {
    "id": "civictrack",
    "k": "orange",
    "group": "design",
    "title": "CivicTrack",
    "cat": "Mobile App · UI/UX Design",
    "tags": ["Figma", "Mobile UI"],
    "summary": "A citizen-focused mobile app that simplifies public issue reporting and complaint tracking — your city, your voice, your impact.",
    "points": [
      "Connects citizens with civic authorities, so infrastructure problems can be reported and nearby issues discovered.",
      "Complaint progress can be monitored and resolutions verified, through a simple, transparent and accessible mobile experience."
    ],
    "stats": [],
    "facts": [["Role", "UI/UX Designer"], ["Focus", "Issue reporting, complaint tracking"], ["Tools", "Figma"]],
    "img": "civictrack",
    "btn": "View case study",
    "link": "https://www.behance.net/gallery/259791839/CivicTrack-Your-City-Your-Voice-Your-Impact"
  },
  {
    "id": "subzero",
    "k": "rose",
    "group": "design",
    "title": "SubZero",
    "cat": "Mobile App · UI/UX Design",
    "tags": ["Figma", "Mobile UI"],
    "summary": "A mobile app concept that helps people track subscriptions, free trials and upcoming charges in one calm, clear place.",
    "points": [
      "A monthly payment timeline that shows upcoming charges at a glance.",
      "Step-by-step cancellation guidance, so no renewal ever comes as a surprise."
    ],
    "stats": [],
    "facts": [["Role", "UI/UX Designer"], ["Focus", "Payment timeline, cancellation guidance"], ["Tools", "Figma"]],
    "img": "subzero",
    "btn": "View case study",
    "link": "https://www.behance.net/gallery/258559591/SubZero-Subscription-Tracker-App"
  },
  {
    "id": "privacyos",
    "k": "orange",
    "group": "design",
    "title": "PrivacyOS",
    "cat": "Website · UI/UX Design",
    "tags": [
      "Figma",
      "SaaS"
    ],
    "summary": "Managing app permissions, personal data access and privacy risks across multiple platforms can be complex.",
    "points": [
      "A centralized SaaS platform that simplifies privacy monitoring, permission management, risk analysis and data protection."
    ],
    "stats": [],
    "facts": [
      [
        "Role",
        "UI/UX Designer"
      ],
      [
        "Focus",
        "Privacy monitoring, permission management, risk analysis"
      ],
      [
        "Tools",
        "Figma"
      ]
    ],
    "img": "privacyos",
    "btn": "View case study",
    "link": "https://www.behance.net/gallery/258459407/PrivacyOS-Digital-Privacy-Control-Center"
  },
  {
    "id": "fittrack",
    "k": "teal",
    "group": "design",
    "title": "FitTrack",
    "cat": "Mobile App · UI/UX Design",
    "tags": [
      "Figma",
      "Usability Testing"
    ],
    "summary": "A health and fitness tracking app interface that makes daily activity, nutrition and health metrics easy to follow.",
    "points": [
      "Validated through usability testing with 20+ participants.",
      "Real-time tracking across physical activity, nutrition and health metrics."
    ],
    "stats": [
      [
        "+30%",
        "User retention"
      ],
      [
        "+25%",
        "Daily active users"
      ]
    ],
    "facts": [
      [
        "Role",
        "UI/UX Designer"
      ],
      [
        "Focus",
        "Usability testing, real-time tracking"
      ],
      [
        "Tools",
        "Figma"
      ]
    ],
    "img": "fittrack",
    "btn": "View case study",
    "link": "https://github.com/rohiththumma/FitTrack-Health-and-Fitness-Tracker"
  },
  {
    "id": "looma",
    "k": "green",
    "group": "design",
    "title": "Looma",
    "cat": "Mobile App · UI/UX Design",
    "tags": [
      "Figma",
      "E-commerce UX"
    ],
    "summary": "A minimal shopping app with a seamless flow from sign-up through self-checkout, built around sustainable fashion.",
    "points": [
      "Eco-points reward system that encourages responsible purchasing.",
      "Gesture-friendly navigation designed to lift overall engagement."
    ],
    "stats": [],
    "facts": [
      [
        "Role",
        "UI/UX Designer"
      ],
      [
        "Focus",
        "Sign-up to self-checkout flow, eco-points rewards"
      ],
      [
        "Tools",
        "Figma"
      ]
    ],
    "img": "looma",
    "btn": "View case study",
    "link": "https://github.com/rohiththumma/LOOMA--APP"
  },
  {
    "id": "carhub",
    "k": "blue",
    "group": "dev",
    "title": "CarHub",
    "cat": "Web App · Full-Stack Development",
    "tags": [
      "Django",
      "Gemini AI"
    ],
    "summary": "A full-stack second-hand car marketplace built with Django and Python for buying, selling and comparing vehicles.",
    "points": [
      "Advanced search and dynamic filters to find and compare cars quickly.",
      "Real-time messaging, a review system and a custom Chart.js admin dashboard for live analytics."
    ],
    "stats": [],
    "facts": [
      [
        "Role",
        "Full-stack developer"
      ],
      [
        "Focus",
        "Marketplace search, messaging, analytics"
      ],
      [
        "Tools",
        "Django, Python, Chart.js, Gemini AI"
      ]
    ],
    "img": "carhub",
    "btn": "View on GitHub",
    "link": "https://github.com/rohiththumma/CarHub"
  },
  {
    "id": "resume-screening",
    "k": "purple",
    "group": "ai",
    "title": "Resume Screening",
    "cat": "Web App · AI &amp; NLP",
    "tags": [
      "Gemini API",
      "NLP"
    ],
    "summary": "Automates resume–job description matching with the Gemini AI API, from scoring to tailored cover letters.",
    "points": [
      "ATS scoring (0–100%), skill extraction, gap analysis and AI-written cover letters via structured JSON.",
      "Multi-threaded API calls and robust error handling for real-time analytics and course recommendations."
    ],
    "stats": [],
    "facts": [
      [
        "Role",
        "AI integration &amp; NLP"
      ],
      [
        "Focus",
        "Resume–JD matching, ATS scoring"
      ],
      [
        "Tools",
        "Gemini API, NLP, multi-threading"
      ]
    ],
    "img": "resume-screening",
    "btn": "View on GitHub",
    "link": "https://github.com/rohiththumma/Mini-Project"
  }
];

window.PROJECT_GROUPS = { design: 'UI/UX Design', dev: 'Development', ai: 'AI & NLP' };

(function(){
  var ARROW = "<svg viewBox=\"0 0 16 16\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4.5 11.5l7-7M5.5 4.5h6v6\"/></svg>";

  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function plain(s){ return s.replace(/&amp;/g, '&'); }
  function list(opts){
    opts = opts || {};
    var l = window.PROJECTS.filter(function(p){ return !opts.group || p.group === opts.group; });
    return opts.limit ? l.slice(0, opts.limit) : l;
  }

  /* Right-hand "project brief" panel: real screenshot (if images/<img>.png exists),
     highlights, results, role / focus / tools. One neutral style for every project. */
  function panel(p, i, n, withLink){
    var pts = p.points.map(function(t){ return '<li>' + t + '</li>'; }).join('');
    var stats = (p.stats && p.stats.length)
      ? '<div class="pv-p-stats">' + p.stats.map(function(s){ return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div>' : '';
    var facts = p.facts.map(function(f){ return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('');
    var link = withLink ? '<a class="pv-p-link" href="' + p.link + '" target="_blank" rel="noopener">' + p.btn + ' ' + ARROW + '</a>' : '';
    return '<div class="pv-panel" data-i="' + i + '">' +
      '<div class="pv-p-head"><span class="pv-p-count">' + pad(i + 1) + ' / ' + pad(n) + '</span><span class="pv-p-cat">' + p.cat + '</span></div>' +
      '<figure class="pv-p-shot"><img src="images/' + p.img + '.png" alt="' + plain(p.title) + ' screens" loading="lazy" onerror="this.closest(\'figure\').remove()"></figure>' +
      '<div class="pv-p-label">Highlights</div><ul class="pv-p-points">' + pts + '</ul>' + stats +
      '<dl class="pv-p-facts">' + facts + '</dl>' + link +
    '</div>';
  }
  function panels(l, withLink){ return l.map(function(p, i){ return panel(p, i, l.length, withLink); }).join(''); }

  /* ---------- HOME: list + live brief ---------- */
  window.renderShowcase = function(layout, opts){
    var l = list(opts), listEl = layout.querySelector('.pv-list'), stage = layout.querySelector('.pv-stage');
    listEl.innerHTML = l.map(function(p, i){
      return '<li class="pv-item"><a class="pv-row" href="' + p.link + '" target="_blank" rel="noopener">' +
        '<span class="pv-num">' + pad(i + 1) + '</span>' +
        '<span class="pv-main"><span class="pv-title">' + p.title + '</span><span class="pv-cat">' + p.cat + '</span>' +
          '<span class="pv-more"><span class="pv-more-in"><span class="pv-sum">' + p.summary + '</span></span></span></span>' +
        '<span class="pv-arrow">' + ARROW + '</span></a></li>';
    }).join('');
    stage.innerHTML = panels(l, true);
    var items = listEl.querySelectorAll('.pv-item'), ps = stage.querySelectorAll('.pv-panel');
    function on(i){
      items.forEach(function(el, k){ el.classList.toggle('is-on', k === i); });
      ps.forEach(function(el, k){ el.classList.toggle('is-on', k === i); });
    }
    items.forEach(function(el, i){
      el.addEventListener('mouseenter', function(){ on(i); });
      el.addEventListener('focusin', function(){ on(i); });
    });
    on(0);
  };

  /* ---------- PROJECTS PAGE: scroll-driven ---------- */
  function entry(p, i){
    var tags = p.tags.map(function(t){ return '<span>' + t + '</span>'; }).join('');
    return '<section class="pg-entry" data-i="' + i + '">' +
      '<div class="pg-top"><span class="pg-idx">' + pad(i + 1) + '</span><span class="pg-cat">' + p.cat + '</span></div>' +
      '<h2 class="pg-title">' + p.title + '</h2>' +
      '<p class="pg-sum">' + p.summary + '</p>' +
      '<div class="pg-tags">' + tags + '</div>' +
      '<a class="pg-link" href="' + p.link + '" target="_blank" rel="noopener">' + p.btn + ' ' + ARROW + '</a>' +
    '</section>';
  }
  window.renderPage = function(listEl, stage, opts){
    var l = list(opts);
    listEl.innerHTML = l.length ? l.map(entry).join('') : '<p class="pp-empty">No projects in this category yet.</p>';
    stage.innerHTML = panels(l, false);
    return l;
  };

  document.querySelectorAll('[data-projects-showcase]').forEach(function(c){
    window.renderShowcase(c, { limit: parseInt(c.getAttribute('data-limit') || '0', 10) || 0 });
  });
  document.querySelectorAll('[data-projects-count]').forEach(function(el){ el.textContent = window.PROJECTS.length; });
})();
