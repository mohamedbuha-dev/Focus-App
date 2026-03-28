/**
 * Focus App - Native Local Audio Integration
 */

(() => {
  "use strict";

  // --- Audio Service ---
  const tracks = [
    { id: 't1', title: 'Deep Ambient Base', src: 'assets/audio/ambient.wav' },
    { id: 't2', title: 'Brown Noise Focus', src: 'assets/audio/brown_noise.wav' },
    { id: 't3', title: 'Rain / White Noise', src: 'assets/audio/rain.wav' },
    { id: 't4', title: 'Fire Crackle (Abstract)', src: 'assets/audio/fire.wav' }
  ];

  let selectedTrackId = 't1';
  let customTrackUrl = null;
  let currentlyPreviewing = null; // null or track id

  // --- DOM Elements ---
  const $ = (s) => document.querySelector(s);
  
  const setupView = $('#setup-view');
  const timerView = $('#timer-view');
  const setupForm = $('#setup-form');
  const durationInput = $('#duration-input');
  
  const trackListContainer = $('#track-list');
  const customFileInput = $('#custom-audio');
  const customFileNameDisplay = $('#custom-file-name');
  const nativeAudio = $('#native-audio-player');
  
  const countdownDisplay = $('#countdown-display');
  const pauseBtn = $('#pause-btn');
  const stopBtn = $('#stop-btn');
  const iconPlay = $('#icon-play');
  const iconPause = $('#icon-pause');

  // --- State ---
  let timerInterval = null;
  let totalSeconds = 0;
  let remainingSeconds = 0;
  let isPaused = false;

  // --- Initialization ---
  function initTrackList() {
    trackListContainer.innerHTML = '';
    
    tracks.forEach(track => {
      const isSelected = track.id === selectedTrackId;
      const row = document.createElement('div');
      row.className = `track-item ${isSelected ? 'selected' : ''}`;
      row.innerHTML = `
        <div class="track-info">
          <input type="radio" class="track-radio" name="track_sel" value="${track.id}" ${isSelected ? 'checked' : ''} />
          <span class="track-title">${track.title}</span>
        </div>
        <button type="button" class="track-preview-btn" data-track="${track.id}" aria-label="Preview track">
          <!-- Play Icon -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="play-svg"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
        </button>
      `;

      // Select row
      row.addEventListener('click', (e) => {
        if (e.target.closest('.track-preview-btn')) return; // ignore if they clicked preview
        document.querySelectorAll('.track-item').forEach(el => el.classList.remove('selected'));
        row.classList.add('selected');
        row.querySelector('.track-radio').checked = true;
        selectedTrackId = track.id;
        customTrackUrl = null; // Unselect custom file if a preset is chosen
        customFileInput.value = '';
      });

      // Preview button
      const previewBtn = row.querySelector('.track-preview-btn');
      previewBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePreview(track);
      });

      trackListContainer.appendChild(row);
    });
  }

  function getActiveSrc() {
    if (customTrackUrl) return customTrackUrl;
    const t = tracks.find(x => x.id === selectedTrackId);
    return t ? t.src : '';
  }

  function togglePreview(track) {
    if (currentlyPreviewing === track.id) {
      // Pause it
      nativeAudio.pause();
      currentlyPreviewing = null;
      updatePreviewIcons();
    } else {
      // Play it
      nativeAudio.src = track.src;
      nativeAudio.play().then(() => {
        currentlyPreviewing = track.id;
        updatePreviewIcons();
      }).catch(err => console.error("Audio preview blocked", err));
    }
  }

  function updatePreviewIcons() {
    document.querySelectorAll('.track-preview-btn').forEach(btn => {
      if (btn.dataset.track === currentlyPreviewing) {
        btn.classList.add('playing');
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`;
      } else {
        btn.classList.remove('playing');
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
      }
    });
  }

  customFileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      customFileNameDisplay.textContent = file.name;
      if (customTrackUrl) URL.revokeObjectURL(customTrackUrl);
      customTrackUrl = URL.createObjectURL(file);
      
      // Deselect all presets graphically
      document.querySelectorAll('.track-item').forEach(el => el.classList.remove('selected'));
      document.querySelectorAll('.track-radio').forEach(el => el.checked = false);
      selectedTrackId = null;
      currentlyPreviewing = null;
      nativeAudio.pause();
      updatePreviewIcons();
    } else {
      customFileNameDisplay.textContent = "No file chosen";
    }
  });

  // --- View Control ---
  function showView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    $(`#${viewId}`).classList.add('active');
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function renderTime() {
    countdownDisplay.textContent = formatTime(remainingSeconds);
  }

  // --- Timer Operations ---
  function tick() {
    if (isPaused) return;
    if (remainingSeconds <= 0) {
      endSession();
      return;
    }
    remainingSeconds--;
    renderTime();
  }

  function startSession(durationMinutes) {
    const src = getActiveSrc();
    if (!src) {
      alert("Please select a track first.");
      return;
    }

    totalSeconds = durationMinutes * 60;
    remainingSeconds = totalSeconds;
    isPaused = false;
    currentlyPreviewing = null; // end any setup previews
    updatePreviewIcons();

    renderTime();
    showView('timer-view');

    // Trigger audio properly inline with click
    nativeAudio.src = src;
    nativeAudio.loop = true;
    nativeAudio.volume = 1.0;
    nativeAudio.play().catch(err => {
      console.warn("Autoplay constraints might still apply on some systems", err);
    });
    
    clearInterval(timerInterval);
    timerInterval = setInterval(tick, 1000);
  }

  function togglePause() {
    isPaused = !isPaused;
    if (isPaused) {
      iconPause.classList.add('hidden');
      iconPlay.classList.remove('hidden');
      nativeAudio.pause();
    } else {
      iconPlay.classList.add('hidden');
      iconPause.classList.remove('hidden');
      nativeAudio.play();
    }
  }

  function endSession() {
    clearInterval(timerInterval);
    timerInterval = null;
    isPaused = false;
    nativeAudio.pause();
    
    iconPause.classList.remove('hidden');
    iconPlay.classList.add('hidden');
    showView('setup-view');
  }

  // --- Event Listeners ---
  setupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const mins = parseInt(durationInput.value, 10) || 25;
    startSession(mins);
  });

  pauseBtn.addEventListener('click', togglePause);
  stopBtn.addEventListener('click', endSession);

  // Boot UI
  initTrackList();

})();
