(() => {
  // Agrega aquí los nombres de los nuevos iconos (sin extensión .svg)
  const NEW_ICONS = [
    'bluesky',
    'bot',
    'brain',
    'bug',
    'claude',
    'copilot',
    'crown',
    'css',
    'deepseek',
    'discord',
    'docker',
    'fingerprint',
    'flame',
    'gamepad',
    'gem',
    'gemini',
    'grok',
    'html',
    'js',
    'nextjs',
    'npm',
    'ollama',
    'openai',
    'perplexity',
    'python',
    'qr-code',
    'react',
    'reddit',
    'rocket',
    'sparkles',
    'spotify',
    'supabase',
    'telegram',
    'threads',
    'tiktok',
    'typescript',
    'vercel',
    'vscode',
    'wallet',
    'wand',
    'whatsapp',
    'x-twitter',
  ];

  const DEFAULTS = {
    size: 24,
    strokeWidth: 2,
    lightColor: '#111827',
    darkColor: '#f8fafc',
  };

  const state = {
    query: '',
    size: DEFAULTS.size,
    strokeWidth: DEFAULTS.strokeWidth,
    color: DEFAULTS.lightColor,
    customColor: false,
    theme: 'light',
  };

  const allIcons = Object.values(window.feather.icons).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  const newIconSet = new Set(NEW_ICONS);

  const gridEl = document.getElementById('icons-grid');
  const newSectionEl = document.getElementById('new-section');
  const newGridEl = document.getElementById('new-icons-grid');
  const newCountEl = document.getElementById('new-count');
  const newEmptyEl = document.getElementById('new-empty');
  const allCountEl = document.getElementById('all-count');
  const countEl = document.getElementById('icon-count');
  const searchInput = document.getElementById('search-input');
  const clearBtn = document.getElementById('search-clear');
  const sizeInput = document.getElementById('size-input');
  const sizeValue = document.getElementById('size-value');
  const strokeInput = document.getElementById('stroke-input');
  const strokeValue = document.getElementById('stroke-value');
  const colorInput = document.getElementById('color-input');
  const resetBtn = document.getElementById('reset-btn');
  const themeToggle = document.getElementById('theme-toggle');
  const emptyState = document.getElementById('empty-state');
  const emptyQuery = document.getElementById('empty-query');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('visible');
    }, 2000);
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  function getFilteredIcons() {
    const q = state.query.trim().toLowerCase();
    if (!q) return allIcons;

    return allIcons.filter(icon => {
      if (icon.name.toLowerCase().includes(q)) return true;
      return (icon.tags || []).some(tag => tag.toLowerCase().includes(q));
    });
  }

  function getSvgAttrs() {
    return {
      width: state.size,
      height: state.size,
      'stroke-width': state.strokeWidth,
      color: state.color,
    };
  }

  function createIconCard(icon, attrs, isNew = false) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'icon-card';
    card.title = `${icon.name}${icon.tags.length ? ` (${icon.tags.join(', ')})` : ''}`;

    if (isNew) {
      const badge = document.createElement('span');
      badge.className = 'card-badge-new';
      badge.textContent = 'NEW';
      card.appendChild(badge);
    }

    const preview = document.createElement('span');
    preview.className = 'icon-preview';
    preview.innerHTML = icon.toSvg(attrs);

    const label = document.createElement('span');
    label.className = 'icon-name';
    label.textContent = icon.name;

    card.appendChild(preview);
    card.appendChild(label);

    card.addEventListener('click', async event => {
      const snippet = event.shiftKey
        ? icon.toSvg(attrs)
        : `<i data-feather="${icon.name}"></i>`;

      try {
        await copyText(snippet);
        showToast(
          event.shiftKey
            ? `SVG de "${icon.name}" copiado`
            : `Copiado: ${snippet}`,
        );
      } catch {
        showToast('No se pudo copiar al portapapeles');
      }
    });

    return card;
  }

  function render() {
    const filtered = getFilteredIcons();
    const filteredNew = filtered.filter(icon => newIconSet.has(icon.name));
    const total = allIcons.length;
    const attrs = getSvgAttrs();

    countEl.textContent =
      filtered.length === total ? `${total}` : `${filtered.length} de ${total}`;
    allCountEl.textContent = `${filtered.length}`;
    newCountEl.textContent = `${filteredNew.length}`;

    clearBtn.hidden = !state.query;

    // Sección de nuevos iconos
    if (NEW_ICONS.length === 0) {
      newSectionEl.hidden = Boolean(state.query.trim());
      newGridEl.innerHTML = '';
      newEmptyEl.hidden = false;
    } else if (filteredNew.length === 0) {
      newSectionEl.hidden = true;
      newGridEl.innerHTML = '';
      newEmptyEl.hidden = true;
    } else {
      newSectionEl.hidden = false;
      newEmptyEl.hidden = true;
      const newFragment = document.createDocumentFragment();
      filteredNew.forEach(icon =>
        newFragment.appendChild(createIconCard(icon, attrs, true)),
      );
      newGridEl.innerHTML = '';
      newGridEl.appendChild(newFragment);
    }

    // Sección de todos los iconos
    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      emptyQuery.textContent = `"${state.query}"`;
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    const fragment = document.createDocumentFragment();
    filtered.forEach(icon =>
      fragment.appendChild(
        createIconCard(icon, attrs, newIconSet.has(icon.name)),
      ),
    );

    gridEl.innerHTML = '';
    gridEl.appendChild(fragment);
  }

  function updateThemeIcon() {
    const iconName = state.theme === 'dark' ? 'sun' : 'moon';
    themeToggle.innerHTML = window.feather.icons[iconName].toSvg({
      width: 20,
      height: 20,
    });
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    if (!state.customColor) {
      state.color = theme === 'dark' ? DEFAULTS.darkColor : DEFAULTS.lightColor;
      colorInput.value = state.color;
    }
    updateThemeIcon();
    render();
  }

  searchInput.addEventListener('input', event => {
    state.query = event.target.value;
    render();
  });

  clearBtn.addEventListener('click', () => {
    state.query = '';
    searchInput.value = '';
    searchInput.focus();
    render();
  });

  sizeInput.addEventListener('input', event => {
    state.size = Number(event.target.value);
    sizeValue.textContent = `${state.size}px`;
    render();
  });

  strokeInput.addEventListener('input', event => {
    state.strokeWidth = Number(event.target.value);
    strokeValue.textContent = `${state.strokeWidth}`;
    render();
  });

  colorInput.addEventListener('input', event => {
    state.color = event.target.value;
    state.customColor = true;
    render();
  });

  resetBtn.addEventListener('click', () => {
    state.size = DEFAULTS.size;
    state.strokeWidth = DEFAULTS.strokeWidth;
    state.customColor = false;
    state.color =
      state.theme === 'dark' ? DEFAULTS.darkColor : DEFAULTS.lightColor;

    sizeInput.value = String(state.size);
    sizeValue.textContent = `${state.size}px`;
    strokeInput.value = String(state.strokeWidth);
    strokeValue.textContent = `${state.strokeWidth}`;
    colorInput.value = state.color;
    render();
  });

  themeToggle.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  document.addEventListener('keydown', event => {
    if (
      event.key === '/' &&
      document.activeElement !== searchInput &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      event.preventDefault();
      searchInput.focus();
    } else if (event.key === 'Escape' && document.activeElement === searchInput) {
      state.query = '';
      searchInput.value = '';
      searchInput.blur();
      render();
    }
  });

  window.feather.replace();
  applyTheme('light');
})();
