/* Pure catalog filtering, validation, and cover fallback utilities */
(function (root) {
  'use strict';

  var CLASS_OPTIONS = [
    'XII-1',
    'XII-2',
    'XII-3',
    'XII-4',
    'XII-5',
    'XII-6',
    'XII-7',
    'XII-8',
    'XII-9',
    'XII-10',
  ];

  var DEFAULT_ACCENT = '#0071e3';
  var HEX_COLOR_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

  function normalizeText(value) {
    return typeof value === 'string' ? value.trim().toLowerCase() : '';
  }

  function extractUniqueOptions(projects, field) {
    if (!Array.isArray(projects)) {
      return [];
    }
    var seen = Object.create(null);
    var values = [];
    for (var i = 0; i < projects.length; i++) {
      var item = projects[i];
      var raw = item && typeof item[field] === 'string' ? item[field].trim() : '';
      if (raw && !seen[raw]) {
        seen[raw] = true;
        values.push(raw);
      }
    }
    values.sort(function (a, b) {
      return a.localeCompare(b, 'id');
    });
    return values;
  }

  function filterProjects(projects, filters) {
    if (!Array.isArray(projects)) {
      return [];
    }
    var safeFilters = filters || {};
    var query = normalizeText(safeFilters.query);
    var angkatan = typeof safeFilters.angkatan === 'string' ? safeFilters.angkatan.trim() : '';
    var className = typeof safeFilters.className === 'string' ? safeFilters.className.trim() : '';
    var category = typeof safeFilters.category === 'string' ? safeFilters.category.trim() : '';

    return projects.filter(function (project) {
      if (!project || typeof project !== 'object') {
        return false;
      }
      if (angkatan && project.angkatan !== angkatan) {
        return false;
      }
      if (className && project.className !== className) {
        return false;
      }
      if (category && project.category !== category) {
        return false;
      }
      if (query) {
        var haystack = [
          project.title,
          project.studentName,
          project.description,
          project.category,
          project.className,
          project.angkatan,
        ]
          .map(normalizeText)
          .join(' ');
        if (haystack.indexOf(query) === -1) {
          return false;
        }
      }
      return true;
    });
  }

  function findProjectById(projects, id) {
    if (!Array.isArray(projects) || typeof id !== 'string') {
      return null;
    }
    var target = id.trim();
    if (!target) {
      return null;
    }
    for (var i = 0; i < projects.length; i++) {
      var item = projects[i];
      if (item && item.id === target) {
        return item;
      }
    }
    return null;
  }

  function sanitizeHexColor(color) {
    if (typeof color !== 'string') {
      return DEFAULT_ACCENT;
    }
    var trimmed = color.trim();
    return HEX_COLOR_RE.test(trimmed) ? trimmed : DEFAULT_ACCENT;
  }

  function hexToRgb(hex) {
    var clean = sanitizeHexColor(hex).slice(1);
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    var num = parseInt(clean, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
    };
  }

  function adjustBrightness(rgb, factor) {
    var clamp = function (v) {
      return Math.max(0, Math.min(255, Math.round(v)));
    };
    return 'rgb(' + clamp(rgb.r * factor) + ', ' + clamp(rgb.g * factor) + ', ' + clamp(rgb.b * factor) + ')';
  }

  function buildFallbackGradient(accentColor) {
    var baseHex = sanitizeHexColor(accentColor);
    var rgb = hexToRgb(baseHex);
    var lightStop = adjustBrightness(rgb, 1.08);
    var deepStop = adjustBrightness(rgb, 0.56);
    return 'linear-gradient(135deg, ' + lightStop + ' 0%, ' + baseHex + ' 48%, ' + deepStop + ' 100%)';
  }

  function sanitizeRelativeUrl(url) {
    if (typeof url !== 'string') {
      return '';
    }
    var trimmed = url.trim();
    if (!trimmed) {
      return '';
    }
    // Disallow control characters, protocol-relative URLs, and non-http(s) schemes
    if (/[\u0000-\u001f\u007f]/.test(trimmed) || trimmed.indexOf('//') === 0) {
      return '';
    }
    if (trimmed.indexOf('./') === 0 || trimmed.indexOf('../') === 0) {
      // Prevent escaping arbitrarily above root via repeated ../
      return trimmed.indexOf('..') === -1 ? trimmed : '';
    }
    if (/^https?:\/\//i.test(trimmed)) {
      return trimmed;
    }
    if (/^[a-zA-Z0-9][a-zA-Z0-9._\-/]*$/.test(trimmed)) {
      return './' + trimmed;
    }
    return '';
  }

  function formatResultSummary(visibleCount, totalCount) {
    if (totalCount === 0) {
      return 'Belum ada karya di katalog';
    }
    if (visibleCount === totalCount) {
      return 'Menampilkan ' + totalCount + ' karya';
    }
    return 'Menampilkan ' + visibleCount + ' dari ' + totalCount + ' karya';
  }

  var api = {
    CLASS_OPTIONS: CLASS_OPTIONS,
    DEFAULT_ACCENT: DEFAULT_ACCENT,
    extractUniqueOptions: extractUniqueOptions,
    filterProjects: filterProjects,
    findProjectById: findProjectById,
    sanitizeHexColor: sanitizeHexColor,
    buildFallbackGradient: buildFallbackGradient,
    sanitizeRelativeUrl: sanitizeRelativeUrl,
    formatResultSummary: formatResultSummary,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.ShowcaseLogic = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
