// StreamBox demo interactions
(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // Year
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Data samples (royalty-free images via Unsplash)
  const sampleData = {
    trending: [
      { title: 'Night City', img: 'https://images.unsplash.com/photo-1518771781521-3b61a50e61fa?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Mystic River', img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Neon Runner', img: 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Lost Island', img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Solar Odyssey', img: 'https://images.unsplash.com/photo-1517976487492-576ce9b77e0c?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Shadow Ops', img: 'https://images.unsplash.com/photo-1496302662116-25d4a2b1c5a8?q=80&w=1600&auto=format&fit=crop' }
    ],
    movies: [
      { title: 'Aurora', img: 'https://images.unsplash.com/photo-1519682577862-22b62b24e493?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Crimson Peak', img: 'https://images.unsplash.com/photo-1485095329183-d0797cdc5676?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Deep Blue', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Drift', img: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Edge of Time', img: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop' }
    ],
    series: [
      { title: 'The Loop', img: 'https://images.unsplash.com/photo-1515165562835-c3b8c8a01fb1?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Pulse', img: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Binary', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Rift', img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop' },
      { title: 'Quantum', img: 'https://images.unsplash.com/photo-1500534314211-ef2c3c89a4a1?q=80&w=1600&auto=format&fit=crop' }
    ]
  };

  function createCard(item, idx) {
    const card = document.createElement('article');
    card.className = 'card';
    card.setAttribute('role', 'listitem');
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}" loading="lazy" />
      <div class="card-info">
        <span class="badge">${idx + 1}</span>
        <span class="mini">${item.title}</span>
      </div>
    `;
    return card;
  }

  function populateRows() {
    $$('.row').forEach(row => {
      const key = row.getAttribute('data-row');
      const container = $('.row-content', row);
      container.innerHTML = '';
      (sampleData[key] || []).forEach((item, i) => container.appendChild(createCard(item, i)));
    });
  }

  function setupArrows() {
    $$('.row').forEach(row => {
      const scroller = $('.row-content', row);
      $$('.arrow', row).forEach(btn => {
        const dir = parseInt(btn.getAttribute('data-dir'), 10);
        btn.addEventListener('click', () => {
          const step = scroller.clientWidth * 0.9 * dir;
          scroller.scrollBy({ left: step, behavior: 'smooth' });
        });
      });
    });
  }

  function setupCTA() {
    const startBtn = $('#ctaStart');
    const emailInput = $('#email');
    if (!startBtn) return;
    startBtn.addEventListener('click', () => {
      const email = (emailInput?.value || '').trim();
      // Basic email check (not strict, only for demo)
      const ok = !email || /.+@.+\..+/.test(email);
      if (!ok) {
        emailInput?.focus();
        emailInput?.setAttribute('aria-invalid', 'true');
        return;
      }
      document.querySelector('.rows')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  populateRows();
  setupArrows();
  setupCTA();
})();
