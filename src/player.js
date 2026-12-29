/* Portal Showcase Web Siswa — Player Viewer (Vanilla JS) */
(function () {
  'use strict';

  var logic = window.ShowcaseLogic;
  var CATALOG_URL = './data/projects.json';

  var els = {
    title: document.getElementById('player-title'),
    meta: document.getElementById('player-meta'),
    newTabBtn: document.getElementById('open-new-tab-btn'),
    fullscreenBtn: document.getElementById('fullscreen-btn'),
    fullscreenLabel: document.getElementById('fullscreen-label'),
    stage: document.getElementById('player-stage'),
    loading: document.getElementById('player-loading'),
    frame: document.getElementById('project-frame'),
    errorPanel: document.getElementById('player-error'),
    errorTitle: document.getElementById('player-error-title'),
    errorDesc: document.getElementById('player-error-desc'),
  };

  function showError(heading, message) {
    els.loading.hidden = true;
    els.frame.hidden = true;
    els.errorPanel.hidden = false;
    els.errorTitle.textContent = heading;
    els.errorDesc.textContent = message;
    els.title.textContent = heading;
    els.meta.textContent = '';
    els.newTabBtn.setAttribute('aria-disabled', 'true');
    els.newTabBtn.href = './index.html';
    els.fullscreenBtn.disabled = true;
    document.title = heading + ' — Portal Showcase Web Siswa';
  }

  function updateFullscreenLabel() {
    var active = document.fullscreenElement === els.stage || document.fullscreenElement === els.frame;
    var label = active ? 'Keluar Penuh' : 'Layar Penuh';
    if (els.fullscreenLabel) {
      els.fullscreenLabel.textContent = label;
    }
    els.fullscreenBtn.setAttribute('aria-label', label);
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
      return;
    }
    var target = els.stage;
    if (target && target.requestFullscreen) {
      target.requestFullscreen().catch(function () {
        if (els.frame && els.frame.requestFullscreen) {
          els.frame.requestFullscreen().catch(function () {});
        }
      });
    }
  }

  function initPlayer() {
    var params = new URLSearchParams(window.location.search);
    var projectId = params.get('id');

    if (!projectId || !projectId.trim()) {
      showError(
        'ID proyek tidak ditemukan',
        'Pilih salah satu karya dari halaman etalase untuk membuka pratinjau di sini.'
      );
      return;
    }

    fetch(CATALOG_URL, { cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        return response.json();
      })
      .then(function (projects) {
        var project = logic.findProjectById(projects, projectId);
        if (!project) {
          showError(
            'Proyek tidak ditemukan',
            'Karya dengan ID "' + projectId.trim() + '" tidak terdaftar pada katalog saat ini.'
          );
          return;
        }

        var safeEntryUrl = logic.sanitizeRelativeUrl(project.entryUrl);
        if (!safeEntryUrl) {
          showError(
            'Tautan proyek tidak valid',
            'Alamat entryUrl untuk karya ini tidak dapat dimuat secara aman.'
          );
          return;
        }

        document.title = project.title + ' — Portal Showcase Web Siswa';
        els.title.textContent = project.title;
        els.meta.textContent = [project.studentName, project.className]
          .filter(Boolean)
          .join(' · ');

        els.newTabBtn.href = safeEntryUrl;
        els.newTabBtn.removeAttribute('aria-disabled');
        els.fullscreenBtn.disabled = false;

        els.frame.title = 'Pratinjau: ' + project.title;
        els.frame.addEventListener(
          'load',
          function () {
            els.loading.hidden = true;
            els.frame.hidden = false;
          },
          { once: true }
        );
        els.frame.src = safeEntryUrl;
      })
      .catch(function () {
        showError(
          'Gagal memuat katalog',
          'Pastikan data proyek dapat diakses lalu coba muat ulang halaman ini.'
        );
      });
  }

  els.fullscreenBtn.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', updateFullscreenLabel);

  initPlayer();
})();
