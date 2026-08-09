const board = document.getElementById('chessboard');
if (board) {
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const sq = document.createElement('div');
      sq.className = `chess-square ${(row + col) % 2 === 0 ? 'light' : 'dark'}`;
      board.appendChild(sq);
    }
  }
}

const countdownEl = document.getElementById('countdown');
if (countdownEl) {
  const resetAt = new Date();
  resetAt.setHours(24, 0, 0, 0);

  function tick() {
    const diff = Math.max(0, resetAt - new Date());
    const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    countdownEl.textContent = `${h}:${m}:${s}`;
    if (diff <= 0) resetAt.setDate(resetAt.getDate() + 1);
  }
  tick();
  setInterval(tick, 1000);
}

const form = document.getElementById('signup-form');
if (form) {
  const success = document.getElementById('form-success');
  const rules = {
    name: (v) => v.trim().length > 1,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    rating: (v) => v === '' || (Number(v) >= 0 && Number(v) <= 3500),
    terms: (v, field) => field.checked,
  };
  const messages = {
    name: 'Please enter your full name.',
    email: 'Please enter a valid email address.',
    rating: 'Rating must be between 0 and 3500.',
    terms: 'You must agree to the Terms and Privacy Policy.',
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    Object.keys(rules).forEach((name) => {
      const field = form.elements[name];
      const errorEl = document.getElementById(`${name}-error`);
      const ok = rules[name](field.value, field);
      if (!ok) {
        valid = false;
        if (errorEl) errorEl.textContent = messages[name];
        field.setAttribute('aria-invalid', 'true');
      } else {
        if (errorEl) errorEl.textContent = '';
        field.removeAttribute('aria-invalid');
      }
    });

    if (!valid) return;

    form.querySelectorAll('input, button').forEach((el) => {
      el.disabled = true;
    });
    if (success) success.hidden = false;
    form.reset();
  });
}
