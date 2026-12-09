
// sam-script.js - SAM Company Interactive Features
document.addEventListener('DOMContentLoaded', function() {

  // ========== BUSINESS VENTURES DATABASE ==========
  const ventures = [
    {
      name: "Niribili Travels",
      industry: "Tourism & Hospitality",
      description: "Luxury tourism experiences across Bangladesh. From the mangrove forests of Sundarbans to the world's longest sea beach in Cox's Bazar. Premium guided tours, eco-resorts, and cultural expeditions.",
      website: "https://niribillisam.vercel.app",
      image: "https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=",
      founded: "2020",
      status: "Active"
    },
    {
      name: "HydroSmart ",
      industry: "Bottle company",
      description: "Smart water Bottle company .",
      website: "https://hydrosmartbd.vercel.app",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-eTtVriejH7YD3zUX-GrZ3sA9x6y_Z30eFg&s",
      founded: "2018",
      status: "Active"
    },
    {
      name: "SAM Properties",
      industry: "Real Estate",
      description: "Premium real estate developments creating luxury living spaces, commercial hubs, and sustainable communities across Dhaka and Chittagong.",
      website: "https://realestatesam.vercel.app",
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      founded: "2022",
      status: "Active"
    },
     {
      name: "Study Hub(Halfly Owned)",
      industry: "Educational Service",
      description: "Your all-in-one learning hub for smarter studying. Explore curriculum-based resources, practise with tailored questions, get AI-powered feedback, and build stronger understanding across subjects with StudyHub.",
      website: "https://eduhub-study.vercel.app",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUDCKO2E2Ejm3XqMo6-Mdnj01VaFUuzJzxCtCNZI0__A&s=10",
      founded: "2026",
      status: "Active"
    },
    {
  name: "SportPulse",
  industry: "Sports Technology & Live Sports Information",
  description: "Your all-in-one sports hub for live football and cricket scores. Follow your favourite teams and players, explore fixtures and results, track competition rankings, compare team performances, and access real-time match statistics and head-to-head records with SportPulse.",
  website: "https://sportpulse-yb4b.zai-ai.site/",
  image: "https://play-lh.googleusercontent.com/itYKpsIoqC411Xx1GX9tSJW5uK7kXKxr2ZRmoNQY5UD2IGvMQYC7ryVvbCr3tbifn_dw7zDvnL4hIm17I1bC=w526-h296-rw",
  founded: "2026",
  status: "Active"
    },

    
  ];

  // ========== RENDER BUSINESS GRID ==========
  function renderBusinessGrid(filterText = '') {
    const grid = document.getElementById('businessGrid');
    if (!grid) return;

    const filtered = ventures.filter(v =>
      v.name.toLowerCase().includes(filterText.toLowerCase()) ||
      v.industry.toLowerCase().includes(filterText.toLowerCase()) ||
      v.description.toLowerCase().includes(filterText.toLowerCase())
    );

    const statsDiv = document.getElementById('samBusinessStats');
    if (statsDiv) {
      statsDiv.innerHTML = `<p style="text-align:center; color:#D4AF37;">✨ ${filtered.length} business ventures found</p>`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<div style="text-align:center; padding:60px; color:#888;">🔍 No ventures match your search. Try "Niribili", "Hydro", or "Real Estate"</div>`;
      return;
    }

    grid.innerHTML = filtered.map(v => `
      <div class="business-card">
        <img src="${v.image}" alt="${v.name}" class="business-img" onerror="this.src='https://placehold.co/600x400/1a1a1a/D4AF37?text=${encodeURIComponent(v.name.charAt(0))}'">
        <div class="business-info">
          <span class="business-badge">${v.industry}</span>
          <h3>${v.name}</h3>
          <p>${v.description.substring(0, 120)}${v.description.length > 120 ? '...' : ''}</p>
          <p style="font-size:0.8rem; color:#666;"><i class="fas fa-calendar"></i> Founded: ${v.founded} | Status: ${v.status}</p>
          <a href="${v.website}" class="business-link" target="_blank" rel="noopener noreferrer">Visit Website →</a>
        </div>
      </div>
    `).join('');
  }

  // ========== HOME PAGE SEARCH ==========
  function setupHomeSearch() {
    const searchInput = document.getElementById('samHomeSearch');
    const searchBtn = document.getElementById('samHomeSearchBtn');
    const resultsDiv = document.getElementById('samHomeResults');

    if (!searchInput || !searchBtn) return;

    function performSearch() {
      const query = searchInput.value.trim();
      if (query === '') {
        resultsDiv.innerHTML = '';
        return;
      }

      const filtered = ventures.filter(v =>
        v.name.toLowerCase().includes(query.toLowerCase()) ||
        v.industry.toLowerCase().includes(query.toLowerCase())
      );

      if (filtered.length === 0) {
        resultsDiv.innerHTML = `<div style="background:#111; border-radius:28px; padding:20px; text-align:center; border:1px solid rgba(212,175,55,0.2);">No results found for "${query}". Try Niribili, HydroSmart, or Properties.</div>`;
        return;
      }

      resultsDiv.innerHTML = filtered.map(v => `
        <div class="search-result-card">
          <div class="search-result-left">
            <img src="${v.image}" alt="${v.name}" class="search-result-img" onerror="this.src='https://placehold.co/60x60/1a1a1a/D4AF37?text=${v.name.charAt(0)}'">
            <div class="search-result-info">
              <h4>${v.name}</h4>
              <p>${v.industry} | Founded: ${v.founded}</p>
            </div>
          </div>
          <a href="${v.website}" class="order-link-small" target="_blank" rel="noopener noreferrer">Explore →</a>
        </div>
      `).join('');
    }

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') performSearch(); });
  }

  // ========== BUSINESS PAGE SEARCH ==========
  function setupBusinessSearch() {
    const searchInput = document.getElementById('samBusinessSearch');
    const searchBtn = document.getElementById('samBusinessSearchBtn');
    if (searchInput && searchBtn) {
      const performSearch = () => renderBusinessGrid(searchInput.value.trim());
      searchBtn.addEventListener('click', performSearch);
      searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') performSearch(); });
    }
    renderBusinessGrid('');
  }

  // ========== CONTACT FORM HANDLER ==========
  const contactForm = document.getElementById('samContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('samName')?.value.trim();
      const email = document.getElementById('samEmail')?.value.trim();
      const subject = document.getElementById('samSubject')?.value.trim();
      const message = document.getElementById('samMessage')?.value.trim();

      if (!name || !email) {
        showContactFeedback('Please provide your name and email.', 'error');
        return;
      }
      if (!email.includes('@')) {
        showContactFeedback('Please enter a valid email address.', 'error');
        return;
      }

      showContactFeedback(`✨ Thank you ${name}! Your message has been sent. Our team will respond within 24 hours.`, 'success');
      contactForm.reset();
    });
  }

  function showContactFeedback(msg, type) {
    const feedbackDiv = document.getElementById('samContactFeedback');
    if (feedbackDiv) {
      feedbackDiv.innerHTML = `<div style="background: ${type === 'success' ? 'rgba(212,175,55,0.15)' : 'rgba(255,68,68,0.15)'}; padding: 14px; border-radius: 28px; color: ${type === 'success' ? '#D4AF37' : '#ff6b6b'}; margin-top: 20px; text-align:center; border:1px solid ${type === 'success' ? '#D4AF37' : '#ff6b6b'};">${msg}</div>`;
      setTimeout(() => { feedbackDiv.innerHTML = ''; }, 5000);
    }
  }

  // Initialize
  setupHomeSearch();
  setupBusinessSearch();
});
