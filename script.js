document.addEventListener('DOMContentLoaded', function () {
  // Preload all product image poses and colors to avoid first-change delay
  (function preloadImages() {
    const sources = [
      'Images/1.png', 'Images/1_2.png',
      'Images/2.png', 'Images/2_2.png'
    ];
    sources.forEach((src) => { const img = new Image(); img.decoding = 'async'; img.src = src; });
  })();

  // Force eager loading of visible product images
  document.querySelectorAll('.product-card img').forEach((im) => {
    im.setAttribute('loading', 'eager');
    im.setAttribute('decoding', 'async');
  });
  // Handle navbar dropdown items for products
  document.querySelectorAll('#productsDropdown ~ .dropdown-menu .dropdown-item').forEach((item) => {
    item.addEventListener('click', function (e) {
      const sel = this.getAttribute('data-target') || this.getAttribute('href');
      if (!sel || !sel.startsWith('#')) return;
      const target = document.querySelector(sel);
      if (!target) return;
      e.preventDefault();
      const navEl = document.querySelector('.navbar');
      const navH = navEl ? navEl.getBoundingClientRect().height : 0;
      const rect = target.getBoundingClientRect();
      const absoluteTop = rect.top + window.pageYOffset - Math.max(0, navH + 12);
      window.scrollTo({ top: absoluteTop, behavior: 'smooth' });

      // Close the dropdown
      try {
        const toggle = document.getElementById('productsDropdown');
        if (toggle) bootstrap.Dropdown.getOrCreateInstance(toggle).hide();
      } catch (_) {}

      // Close mobile nav if open
      const nav = document.getElementById('nav');
      if (nav && nav.classList.contains('show')) {
        try { bootstrap.Collapse.getOrCreateInstance(nav).hide(); } catch (_) { nav.classList.remove('show'); }
      }
    });
  });
  function applyOwnerMode(enabled) {
    document.querySelectorAll('.qty').forEach((el) => {
      el.disabled = !enabled;
    });
    const btn = document.getElementById('owner-btn');
    if (btn) btn.textContent = enabled ? 'إيقاف التعديل' : 'تعديل الكميات';
  }

  const params = new URLSearchParams(window.location.search);
  let ownerMode = params.get('owner') === '1' || localStorage.getItem('ownerMode') === '1';
  applyOwnerMode(ownerMode);

  document.addEventListener('input', function (e) {
    if (e.target && e.target.classList.contains('qty')) {
      let v = parseInt(e.target.value || '1', 10) || 1;
      if (v < 1) v = 1;
      e.target.value = v;
    }
  });

  const ownerBtn = document.getElementById('owner-btn');
  if (ownerBtn) {
    ownerBtn.addEventListener('click', function () {
      ownerMode = !ownerMode;
      localStorage.setItem('ownerMode', ownerMode ? '1' : '0');
      applyOwnerMode(ownerMode);
    });
  }

  document.querySelectorAll('.product-card').forEach((card) => {
    const img = card.querySelector('img');
    if (!img) return;

    let swatches = card.querySelector('.color-swatches');
    if (!swatches) {
      swatches = document.createElement('div');
      swatches.className = 'color-swatches d-flex align-items-center justify-content-center gap-2 mt-2';

      const label = document.createElement('span');
      label.textContent = 'اللون:';
      label.className = 'small text-muted';
      label.style.marginInlineStart = '0.25rem';

      const sw1 = document.createElement('button');
      sw1.type = 'button';
      sw1.className = 'swatch';
      sw1.setAttribute('aria-label', 'أسود');
      sw1.dataset.src = 'Images/1.png';

      const sw2 = document.createElement('button');
      sw2.type = 'button';
      sw2.className = 'swatch';
      sw2.setAttribute('aria-label', 'بني');
      sw2.dataset.src = 'Images/2.png';

      const wrapper = document.createElement('div');
      wrapper.className = 'd-flex align-items-center gap-2';
      wrapper.appendChild(sw1);
      wrapper.appendChild(sw2);

      const body = card.querySelector('.card-body');
      const host = body || card;
      const row = document.createElement('div');
      row.className = 'mt-2';
      row.appendChild(label);
      row.appendChild(wrapper);

      swatches.appendChild(row);
      host.appendChild(swatches);

      const m = (img.getAttribute('src') || '').match(/Images\/(1|2)(?:_2)?\.png$/);
      let color = '2';

      function srcFor(c, p) { return `Images/${c}${p === 1 ? '_2' : ''}.png`; }

      let stack = card.querySelector('.img-stack');
      if (!stack) {
        stack = document.createElement('div');
        stack.className = 'img-stack';
        const pose1 = img;
        pose1.classList.add('pose1', 'card-img-top');
        const pose2 = img.cloneNode(true);
        pose2.classList.add('pose2', 'card-img-top');
        pose2.setAttribute('loading', 'eager');
        pose2.setAttribute('decoding', 'async');
        img.parentNode.insertBefore(stack, img);
        stack.appendChild(pose1);
        stack.appendChild(pose2);
        stack.addEventListener('mouseenter', () => { card.classList.add('hovering'); });
        stack.addEventListener('mouseleave', () => { card.classList.remove('hovering'); });
      }

      const pose1Img = stack.querySelector('img.pose1');
      const pose2Img = stack.querySelector('img.pose2');
      pose1Img.src = srcFor(color, 0);
      pose2Img.src = srcFor(color, 1);
      pose1Img.style.removeProperty('opacity');
      pose2Img.style.removeProperty('opacity');

      const titleEl = card.querySelector('.card-body h5');
      if (titleEl) {
        const mnum = titleEl.textContent.match(/[٠-٩\.]+/);
        if (mnum) {
          const western = mnum[0].replace(/[٠-٩]/g, (d) => '0123456789'["٠١٢٣٤٥٦٧٨٩".indexOf(d)]);
          const num = parseFloat(western);
          if (!isNaN(num)) {
            const minS = 4, maxS = 21;
            const clamped = Math.max(minS, Math.min(num, maxS));
            const t = (clamped - minS) / (maxS - minS);
            // Wider spread: make small sizes noticeably smaller and big sizes larger
            let scale = 0.55 + t * 1.05; // 0.55 .. 1.60
            if (num <= 4.5) scale = Math.min(scale, 0.5); // tiny ones even smaller
            if (num >= 18) scale += 0.08; // slight boost for the largest sizes
            stack.style.setProperty('--size-scale', String(scale.toFixed(3)));
          }
        }
      }

      function setActiveColor(c) {
        [sw1, sw2].forEach((b) => b.classList.toggle('active', b.dataset.src === srcFor(c, 0)));
      }
      setActiveColor(color);

      [sw1, sw2].forEach((b) => {
        b.addEventListener('click', () => {
          color = b.dataset.src.includes('/2.png') ? '2' : '1';
          pose1Img.src = srcFor(color, 0);
          pose2Img.src = srcFor(color, 1);
          setActiveColor(color);
          pose1Img.style.removeProperty('opacity');
          pose2Img.style.removeProperty('opacity');
        });
      });
    }
  });
});
