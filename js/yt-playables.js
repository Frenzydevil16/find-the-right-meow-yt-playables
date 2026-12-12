/* ==========================================================================
   FIND THE RIGHT MEOW — Official YouTube Playables SDK Integration Layer
   • Uses ONLY officially documented ytgame.* APIs:
     - ytgame.IN_PLAYABLES_ENV
     - ytgame.game.firstFrameReady()
     - ytgame.game.gameReady()
     - ytgame.game.loadData() / ytgame.game.saveData(data)
     - ytgame.engagement.sendScore({ value })
     - ytgame.system.isAudioEnabled() / onAudioEnabledChange(cb)
     - ytgame.system.onPause(cb) / onResume(cb)
   • Zero changes to existing gameplay, levels, UI, or save structure!
   ========================================================================== */

window.YTPlayablesBridge = (function () {
  const BOOT_TS = performance.now();

  const diagnostics = {
    sdkDetected: false,
    inPlayablesEnv: false,
    sdkVersion: null,
    firstFrameSent: false,
    firstFrameAtMs: null,
    gameReadySent: false,
    gameReadyAtMs: null,
    cloudLoadDone: false,
    lastSubmittedScore: 0,
    scoreSubmissions: 0,
    paused: false,
    audioEnabled: true
  };

  let saveDebounceTimer = null;
  let originalStorageSave = null;

  function getYT() {
    return (typeof window !== 'undefined' && window.ytgame) ? window.ytgame : null;
  }

  function signalFirstFrameReady() {
    if (diagnostics.firstFrameSent) return;
    const yt = getYT();
    if (yt && yt.game && typeof yt.game.firstFrameReady === 'function') {
      try {
        yt.game.firstFrameReady();
      } catch (e) {
        console.warn('[YTPlayables] firstFrameReady error:', e);
      }
    }
    diagnostics.firstFrameSent = true;
    diagnostics.firstFrameAtMs = Math.round(performance.now() - BOOT_TS);
  }

  function signalGameReady() {
    if (diagnostics.gameReadySent) return;
    const yt = getYT();
    if (yt && yt.game && typeof yt.game.gameReady === 'function') {
      try {
        yt.game.gameReady();
      } catch (e) {
        console.warn('[YTPlayables] gameReady error:', e);
      }
    }
    diagnostics.gameReadySent = true;
    diagnostics.gameReadyAtMs = Math.round(performance.now() - BOOT_TS);
  }

  // Official integer score submission (ytgame.engagement.sendScore)
  function submitScore(rawScore) {
    const intVal = Math.floor(Number(rawScore));
    if (!Number.isFinite(intVal) || intVal <= 0) return false;
    // Never downgrade or spam identical scores
    if (intVal <= diagnostics.lastSubmittedScore) return false;

    diagnostics.lastSubmittedScore = intVal;
    diagnostics.scoreSubmissions += 1;

    const yt = getYT();
    if (yt && yt.engagement && typeof yt.engagement.sendScore === 'function') {
      try {
        const res = yt.engagement.sendScore({ value: intVal });
        if (res && typeof res.catch === 'function') {
          res.catch((err) => console.warn('[YTPlayables] sendScore rejected:', err));
        }
      } catch (e) {
        console.warn('[YTPlayables] sendScore error:', e);
      }
    }
    return true;
  }

  // Safe cloud save (strictly only called AFTER loadData() completes)
  function flushCloudSave() {
    if (!diagnostics.cloudLoadDone) return;
    const yt = getYT();
    if (!yt || !yt.IN_PLAYABLES_ENV || !yt.game || typeof yt.game.saveData !== 'function') return;
    if (!window.GameStorage) return;

    try {
      const payload = JSON.stringify(window.GameStorage.get());
      // YouTube Playables cloud save limit is 3 MiB; guard safely at 2.5 MiB
      if (payload.length > 2621440) return;
      const res = yt.game.saveData(payload);
      if (res && typeof res.catch === 'function') {
        res.catch((err) => console.warn('[YTPlayables] saveData rejected:', err));
      }
    } catch (e) {
      console.warn('[YTPlayables] saveData error:', e);
    }
  }

  function scheduleCloudSave() {
    if (!diagnostics.cloudLoadDone) return;
    if (saveDebounceTimer) clearTimeout(saveDebounceTimer);
    saveDebounceTimer = setTimeout(() => {
      saveDebounceTimer = null;
      flushCloudSave();
    }, 800);
  }

  function hookStorageForCloudSync() {
    if (!window.GameStorage || originalStorageSave) return;
    originalStorageSave = window.GameStorage.save;
    window.GameStorage.save = function () {
      const result = originalStorageSave.apply(window.GameStorage, arguments);
      scheduleCloudSave();
      return result;
    };
  }

  async function hydrateCloudSave() {
    const yt = getYT();
    if (!yt || !yt.IN_PLAYABLES_ENV || !yt.game || typeof yt.game.loadData !== 'function') {
      diagnostics.cloudLoadDone = true;
      return;
    }

    try {
      // Safe race against a 2.5s timeout so Game Ready is NEVER delayed past 5s
      const dataStr = await Promise.race([
        yt.game.loadData(),
        new Promise((resolve) => setTimeout(() => resolve(''), 2500))
      ]);

      if (typeof dataStr === 'string' && dataStr.trim().length > 2) {
        const parsed = JSON.parse(dataStr);
        if (parsed && typeof parsed === 'object') {
          try {
            localStorage.setItem('findTheRightMeow_save_v1', JSON.stringify(parsed));
            if (window.GameStorage) {
              window.GameStorage.load();
              if (window.GameMain) {
                window.GameMain.refreshFishCounters();
              }
            }
          } catch (_) {}
        }
      }
    } catch (e) {
      console.warn('[YTPlayables] loadData error (continuing with local save):', e);
    } finally {
      diagnostics.cloudLoadDone = true;
    }
  }

  function bindSystemCallbacks() {
    const yt = getYT();
    if (!yt || !yt.system) return;

    // 1. Initial audio state & change listener
    if (typeof yt.system.isAudioEnabled === 'function') {
      try {
        const enabled = Boolean(yt.system.isAudioEnabled());
        diagnostics.audioEnabled = enabled;
        if (window.GameAudio && typeof window.GameAudio.setExternalMute === 'function') {
          window.GameAudio.setExternalMute(!enabled);
        }
      } catch (_) {}
    }

    if (typeof yt.system.onAudioEnabledChange === 'function') {
      try {
        yt.system.onAudioEnabledChange((isAudioEnabled) => {
          diagnostics.audioEnabled = Boolean(isAudioEnabled);
          if (window.GameAudio && typeof window.GameAudio.setExternalMute === 'function') {
            window.GameAudio.setExternalMute(!isAudioEnabled);
          }
        });
      } catch (e) {
        console.warn('[YTPlayables] onAudioEnabledChange error:', e);
      }
    }

    // 2. Host Pause & Resume lifecycle
    if (typeof yt.system.onPause === 'function') {
      try {
        yt.system.onPause(() => {
          diagnostics.paused = true;
          document.body.classList.add('yt-host-paused');
          if (window.GameAudio && typeof window.GameAudio.suspendForHostPause === 'function') {
            window.GameAudio.suspendForHostPause();
          }
          flushCloudSave();
        });
      } catch (e) {
        console.warn('[YTPlayables] onPause error:', e);
      }
    }

    if (typeof yt.system.onResume === 'function') {
      try {
        yt.system.onResume(() => {
          diagnostics.paused = false;
          document.body.classList.remove('yt-host-paused');
          if (window.GameAudio && typeof window.GameAudio.resumeFromHostPause === 'function') {
            window.GameAudio.resumeFromHostPause();
          }
        });
      } catch (e) {
        console.warn('[YTPlayables] onResume error:', e);
      }
    }
  }

  async function boot() {
    const yt = getYT();
    diagnostics.sdkDetected = Boolean(yt);
    diagnostics.inPlayablesEnv = Boolean(yt && yt.IN_PLAYABLES_ENV);
    diagnostics.sdkVersion = (yt && yt.SDK_VERSION) ? String(yt.SDK_VERSION) : null;

    // Step 1: Signal first frame is rendering immediately
    signalFirstFrameReady();

    // Step 2: Register audio & pause/resume lifecycle hooks
    bindSystemCallbacks();

    // Step 3: Load cloud save safely BEFORE hooking saveData()
    await hydrateCloudSave();
    hookStorageForCloudSync();

    // Step 4: Wait 1 animation frame so main menu is painted & interactive, then signal gameReady()
    requestAnimationFrame(() => {
      signalGameReady();
    });
  }

  function getDiagnostics() {
    const mem = (performance && performance.memory)
      ? {
          usedJSHeapMB: Math.round((performance.memory.usedJSHeapSize / 1048576) * 100) / 100,
          totalJSHeapMB: Math.round((performance.memory.totalJSHeapSize / 1048576) * 100) / 100
        }
      : null;
    return Object.assign({}, diagnostics, { memory: mem });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { boot(); });
  } else {
    boot();
  }

  return {
    submitScore,
    flushCloudSave,
    getDiagnostics
  };
})();
