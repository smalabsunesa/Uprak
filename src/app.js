/* Portal Showcase Web Siswa — Etalase Utama (Vanilla JS) */
(function () {
  'use strict';

  var logic = window.ShowcaseLogic;
  var CATALOG_URL = './data/projects.json';

  var els = {
    form: document.getElementById('filter-form'),
    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    angkatanSelect: document.getElementById('filter-angkatan'),
    kelasSelect: document.getElementById('filter-kelas'),
    kategoriSelect: document.getElementById('filter-kategori'),
    resultsCount: document.getElementById('results-count'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    retryLoadBtn: document.getElementById('retry-load-btn'),
    grid: document.getElementById('project-grid'),
    emptyState: document.getElementById('empty-state'),
    errorState: document.getElementById('error-state'),
    statProjects: document.getElementById('stat-projects'),
    statCohorts: document.getElementById('stat-cohorts'),
  };

  var state = {
    projects: [],
    query: '',
    angkatan: '',
    className: '',
    category: '',
  };

  function populateSelect(selectEl, options, defaultLabel) {
    while (selectEl.options.length > 0) {
      selectEl.remove(0);
    }
    var defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = defaultLabel;
    selectEl.appendChild(defaultOption);

    options.forEach(function (value) {
      var opt = document.createElement('option');
      opt.value = value;
      opt.textContent = value;
      selectEl.appendChild(opt);
    });
  }

  function hasActiveFilter() {
    return Boolean(state.query.trim() || state.angkatan || state.className || state.category);
  }

  function createFallbackCover(project) {
    var fallback = document.createElement('div');
    fallback.className = 'project-card__fallback';
    fallback.style.background = logic.buildFallbackGradient(project.accentColor);

    var cat = document.createElement('p');
    cat.className = 'project-card__fallback-category';
    cat.textContent = project.category || 'Karya Siswa';

    var title = document.createElement('p');
    title.className = 'project-card__fallback-title';
    title.textContent = project.title || 'Proyek Tanpa Judul';

    fallback.appendChild(cat);
    fallback.appendChild(title);
    return fallback;
  }

  function createProjectCard(project) {
    var card = document.createElement('a');
    card.className = 'project-card';
    card.href = './play.html?id=' + encodeURIComponent(project.id || '');
    card.setAttribute('data-project-id', project.id || '');

    var media = document.createElement('div');
    media.className = 'project-card__media';

    var fallback = createFallbackCover(project);
    media.appendChild(fallback);

    var safeCoverUrl = logic.sanitizeRelativeUrl(project.coverUrl);
    if (safeCoverUrl) {
      fallback.hidden = true;
      var img = document.createElement('img');
      img.className = 'project-card__cover';
      img.src = safeCoverUrl;
      img.alt = 'Tampilan sampul ' + (project.title || 'proyek siswa');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';

      img.addEventListener('error', function () {
        img.hidden = true;
        fallback.hidden = false;
      });
      img.addEventListener('load', function () {
        if (img.naturalWidth === 0) {
          img.hidden = true;
          fallback.hidden = false;
        }
      });

      media.appendChild(img);
    }

    var body = document.createElement('div');
    body.className = 'project-card__body';

    var bodyMain = document.createElement('div');
    bodyMain.className = 'project-card__body-main';

    var meta = document.createElement('p');
    meta.className = 'project-card__meta';

    var catSpan = document.createElement('span');
    catSpan.className = 'project-card__meta-category';
    catSpan.textContent = project.category || 'Umum';
    meta.appendChild(catSpan);

    var sep1 = document.createElement('span');
    sep1.className = 'project-card__sep';
    sep1.setAttribute('aria-hidden', 'true');
    sep1.textContent = '·';
    meta.appendChild(sep1);

    var classSpan = document.createElement('span');
    classSpan.textContent = project.className || '-';
    meta.appendChild(classSpan);

    var sep2 = document.createElement('span');
    sep2.className = 'project-card__sep';
    sep2.setAttribute('aria-hidden', 'true');
    sep2.textContent = '·';
    meta.appendChild(sep2);

    var cohortSpan = document.createElement('span');
    cohortSpan.textContent = project.angkatan || '-';
    meta.appendChild(cohortSpan);

    var title = document.createElement('h2');
    title.className = 'project-card__title';
    title.textContent = project.title || 'Proyek Tanpa Judul';

    var desc = document.createElement('p');
    desc.className = 'project-card__desc';
    desc.textContent = project.description || '';

    bodyMain.appendChild(meta);
    bodyMain.appendChild(title);
    bodyMain.appendChild(desc);

    var footer = document.createElement('div');
    footer.className = 'project-card__footer';

    var author = document.createElement('span');
    author.className = 'project-card__author';
    author.textContent = project.studentName || 'Siswa';

    var action = document.createElement('span');
    action.className = 'project-card__action';
    action.textContent = 'Jalankan →';

    footer.appendChild(author);
    footer.appendChild(action);

    body.appendChild(bodyMain);
    body.appendChild(footer);

    card.appendChild(media);
    card.appendChild(body);
    return card;
  }

  function render() {
    var filtered = logic.filterProjects(state.projects, {
      query: state.query,
      angkatan: state.angkatan,
      className: state.className,
      category: state.category,
    });

    els.errorState.hidden = true;
    els.clearSearchBtn.hidden = state.query.length === 0;
    els.resetFiltersBtn.hidden = !hasActiveFilter();
    els.resultsCount.textContent = logic.formatResultSummary(filtered.length, state.projects.length);

    while (els.grid.firstChild) {
      els.grid.removeChild(els.grid.firstChild);
    }

    if (filtered.length === 0) {
      els.grid.hidden = true;
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.grid.hidden = false;
    els.grid.classList.toggle('project-grid--compact', filtered.length <= 2);

    var fragment = document.createDocumentFragment();
    filtered.forEach(function (project) {
      fragment.appendChild(createProjectCard(project));
    });
    els.grid.appendChild(fragment);
  }

  function resetFilters() {
    state.query = '';
    state.angkatan = '';
    state.className = '';
    state.category = '';

    els.searchInput.value = '';
    els.angkatanSelect.value = '';
    els.kelasSelect.value = '';
    els.kategoriSelect.value = '';

    render();
  }

  function loadCatalog() {
    els.errorState.hidden = true;
    els.emptyState.hidden = true;
    els.resultsCount.textContent = 'Memuat daftar proyek...';

    fetch(CATALOG_URL, { cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        if (!Array.isArray(data)) {
          throw new Error('Format katalog tidak valid');
        }
        state.projects = data;

        var angkatanOptions = logic.extractUniqueOptions(data, 'angkatan');
        var categoryOptions = logic.extractUniqueOptions(data, 'category');

        populateSelect(els.angkatanSelect, angkatanOptions, 'Semua Angkatan');
        populateSelect(els.kelasSelect, logic.CLASS_OPTIONS, 'Semua Kelas');
        populateSelect(els.kategoriSelect, categoryOptions, 'Semua Kategori');

        if (els.statProjects) {
          els.statProjects.textContent = String(data.length);
        }
        if (els.statCohorts) {
          els.statCohorts.textContent = String(angkatanOptions.length);
        }

        render();
      })
      .catch(function () {
        els.grid.hidden = true;
        els.emptyState.hidden = true;
        els.errorState.hidden = false;
        els.resultsCount.textContent = 'Gagal memuat katalog';
      });
  }

  function bindEvents() {
    els.form.addEventListener('submit', function (event) {
      event.preventDefault();
    });

    els.searchInput.addEventListener('input', function () {
      state.query = els.searchInput.value;
      render();
    });

    els.clearSearchBtn.addEventListener('click', function () {
      state.query = '';
      els.searchInput.value = '';
      els.searchInput.focus();
      render();
    });

    els.angkatanSelect.addEventListener('change', function () {
      state.angkatan = els.angkatanSelect.value;
      render();
    });

    els.kelasSelect.addEventListener('change', function () {
      state.className = els.kelasSelect.value;
      render();
    });

    els.kategoriSelect.addEventListener('change', function () {
      state.category = els.kategoriSelect.value;
      render();
    });

    els.resetFiltersBtn.addEventListener('click', resetFilters);
    els.emptyResetBtn.addEventListener('click', resetFilters);
    els.retryLoadBtn.addEventListener('click', loadCatalog);
  }

  populateSelect(els.kelasSelect, logic.CLASS_OPTIONS, 'Semua Kelas');
  bindEvents();
  loadCatalog();
})();
