// ============================================================
// ADNestor v2 - Light Theme Premium App
// Friendly genetic analysis with humor & recommendations
// ============================================================

const APP = {
  currentPage: 'home',
  currentTab: 'home',

  moduleConfig: {
    nutrition:    { icon: '🥗', emoji: '🍽️', name: 'Nutrición y Alimentación', short: 'Nutrición',    color: '#10b981', bg: '#ecfdf5' },
    sport:        { icon: '🏋️', emoji: '💪', name: 'Deporte y Rendimiento',     short: 'Deporte',     color: '#f59e0b', bg: '#fffbeb' },
    health:       { icon: '❤️', emoji: '🏥', name: 'Salud y Bienestar',         short: 'Salud',       color: '#ef4444', bg: '#fef2f2' },
    pharma:       { icon: '💊', emoji: '💉', name: 'Farmacogenética',           short: 'Fármacos',    color: '#8b5cf6', bg: '#f5f3ff' },
    personality:  { icon: '🧠', emoji: '🎭', name: 'Personalidad y Rasgos',     short: 'Personalidad', color: '#ec4899', bg: '#fdf2f8' },
    longevity:    { icon: '⏳', emoji: '🧓', name: 'Longevidad',                short: 'Longevidad',  color: '#0d9488', bg: '#f0fdfa' },
  },

  // Friendly texts by SNP name patterns - humor + plain language
  friendlyTexts: {
    'Lactosa': {
      emoji: '🥛',
      resultMap: {
        optimal: { text: 'Tolerante a la lactosa', friendly: 'Puedes tomarte ese café con leche sin dramas. Tu cuerpo sigue produciendo lactasa como cuando eras bebé. ¡Bravo!' },
        moderate: { text: 'Tolerancia parcial', friendly: 'Medio tolerante. Un yogur sí, un litro de leche... mejor no tentar a la suerte.' },
        risk: { text: 'Intolerante a la lactosa', friendly: 'Tu cuerpo dice "gracias, pero no" a la lactosa. Las alternativas vegetales son tus amigas. El queso curado suele ir bien porque tiene menos lactosa.' },
      }
    },
    'Gluten': {
      emoji: '🌾',
      resultMap: {
        optimal: { text: 'Bajo riesgo celíaco', friendly: 'Tu genética no muestra predisposición a celiaquía. Pero recuerda, sin gluten no es automáticamente más sano.' },
        risk: { text: 'Riesgo aumentado de celiaquía', friendly: 'Tienes variantes genéticas asociadas a celiaquía. No significa que la tengas, pero vale la pena hablarlo con tu médico si tienes síntomas digestivos.' },
      }
    },
    'Cafeína': {
      emoji: '☕',
      resultMap: {
        optimal: { text: 'Metabolismo rápido', friendly: '¡Puedes tomarte ese espresso doble! Tu hígado metaboliza la cafeína rápidamente. No te quita el sueño fácilmente.' },
        moderate: { text: 'Metabolismo normal', friendly: 'Metabolizas la cafeína a ritmo normal. Un par de cafés al día van bien, pero no te pases por la tarde.' },
        risk: { text: 'Metabolismo lento', friendly: 'Eres de los que se toman un café a las 16h y a las 2am siguen contando ovejitas. Mejor limitar a 1-2 tazas por la mañana.' },
      }
    },
    'Alcohol': {
      emoji: '🍷',
      resultMap: {
        optimal: { text: 'Metabolismo eficiente', friendly: 'Tu cuerpo gestiona el alcohol de forma estándar. Esto NO es carta blanca para excederte.' },
        moderate: { text: 'Metabolismo variable', friendly: 'Tu genética muestra un metabolismo mixto del alcohol. Moderación es la clave.' },
        risk: { text: 'Sensibilidad al alcohol', friendly: 'Tu cuerpo tarda más en procesar el alcohol. Puede que notes más los efectos con menos cantidad. Ojo con las cenas de empresa.' },
      }
    },
    'Vitamina D': {
      emoji: '☀️',
      resultMap: {
        optimal: { text: 'Niveles normales', friendly: 'Tu genética favorece buenos niveles de vitamina D. Aun así, un poco de sol no viene mal.' },
        risk: { text: 'Tendencia a deficiencia', friendly: 'Tu genética te predispone a niveles bajos de vitamina D. Sal a pasear al sol 15 min al día y habla con tu médico sobre suplementación.' },
      }
    },
    'Omega': {
      emoji: '🐟',
      resultMap: {
        optimal: { text: 'Buen metabolismo', friendly: 'Tu cuerpo convierte bien los omega-3. Salmón, nueces y aguacate son tus aliados.' },
        risk: { text: 'Conversión reducida', friendly: 'Tu cuerpo no convierte tan bien los omega-3 vegetales. Mejor apostar por fuentes directas como pescado azul o suplementos de EPA/DHA.' },
      }
    },
    'Colesterol': {
      emoji: '🫀',
      resultMap: {
        optimal: { text: 'Regulación normal', friendly: 'Tu genética no aumenta significativamente tu colesterol. La dieta y ejercicio siguen siendo la clave.' },
        risk: { text: 'Tendencia a colesterol alto', friendly: 'Tu genética favorece niveles altos de colesterol. Dieta mediterránea, ejercicio regular y revisiones periódicas. Tu médico es tu amigo aquí.' },
      }
    },
    'APOE': {
      emoji: '🧬',
    },
    'Resistencia': {
      emoji: '🏃',
      resultMap: {
        optimal: { text: 'Alta capacidad aeróbica', friendly: '¡Naciste para correr! Tu genética favorece la resistencia cardiovascular. Maratones, ciclismo o natación son lo tuyo.' },
        moderate: { text: 'Capacidad mixta', friendly: 'Ni velocista puro ni maratoniano nato. Eres versátil, puedes rendir bien en deportes mixtos.' },
        risk: { text: 'Menor capacidad aeróbica', friendly: 'La resistencia pura no es tu fuerte genético, pero el entrenamiento puede mejorar mucho esto. No te rindas.' },
      }
    },
    'Fuerza': {
      emoji: '💪',
      resultMap: {
        optimal: { text: 'Predisposición a fuerza', friendly: 'Tu genética favorece la potencia muscular. Halterofilia, CrossFit o sprints pueden ser tu fuerte.' },
        moderate: { text: 'Potencia mixta', friendly: 'Equilibrio entre fuerza y resistencia. Los deportes de equipo como fútbol o básquet te van bien.' },
      }
    },
    'Lesiones': {
      emoji: '🦴',
      resultMap: {
        optimal: { text: 'Tejidos resistentes', friendly: 'Tus tendones y ligamentos tienen buena base genética. Pero calienta siempre, que la genética no es armadura.' },
        risk: { text: 'Mayor riesgo de lesiones', friendly: 'Tu genética sugiere más cuidado con tendones y articulaciones. Calentamiento largo, estiramientos y trabajo preventivo son fundamentales.' },
      }
    },
    'Recuperación': {
      emoji: '😴',
      resultMap: {
        optimal: { text: 'Recuperación rápida', friendly: 'Te recuperas rápido del ejercicio. Tu cuerpo gestiona bien el daño muscular y la inflamación post-entrenamiento.' },
        risk: { text: 'Recuperación lenta', friendly: 'Tu cuerpo necesita más tiempo entre sesiones intensas. Dale importancia al descanso, el sueño y la nutrición post-entreno.' },
      }
    },
    'Alzheimer': {
      emoji: '🧠',
      resultMap: {
        risk: { text: 'Mayor riesgo asociado a APOE', friendly: 'El alelo APOE-ε4 está asociado a mayor riesgo de Alzheimer. Esto NO es un diagnóstico. Dieta mediterránea, ejercicio y actividad mental son protectores demostrados.' },
      }
    },
    'Diabetes': {
      emoji: '🩸',
      resultMap: {
        optimal: { text: 'Bajo riesgo', friendly: 'Tu genética no muestra un riesgo elevado de diabetes tipo 2. Mantén hábitos saludables y estarás bien.' },
        risk: { text: 'Riesgo aumentado', friendly: 'Algunas variantes sugieren más predisposición a diabetes tipo 2. Ejercicio regular y control de peso son la mejor prevención.' },
      }
    },
    'CYP2C19': {
      emoji: '💊',
      resultMap: {
        optimal: { text: 'Metabolizador normal', friendly: 'Procesas fármacos como clopidogrel, omeprazol y antidepresivos ISRS a ritmo estándar. Dosis habituales suelen funcionar.' },
        moderate: { text: 'Metabolizador intermedio', friendly: 'Metabolizas algunos fármacos más lento de lo normal. Tu médico podría considerar ajustar dosis de ciertos medicamentos.' },
        risk: { text: 'Metabolizador pobre/ultrarrápido', friendly: 'Tu cuerpo procesa ciertos fármacos de forma atípica. Esto es MUY útil para tu médico. Comparte este resultado.' },
      }
    },
    'CYP2D6': {
      emoji: '🧪',
      resultMap: {
        optimal: { text: 'Metabolizador normal', friendly: 'Procesas la codeína, tramadol y muchos antidepresivos a velocidad estándar. Todo OK con las dosis habituales.' },
        moderate: { text: 'Metabolizador intermedio', friendly: 'Algunos analgésicos y antidepresivos pueden necesitar ajuste. Lleva esta info a tu próxima consulta médica.' },
        risk: { text: 'Metabolizador atípico', friendly: '¡Dato importante para tu médico! Tu cuerpo procesa ciertos medicamentos de forma diferente. Puede necesitar dosis ajustadas.' },
      }
    },
    'Warfarina': {
      emoji: '💉',
      resultMap: {
        optimal: { text: 'Sensibilidad normal', friendly: 'Tu genética sugiere respuesta estándar a warfarina. Dosis habituales deberían funcionar.' },
        risk: { text: 'Alta sensibilidad', friendly: 'Podrías necesitar dosis menores de warfarina u otros anticoagulantes. Información valiosa si algún día los necesitas.' },
      }
    },
    'Sueño': {
      emoji: '😴',
      resultMap: {
        optimal: { text: 'Buen ritmo circadiano', friendly: 'Tu genética favorece un sueño reparador. Sigue manteniendo buenos hábitos de sueño.' },
        morning: { text: 'Cronotipo matutino', friendly: '¡Eres de los que madruga! Tu reloj biológico dice que las mañanas son tu momento. Aprovecha esas primeras horas para lo importante.' },
        evening: { text: 'Cronotipo vespertino', friendly: 'Eres búho, no alondra. Tu cerebro rinde mejor por las tardes-noches. No te sientas culpable por no ser "early bird".' },
      }
    },
    'Empatía': {
      emoji: '🤝',
      resultMap: {
        optimal: { text: 'Alta sensibilidad social', friendly: 'Tu genética te predispone a ser más empático. Sientes más lo que sienten los demás. Es un superpoder (que a veces agota).' },
      }
    },
    'Estrés': {
      emoji: '😰',
      resultMap: {
        optimal: { text: 'Buena gestión del estrés', friendly: 'Tu genética ayuda a gestionar el cortisol de forma eficiente. Pero eso no significa que seas inmune al estrés, ¡cuídate!' },
        risk: { text: 'Mayor sensibilidad al estrés', friendly: 'Tu genética te hace más reactivo al estrés. Meditación, ejercicio y técnicas de respiración son especialmente útiles para ti.' },
      }
    },
    'Telómeros': {
      emoji: '🧬',
      resultMap: {
        optimal: { text: 'Buena longitud telomérica', friendly: 'Tus "tapones" cromosómicos están bien. Los telómeros largos se asocian a envejecimiento más lento. ¡Sigue cuidándote!' },
        risk: { text: 'Telómeros más cortos', friendly: 'Tu genética sugiere telómeros algo más cortos. El ejercicio, la dieta y reducir el estrés pueden ayudar a protegerlos.' },
      }
    },
    'Inflamación': {
      emoji: '🔥',
      resultMap: {
        optimal: { text: 'Respuesta inflamatoria normal', friendly: 'Tu cuerpo gestiona bien la inflamación. Omega-3, frutas y verduras ayudan a mantenerlo así.' },
        risk: { text: 'Tendencia proinflamatoria', friendly: 'Tu genética favorece una respuesta inflamatoria algo más intensa. Dieta antiinflamatoria (mediterránea) y omega-3 son tus mejores aliados.' },
      }
    },
  },

  // ============================================================
  // INIT
  // ============================================================
  init() {
    this.renderHome();
    this.renderModulesPage();
    this.bindNavigation();
    this.bindTabs();
    this.bindSearch();
    window.addEventListener('popstate', () => this.handleBack());
  },

  // ============================================================
  // NAVIGATION
  // ============================================================
  bindNavigation() {
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const page = btn.dataset.page;
        this.showPage(page);
        // Reset tabs to home when going to home
        if (page === 'home') this.setActiveTab('home');
      });
    });
  },

  bindTabs() {
    document.querySelectorAll('.tab-pill').forEach(tab => {
      tab.addEventListener('click', () => {
        const tabId = tab.dataset.tab;
        this.setActiveTab(tabId);
        if (tabId === 'home') {
          this.showPage('home');
        } else {
          this.openModuleSection(tabId);
        }
      });
    });
  },

  bindSearch() {
    const input = document.getElementById('search-input');
    let timeout;
    input.addEventListener('input', () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => this.doSearch(input.value.trim()), 200);
    });
  },

  setActiveTab(tabId) {
    document.querySelectorAll('.tab-pill').forEach(t => t.classList.remove('active'));
    const active = document.querySelector(`.tab-pill[data-tab="${tabId}"]`);
    if (active) {
      active.classList.add('active');
      active.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    this.currentTab = tabId;
  },

  showPage(pageId, pushState = true) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById(`page-${pageId}`);
    if (page) page.classList.add('active');

    // Update bottom nav
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navMap = { home: 'home', modules: 'modules', settings: 'settings', 'module-section': 'home', 'trait-detail': 'home', search: 'home' };
    const navId = navMap[pageId] || 'home';
    const navItem = document.querySelector(`.nav-item[data-page="${navId}"]`);
    if (navItem) navItem.classList.add('active');

    // Show/hide greeting and search based on page
    const showGreeting = ['home', 'search'].includes(pageId);
    const greeting = document.querySelector('.greeting-section');
    const search = document.querySelector('.search-wrap');
    if (greeting) greeting.style.display = showGreeting ? '' : 'none';
    if (search) search.style.display = showGreeting ? '' : 'none';

    // Show/hide tabs based on page
    const showTabs = ['home', 'module-section', 'search'].includes(pageId);
    const tabs = document.querySelector('.tabs-container');
    if (tabs) tabs.style.display = showTabs ? '' : 'none';

    this.currentPage = pageId;
    window.scrollTo(0, 0);

    if (pushState) {
      history.pushState({ page: pageId }, '', `#${pageId}`);
    }
  },

  handleBack() {
    const state = history.state;
    if (state && state.page) {
      this.showPage(state.page, false);
    } else {
      this.showPage('home', false);
    }
  },

  // ============================================================
  // SEARCH
  // ============================================================
  doSearch(query) {
    if (!query || query.length < 2) {
      if (this.currentPage === 'search') this.showPage('home');
      return;
    }

    const q = query.toLowerCase();
    const allResults = [];

    for (const [modKey, results] of Object.entries(GENETIC_DATA.results)) {
      results.forEach(r => {
        const searchStr = `${r.name} ${r.gene} ${r.rsid} ${r.description} ${r.interpretation}`.toLowerCase();
        if (searchStr.includes(q)) {
          allResults.push({ ...r, moduleKey: modKey });
        }
      });
    }

    const page = document.getElementById('page-search');
    if (allResults.length === 0) {
      page.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <p>No encontramos "${query}" en tu ADN.<br>Prueba con otro término.</p>
        </div>
      `;
    } else {
      let html = `<div class="section-header mt-0"><h2>${allResults.length} resultado${allResults.length > 1 ? 's' : ''}</h2></div>`;
      html += '<div class="trait-list">';
      allResults.forEach(r => {
        const config = this.moduleConfig[r.moduleKey];
        html += this.renderTraitItem(r, config);
      });
      html += '</div>';
      page.innerHTML = html;
    }

    this.showPage('search');
  },

  // ============================================================
  // RENDER HOME
  // ============================================================
  renderHome() {
    const data = GENETIC_DATA;
    const meta = data.metadata;

    // Stats
    document.getElementById('stat-snps').textContent = (meta.total_valid_snps / 1000).toFixed(0) + 'K';
    document.getElementById('stat-analyzed').textContent = meta.snps_found;

    // APOE featured card
    this.renderAPOE();

    // Highlights
    this.renderHighlights();

    // Home sections (one carousel per module)
    this.renderHomeSections();
  },

  renderAPOE() {
    const apoe = GENETIC_DATA.apoe;
    const container = document.getElementById('featured-apoe');

    let riskText = '';
    if (apoe.type.includes('ε4')) {
      riskText = 'Portador de ε4. Esto es relevante para tu salud cardiovascular y neurológica. Dieta mediterránea, ejercicio y omega-3 son tus mejores aliados.';
    } else if (apoe.type === 'ε3/ε3') {
      riskText = 'El genotipo más común. Sin riesgo elevado asociado. ¡Sigue cuidándote como hasta ahora!';
    } else {
      riskText = apoe.description;
    }

    container.innerHTML = `
      <div class="featured-badge">Hallazgo importante</div>
      <div class="featured-emoji">🧬</div>
      <h3>APOE ${apoe.type}</h3>
      <p>${riskText}</p>
      <div class="featured-meta">rs429358: ${apoe.rs429358} · rs7412: ${apoe.rs7412}</div>
    `;
  },

  renderHighlights() {
    const container = document.getElementById('highlights-home');
    const highlights = GENETIC_DATA.highlights;
    let html = '';

    highlights.slice(0, 6).forEach(h => {
      const isWarning = h.type === 'warning';
      const icon = isWarning ? '⚠️' : '✅';
      const cls = isWarning ? 'warning' : 'positive';

      // Try to get a friendlier text
      const friendly = this.getFriendlyHighlight(h);

      html += `
        <div class="highlight-card ${cls}">
          <div class="hl-icon">${icon}</div>
          <div class="hl-content">
            <div class="hl-gene">${h.name}</div>
            <div class="hl-text">${friendly || h.text}</div>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  },

  getFriendlyHighlight(h) {
    // Try to find a matching friendly text
    for (const [key, data] of Object.entries(this.friendlyTexts)) {
      if (h.name && h.name.includes(key) && data.resultMap) {
        const level = h.type === 'warning' ? 'risk' : 'optimal';
        const match = data.resultMap[level];
        if (match) return match.friendly;
      }
    }
    return null;
  },

  renderHomeSections() {
    const container = document.getElementById('home-sections');
    let html = '';

    for (const [key, config] of Object.entries(this.moduleConfig)) {
      const results = GENETIC_DATA.results[key];
      if (!results || results.length === 0) continue;

      // Only show found results
      const found = results.filter(r => r.level !== 'not_found');
      if (found.length === 0) continue;

      html += `
        <div class="section-header">
          <h2>${config.icon} ${config.short}</h2>
          <span class="see-all" onclick="APP.openModuleSection('${key}')">${found.length} resultados ›</span>
        </div>
        <div class="carousel">
      `;

      found.slice(0, 6).forEach(r => {
        const friendly = this.getFriendlyForResult(r);
        const emoji = friendly.emoji || config.icon;
        const bgColor = config.bg;

        html += `
          <div class="carousel-card" onclick="APP.openTraitDetail('${key}', '${r.rsid}')">
            <div class="cc-image" style="background:${bgColor}">
              ${emoji ? `<span style="font-size:46px">${emoji}</span>` : ''}
              ${r.score !== null && r.score <= 35 ? '<div class="cc-badge">Atención</div>' : ''}
              ${r.score !== null && r.score >= 75 ? '<div class="cc-badge" style="background:var(--green)">Óptimo</div>' : ''}
            </div>
            <div class="cc-body">
              <div class="cc-title">${r.name}</div>
              <div class="cc-desc">${friendly.shortText || r.interpretation || r.description || ''}</div>
            </div>
          </div>
        `;
      });

      html += '</div>';
    }

    container.innerHTML = html;
  },

  // ============================================================
  // MODULE SECTION PAGE (clicking a tab or "see all")
  // ============================================================
  openModuleSection(moduleKey) {
    const config = this.moduleConfig[moduleKey];
    const summary = GENETIC_DATA.module_summaries[moduleKey];
    const results = GENETIC_DATA.results[moduleKey];

    if (!config || !results) return;

    this.setActiveTab(moduleKey);
    const page = document.getElementById('page-module-section');

    // Group by subcategory
    const grouped = {};
    results.forEach(r => {
      if (r.level === 'not_found') return;
      const sub = r.subcategory || 'General';
      if (!grouped[sub]) grouped[sub] = [];
      grouped[sub].push(r);
    });

    let html = `
      <div class="section-header mt-0">
        <h2>${config.icon} ${config.name}</h2>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:16px">
        <span class="badge badge-optimal">✓ ${summary.optimal_variants} óptimas</span>
        <span class="badge badge-risk">⚠ ${summary.risk_variants} riesgo</span>
        <span class="badge badge-info">${summary.total_analyzed} total</span>
      </div>
    `;

    for (const [subcat, items] of Object.entries(grouped)) {
      html += `
        <div class="section-header" style="padding-top:8px">
          <h2 style="font-size:17px">${subcat}</h2>
        </div>
        <div class="trait-list">
      `;

      items.forEach(r => {
        html += this.renderTraitItem(r, config);
      });

      html += '</div>';
    }

    page.innerHTML = html;
    this.showPage('module-section');
  },

  renderTraitItem(r, config) {
    const friendly = this.getFriendlyForResult(r);
    const emoji = friendly.emoji || config.icon;
    const iconBg = config.bg;
    const levelIcon = this.getLevelCheckmarks(r.level, r.score);

    return `
      <div class="trait-item" onclick="APP.openTraitDetail('${r.category}', '${r.rsid}')">
        <div class="trait-icon" style="background:${iconBg}">${emoji}</div>
        <div class="trait-info">
          <div class="trait-name">
            <span class="check-marks">${levelIcon}</span>
            ${r.name}
          </div>
          <div class="trait-desc">${friendly.shortText || r.interpretation || ''}</div>
        </div>
        <div class="trait-chevron">›</div>
      </div>
    `;
  },

  getLevelCheckmarks(level, score) {
    if (score === null) return '—';
    if (score >= 70) return '✓✓';
    if (score >= 45) return '✓';
    return '!';
  },

  // ============================================================
  // TRAIT DETAIL PAGE (individual SNP)
  // ============================================================
  openTraitDetail(moduleKey, rsid) {
    const config = this.moduleConfig[moduleKey];
    const results = GENETIC_DATA.results[moduleKey];
    const result = results.find(r => r.rsid === rsid);

    if (!result) return;

    const page = document.getElementById('page-trait-detail');
    const friendly = this.getFriendlyForResult(result);
    const emoji = friendly.emoji || config.icon;
    const scoreLevel = this.getScoreLevel(result.score);
    const resultText = friendly.resultText || result.interpretation || 'Resultado disponible';
    const friendlyDesc = friendly.friendly || result.description || '';
    const recommendation = friendly.recommendation || this.getGenericRecommendation(result);

    // Traffic light state
    const isRisk = scoreLevel === 'risk';
    const isModerate = scoreLevel === 'moderate';
    const isOptimal = scoreLevel === 'optimal';

    // Genotype badge color
    const genoColor = isRisk ? 'var(--red)' : isModerate ? 'var(--amber)' : 'var(--green)';
    const genoBg = isRisk ? 'var(--red-bg)' : isModerate ? 'var(--amber-bg)' : 'var(--green-bg)';

    let html = `
      <button class="detail-back" onclick="APP.goBackFromDetail('${moduleKey}')">
        <span class="back-arrow">‹</span> ${config.short}
      </button>

      <div class="detail-hero">
        <div class="color-bar" style="background:${config.color}"></div>
        <div class="detail-emoji">${emoji}</div>

        <div class="traffic-light">
          <div class="traffic-dot risk-dot ${isRisk ? 'active' : ''}"></div>
          <div class="traffic-dot moderate-dot ${isModerate ? 'active' : ''}"></div>
          <div class="traffic-dot optimal-dot ${isOptimal ? 'active' : ''}"></div>
        </div>

        <div class="result-label">Tu genética te predispone a:</div>
        <div class="result-value">${resultText}</div>

        <div class="result-genotype" style="color:${genoColor};background:${genoBg}">
          Genotipo: ${result.your_genotype}
        </div>
      </div>

      <div class="accordion-list">
        <div class="accordion-item open">
          <button class="accordion-header" onclick="APP.toggleAccordion(this)">
            ¿Qué significa mi resultado?
            <span class="acc-icon">▾</span>
          </button>
          <div class="accordion-body">
            <p>${friendlyDesc}</p>
          </div>
        </div>

        <div class="accordion-item">
          <button class="accordion-header" onclick="APP.toggleAccordion(this)">
            Recomendación
            <span class="acc-icon">▾</span>
          </button>
          <div class="accordion-body">
            <p>${recommendation}</p>
          </div>
        </div>

        <div class="accordion-item">
          <button class="accordion-header" onclick="APP.toggleAccordion(this)">
            Datos técnicos
            <span class="acc-icon">▾</span>
          </button>
          <div class="accordion-body">
            <div class="detail-row">
              <span class="label">SNP</span>
              <span class="value">${result.rsid}</span>
            </div>
            <div class="detail-row">
              <span class="label">Gen</span>
              <span class="value">${result.gene}</span>
            </div>
            <div class="detail-row">
              <span class="label">Cromosoma</span>
              <span class="value">${result.chromosome || 'N/A'}:${result.position || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="label">Tu Genotipo</span>
              <span class="value" style="font-family:monospace;font-weight:700">${result.your_genotype}</span>
            </div>
            <div class="detail-row">
              <span class="label">Evidencia</span>
              <span class="value">${result.clinical_significance || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="label">Fuente</span>
              <span class="value">${result.source || 'N/A'}</span>
            </div>
          </div>
        </div>

        ${result.pmid ? `
          <a class="accordion-link" href="https://pubmed.ncbi.nlm.nih.gov/${result.pmid}" target="_blank" rel="noopener">
            Link al estudio
            <span class="link-chevron">›</span>
          </a>
        ` : ''}
      </div>
    `;

    page.innerHTML = html;
    this.showPage('trait-detail');
  },

  goBackFromDetail(moduleKey) {
    if (this.currentTab === 'home') {
      this.showPage('home');
    } else {
      this.openModuleSection(moduleKey);
    }
  },

  toggleAccordion(btn) {
    const item = btn.closest('.accordion-item');
    item.classList.toggle('open');
  },

  // ============================================================
  // MODULES OVERVIEW PAGE (bottom nav "Módulos")
  // ============================================================
  renderModulesPage() {
    const container = document.getElementById('modules-overview');
    const summaries = GENETIC_DATA.module_summaries;
    let html = '';

    for (const [key, config] of Object.entries(this.moduleConfig)) {
      const summary = summaries[key];
      if (!summary) continue;

      const score = Math.round(summary.average_score);
      const scoreColor = this.getScoreColor(score);

      html += `
        <div class="module-overview-card" style="border-left-color:${config.color}" onclick="APP.openModuleSection('${key}')">
          <div class="mo-icon" style="background:${config.bg}">${config.icon}</div>
          <div class="mo-info">
            <div class="mo-name">${config.name}</div>
            <div class="mo-count">${summary.total_analyzed} variantes · ${summary.optimal_variants} óptimas · ${summary.risk_variants} riesgo</div>
            <div class="mo-score-bar">
              <div class="mo-score-fill" style="width:${score}%;background:${config.color}"></div>
            </div>
          </div>
          <div class="mo-score-value" style="color:${scoreColor}">${score}</div>
          <div class="mo-chevron">›</div>
        </div>
      `;
    }

    container.innerHTML = html;
  },

  // ============================================================
  // FRIENDLY TEXT ENGINE
  // ============================================================
  getFriendlyForResult(result) {
    const name = result.name || '';
    const level = result.level;
    const score = result.score;

    // Try to find matching friendly text
    for (const [key, data] of Object.entries(this.friendlyTexts)) {
      if (name.includes(key) || (result.gene && result.gene.includes(key))) {
        const emoji = data.emoji;
        if (data.resultMap) {
          const scoreLevel = this.getScoreLevel(score);
          // Try exact level match first
          let match = data.resultMap[level] || data.resultMap[scoreLevel];
          if (!match) {
            // Try by score
            if (score >= 70) match = data.resultMap.optimal;
            else if (score >= 45) match = data.resultMap.moderate;
            else match = data.resultMap.risk;
          }
          if (match) {
            return {
              emoji,
              resultText: match.text,
              shortText: match.text,
              friendly: match.friendly,
              recommendation: this.getRecommendation(key, scoreLevel),
            };
          }
        }
        return { emoji, resultText: null, shortText: null, friendly: null };
      }
    }

    // Fallback with generic text
    return {
      emoji: null,
      resultText: result.interpretation,
      shortText: result.interpretation,
      friendly: result.description,
      recommendation: this.getGenericRecommendation(result),
    };
  },

  getRecommendation(key, level) {
    const recs = {
      'Lactosa': {
        risk: '🥛 Prueba leches vegetales (avena, almendra). Los quesos curados y el yogur suelen tolerarse mejor por su menor contenido en lactosa. Si no quieres renunciar, existen pastillas de lactasa.',
        moderate: '🥛 Puedes consumir lácteos con moderación. Si notas hinchazón, prueba a reducir la cantidad o tomar lactasa.',
        optimal: '🥛 ¡Come tu queso tranquilo! Tu intestino lo agradece.',
      },
      'Cafeína': {
        risk: '☕ Limita a 1-2 cafés por la mañana. Evita cafeína después de las 14h. El té verde tiene menos cafeína y L-teanina que relaja.',
        moderate: '☕ 2-3 cafés al día está bien. Intenta no tomar café después de las 16h.',
        optimal: '☕ Tu cuerpo gestiona bien la cafeína. Aun así, no abuses — 3-4 tazas es un buen límite.',
      },
      'Colesterol': {
        risk: '🫀 Dieta mediterránea, ejercicio aeróbico 150 min/semana, omega-3 (pescado azul 2-3 veces/semana). Controles anuales de lípidos.',
        optimal: '🫀 Sigue con hábitos saludables. Un control anual de colesterol es suficiente.',
      },
      'Vitamina D': {
        risk: '☀️ 15-20 min de sol al día (sin protector en cara/brazos). Considera suplementación de vitamina D3 (pregunta a tu médico por la dosis). Alimentos ricos: salmón, huevos, setas.',
      },
      'Alzheimer': {
        risk: '🧠 Dieta mediterránea, ejercicio regular (protector demostrado), actividad mental estimulante, buen sueño, controlar factores cardiovasculares. APOE-ε4 es factor de riesgo, NO diagnóstico.',
      },
      'CYP2C19': {
        risk: '💊 Comparte este resultado con tu médico. Es muy relevante para la dosificación de antidepresivos (ISRS), omeprazol, clopidogrel y otros fármacos.',
        moderate: '💊 Comenta este resultado en tu próxima consulta médica. Algunos medicamentos pueden necesitar ajuste de dosis.',
      },
      'CYP2D6': {
        risk: '🧪 Información clave para tu historial médico. Afecta a cómo metabolizas codeína, tramadol, muchos antidepresivos y betabloqueantes.',
      },
      'Resistencia': {
        optimal: '🏃 ¡Tu genética dice cardio! Prueba running, ciclismo, natación de larga distancia. Entrena consistencia antes que intensidad.',
        risk: '🏃 El entrenamiento consistente puede compensar mucho. Empieza con intervalos cortos e incrementa progresivamente.',
      },
      'Estrés': {
        risk: '😰 Incorpora técnicas de gestión del estrés: meditación, respiración 4-7-8, ejercicio regular, tiempo en naturaleza. Son especialmente beneficiosas para tu perfil genético.',
      },
      'Telómeros': {
        risk: '🧬 El ejercicio moderado, la dieta mediterránea, dormir bien y reducir el estrés crónico se asocian con mejor mantenimiento telomérico. ¡Nunca es tarde para empezar!',
      },
    };

    const rec = recs[key];
    if (rec) return rec[level] || rec.risk || rec.optimal || null;
    return null;
  },

  getGenericRecommendation(result) {
    if (result.score === null) return 'No hay suficiente información para una recomendación específica.';
    if (result.score >= 70) return '✅ Tu resultado es favorable. Sigue manteniendo buenos hábitos. Recuerda que la genética es solo una parte de la ecuación — el estilo de vida importa mucho.';
    if (result.score >= 45) return '⚡ Resultado intermedio. No es motivo de preocupación, pero presta atención a este aspecto. Habla con tu médico si tienes dudas.';
    return '⚠️ Este resultado merece atención. No es un diagnóstico, pero vale la pena comentarlo con un profesional sanitario y considerar cambios en hábitos si aplica.';
  },

  // ============================================================
  // HELPERS
  // ============================================================
  getScoreLevel(score) {
    if (score === null) return 'neutral';
    if (score >= 70) return 'optimal';
    if (score >= 45) return 'moderate';
    return 'risk';
  },

  getScoreColor(score) {
    if (score >= 70) return '#10b981';
    if (score >= 45) return '#f59e0b';
    return '#ef4444';
  },
};

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => APP.init());
