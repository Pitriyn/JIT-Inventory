/* ===== JIT Notifier Module ===== */
/* Menangani Desktop Notifications dan Suara Alarm MP3 untuk Stok Kritis */

const Notifier = (() => {
  let isInitialized = false;
  let lastNotificationTime = 0;
  // Cooldown disetel ke 1 menit (60.000 ms) sesuai permintaan
  const COOLDOWN_MS = 60 * 1000;
  
  // Variabel penahan interval alarm
  let beepInterval = null;
  let audioInstance = null; // Menyimpan instansi file audio ElevenLabs

  function init() {
    if (isInitialized) return;
    
    // Pengecekan izin notifikasi akan dilakukan saat user berinteraksi pertama kali

    // Preload audio MP3 ke dalam memory (AudioBuffer) agar 100% jalan di background
    fetch('/alert.mp3')
      .then(res => res.arrayBuffer())
      .then(buf => {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          if (!sharedAudioCtx) sharedAudioCtx = new AudioContext();
          return sharedAudioCtx.decodeAudioData(buf);
        }
      })
      .then(decodedData => {
        audioInstance = decodedData; // Simpan buffer
        console.log('[Notifier] MP3 Buffer loaded successfully for background playback');
      })
      .catch(e => console.warn('[Notifier] Failed to preload MP3 buffer:', e));

    // Unlock Audio Context on first interaction so it can play in background
    const unlockAudio = () => {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        if (!sharedAudioCtx) {
          sharedAudioCtx = new AudioContext();
        }
        if (sharedAudioCtx.state === 'suspended') {
          sharedAudioCtx.resume();
        }
        
        // Memainkan silence pendek untuk mengunci izin background audio
        try {
          const osc = sharedAudioCtx.createOscillator();
          const gain = sharedAudioCtx.createGain();
          gain.gain.value = 0;
          osc.connect(gain);
          gain.connect(sharedAudioCtx.destination);
          osc.start(sharedAudioCtx.currentTime);
          osc.stop(sharedAudioCtx.currentTime + 0.01);
        } catch(e) {}
      }
      
      // Minta izin notifikasi (harus dari user gesture)
      if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
      }
      
      document.removeEventListener('click', unlockAudio);
      document.removeEventListener('touchstart', unlockAudio);
      document.removeEventListener('keydown', unlockAudio);
    };
    document.addEventListener('click', unlockAudio);
    document.addEventListener('touchstart', unlockAudio);
    document.addEventListener('keydown', unlockAudio);

    const handleBackground = () => {
      // Anggap background jika tab di-minimize ATAU tidak fokus (user buka aplikasi lain)
      if (document.hidden || !document.hasFocus()) {
        checkAndNotify();
      } else {
        stopContinuousBeep();
      }
    };

    // Trigger saat tab disembunyikan/diminimize
    document.addEventListener('visibilitychange', handleBackground);
    
    // Trigger saat user berpindah ke aplikasi lain (kehilangan fokus)
    window.addEventListener('blur', handleBackground);
    
    // Trigger saat user kembali fokus ke JIT
    window.addEventListener('focus', handleBackground);

    // Fallback polling: Cek setiap 60 detik jika tab sedang di-background
    setInterval(() => {
      if (document.hidden || !document.hasFocus()) {
        checkAndNotify();
      }
    }, COOLDOWN_MS);

    isInitialized = true;
    console.log('[Notifier] Module initialized with visibility and continuous MP3 alarm hooks.');
  }

  let sharedAudioCtx = null;

  // Suara Bel Pengumuman (Ding-Dong) khas Call Center / Bandara
  function playChime() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return; 

      if (!sharedAudioCtx) {
        sharedAudioCtx = new AudioContext();
      }
      const ctx = sharedAudioCtx;

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const playNote = (freq, startTime, duration) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.type = 'sine'; // Suara bersih seperti bel
        osc.frequency.setValueAtTime(freq, startTime);
        
        // Efek dentingan bel (Fade in cepat, fade out lambat)
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.8, startTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        osc.start(startTime);
        osc.stop(startTime + duration);
      };

      const now = ctx.currentTime;
      playNote(784, now, 0.8); // Nada Tinggi (Ding)
      playNote(523.25, now + 0.5, 1.2); // Nada Rendah (Dong)
    } catch (e) {
      console.warn('[Notifier] Gagal memutar suara chime:', e);
    }
  }

  // Memutar MP3 satu kali dengan diawali bel Ding-Dong (Untuk test button)
  function playMp3Alert() {
    playChime();

    setTimeout(() => {
      if (!audioInstance || !sharedAudioCtx) return;
      
      try {
        if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
        const source = sharedAudioCtx.createBufferSource();
        source.buffer = audioInstance;
        source.connect(sharedAudioCtx.destination);
        source.start(0);
      } catch (e) {
        console.warn('[Notifier] Gagal memutar mp3 via buffer:', e);
      }
    }, 1200); // 1.2 detik jeda bel Ding-Dong selesai
  }

  // Memutar MP3 secara berulang dengan jeda, diawali bel Ding-Dong
  function playMp3Loop() {
    const isBackground = document.hidden || !document.hasFocus();
    if (!beepInterval || !isBackground) return; // beepInterval digunakan sebagai flag aktif

    playChime();

    // Tunggu bel selesai baru jalankan audio
    setTimeout(() => {
      const isBgNow = document.hidden || !document.hasFocus();
      if (!beepInterval || !isBgNow) return;

      const scheduleNextLoop = () => {
        const isBgEnded = document.hidden || !document.hasFocus();
        if (beepInterval && isBgEnded) {
          beepInterval = setTimeout(playMp3Loop, 3000);
        }
      };

      if (!audioInstance || !sharedAudioCtx) {
        // Fallback jika mp3 belum selesai di-load, langsung schedule next loop
        scheduleNextLoop();
        return;
      }
      
      try {
        if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
        const source = sharedAudioCtx.createBufferSource();
        source.buffer = audioInstance;
        source.connect(sharedAudioCtx.destination);
        
        source.onended = () => {
          scheduleNextLoop();
        };
        
        source.start(0);
      } catch (e) {
        console.warn('[Notifier] Gagal memutar mp3 via buffer di loop:', e);
        scheduleNextLoop(); // Tetap lanjut looping meskipun gagal bunyi
      }
    }, 1200);
  }

  // Memulai suara alarm yang berbunyi secara berulang
  function startContinuousBeep() {
    if (beepInterval) return; // Alarm sudah menyala
    
    // Set flag aktif dengan setTimeout semu agar tidak null
    beepInterval = setTimeout(() => {}, 0);
    
    // Mainkan MP3 loop
    playMp3Loop();
  }

  // Menghentikan interval alarm
  function stopContinuousBeep() {
    if (beepInterval) {
      clearTimeout(beepInterval);
      beepInterval = null;
    }
    // Restore title if it was changed
    if (document.title.startsWith('[🚨 KRITIS]')) {
      document.title = document.title.replace('[🚨 KRITIS] ', '');
    }
  }

  async function showDesktopNotification(title, body) {
    if ('Notification' in window && Notification.permission === 'granted') {
      const options = {
        body: body,
        icon: '/favicon.svg',
        requireInteraction: true,
        actions: [
          { action: 'open', title: '🚀 Buka Aplikasi JIT' }
        ]
      };

      try {
        let swUsed = false;
        // Coba gunakan Service Worker agar kita bisa memunculkan tombol kustom (actions)
        if ('serviceWorker' in navigator) {
          const registration = await Promise.race([
            navigator.serviceWorker.ready,
            new Promise(resolve => setTimeout(() => resolve(null), 800))
          ]);
          
          if (registration && registration.showNotification) {
            await registration.showNotification(title, options);
            swUsed = true;
          }
        }
        
        // Fallback jika tidak ada Service Worker (hilangkan actions agar browser tidak error)
        if (!swUsed) {
          delete options.actions;
          const notification = new Notification(title, options);
          notification.onclick = () => {
            window.focus();
            notification.close();
          };
        }
      } catch (e) {
        console.warn('[Notifier] Gagal menampilkan notifikasi desktop:', e);
      }
    }
  }

  async function checkAndNotify() {
    // Hanya memproses notifikasi jika tab di-minimize ATAU tidak fokus (pindah ke aplikasi lain)
    if (!document.hidden && document.hasFocus()) return;

    const now = Date.now();
    // Cek cooldown popup agar tidak spam notification box
    if (now - lastNotificationTime < COOLDOWN_MS) {
      // Walau masuk cooldown, pastikan alarm tetap hidup jika kondisi belum selesai
      if (!beepInterval) startContinuousBeep();
      return; 
    }

    try {
      if (!window.PMCStore) return;
      
      // Ambil tanggal dari yang sedang dipilih di dashboard, jika tidak ada gunakan hari ini
      const dateStr = window.dashboardSelectedDate || window.PMCStore.getLogicalDateStr();
      
      // getPriorityAlerts mungkin melakukan panggilan fetch, jadi pastikan ini efisien
      const alerts = await window.PMCStore.getPriorityAlerts(dateStr);
      
      if (!alerts || !Array.isArray(alerts)) return;

      const kritisAlerts = alerts.filter(a => a.status === 'KRITIS');

      if (kritisAlerts.length > 0) {
        lastNotificationTime = now;
        
        // Ganti judul tab untuk indikator visual
        if (!document.title.startsWith('[🚨 KRITIS]')) {
          document.title = '[🚨 KRITIS] ' + document.title;
        }

        // Mainkan file MP3 secara berulang sampai tab dibuka
        startContinuousBeep();
        
        // Tampilkan popup
        let bodyText = `Terdapat ${kritisAlerts.length} material berstatus KRITIS! Segera periksa JIT Dashboard.`;
        if (kritisAlerts.length === 1) {
          bodyText = `Material ${kritisAlerts[0].material} berstatus KRITIS (Lokasi: ${kritisAlerts[0].blockLabel}). Segera proses!`;
        }
        
        showDesktopNotification('🚨 Peringatan Stok Kritis!', bodyText);
      } else {
        // Jika ternyata sudah aman dari background, matikan beep
        stopContinuousBeep();
      }
    } catch (e) {
      console.error('[Notifier] Error checking critical alerts:', e);
    }
  }

  return {
    init,
    playBeep: playMp3Alert, // Diekspor untuk test tombol Topbar
    startContinuousBeep,
    stopContinuousBeep,
    showDesktopNotification,
    checkAndNotify
  };
})();

window.Notifier = Notifier;
export default Notifier;
