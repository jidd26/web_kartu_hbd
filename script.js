document.addEventListener('DOMContentLoaded', () => {
  // ===== LOADING SCREEN =====
  const loadingScreen = document.getElementById('loading-screen');
  setTimeout(() => loadingScreen.classList.add('hidden'), 2500);

  // ===== FLOATING HEARTS =====
  const heartsContainer = document.querySelector('.floating-hearts');
  const heartEmojis = ['💕', '💗', '💖', '💝', '🩷', '✨', '🌸', '♡'];
  function createHeart() {
    const heart = document.createElement('span');
    heart.className = 'heart-particle';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (12 + Math.random() * 18) + 'px';
    heart.style.animationDuration = (5 + Math.random() * 7) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 14000);
  }
  setInterval(createHeart, 600);

  // ===== ENVELOPE CLICK =====
  const envelope = document.getElementById('envelope');
  const envelopeWrapper = document.querySelector('.envelope-wrapper');
  const cardContainer = document.getElementById('card-container');

  envelope.addEventListener('click', () => {
    envelope.classList.add('opened');
    setTimeout(() => {
      envelopeWrapper.style.display = 'none';
      cardContainer.classList.add('visible');
      launchConfetti();
      // Scroll-triggered animations
      initScrollObserver();
    }, 1000);
  });

  // ===== CONFETTI =====
  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#f472b6', '#ec4899', '#f9a8d4', '#fbcfe8', '#fce7f3', '#ffd700', '#ff69b4'];

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: canvas.width / 2, y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 15,
        vy: (Math.random() - 0.5) * 15 - 5,
        size: Math.random() * 8 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        gravity: 0.12,
        opacity: 1,
        shape: Math.random() > 0.5 ? 'rect' : 'circle'
      });
    }

    let frame = 0;
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.vy += p.gravity;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.opacity -= 0.005;
        if (p.opacity <= 0) return;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
      frame++;
      if (frame < 200) requestAnimationFrame(animate);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    animate();

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

  // ===== BLOW CANDLE BUTTON =====
  const blowBtn = document.getElementById('blow-candle-btn');
  if (blowBtn) {
    blowBtn.addEventListener('click', () => {
      blowBtn.textContent = '🎉 Yeay! Wish Granted! 🎉';
      blowBtn.style.background = 'linear-gradient(135deg, #f472b6, #ec4899, #db2777)';
      launchConfetti();
      // Create extra sparkle burst
      for (let i = 0; i < 20; i++) {
        setTimeout(() => {
          createSparkle(
            window.innerWidth / 2 + (Math.random() - 0.5) * 200,
            window.innerHeight / 2 + (Math.random() - 0.5) * 200
          );
        }, i * 50);
      }
    });
  }

  // ===== SPARKLE CURSOR =====
  const sparkleEmojis = ['✨', '💖', '⭐', '🌟', '💗'];
  let sparkleThrottle = 0;
  document.addEventListener('mousemove', (e) => {
    if (Date.now() - sparkleThrottle < 100) return;
    sparkleThrottle = Date.now();
    createSparkle(e.clientX, e.clientY);
  });

  function createSparkle(x, y) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
  }

  // ===== SCROLL OBSERVER =====
  function initScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.wish-card, .message-section, .cake-section').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }

 // ===== MUSIC (Update: Pakai file MP3 beneran) =====
  const musicBtn = document.getElementById('music-btn');
  
  if (musicBtn) {
    // Masukin nama file MP3 lu di sini. 
    // Kalau lagunya ada di dalam folder assets, tulisnya: 'assets/lagu-romantis.mp3'
    const bgMusic = new Audio('assets/nuca.mp3'); 
    
    bgMusic.loop = true; // Biar lagunya otomatis ngulang kalau udah abis
    let isPlaying = false;

    musicBtn.addEventListener('click', () => {
      if (isPlaying) {
        bgMusic.pause();
        isPlaying = false;
        musicBtn.classList.remove('playing');
        musicBtn.textContent = '🎵'; // Icon pas musik mati
      } else {
        bgMusic.play();
        isPlaying = true;
        musicBtn.classList.add('playing');
        musicBtn.textContent = '🔇'; // Icon pas musik nyala
      }
    });
  }
  // ===== PHOTOBOOTH =====
  const startCameraBtn = document.getElementById('start-camera-btn');
  const snapBtn = document.getElementById('snap-btn');
  const snapCountEl = document.getElementById('snap-count');
  const cameraVideo = document.getElementById('camera-video');
  const photoCanvas = document.getElementById('photo-canvas');
  const countdownEl = document.getElementById('camera-countdown');
  const stripContainer = document.getElementById('photo-strip-container');
  const downloadBtn = document.getElementById('download-strip-btn');
  const retakeBtn = document.getElementById('retake-btn');
  const cameraArea = document.getElementById('camera-area');

  let cameraStream = null;
  let photosTaken = [];

  if (startCameraBtn) {
    startCameraBtn.addEventListener('click', async () => {
      try {
        cameraStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
          audio: false
        });
        cameraVideo.srcObject = cameraStream;
        startCameraBtn.style.display = 'none';
        snapBtn.style.display = 'inline-flex';
        photosTaken = [];
        snapCountEl.textContent = '0';
      } catch (err) {
        alert('Kamera tidak bisa diakses 😢\nPastikan kamu memberi izin kamera ya!');
      }
    });
  }

  if (snapBtn) {
    snapBtn.addEventListener('click', () => {
      if (photosTaken.length >= 3) return;
      snapBtn.disabled = true;
      // Countdown 3-2-1
      let count = 3;
      countdownEl.classList.add('active');
      countdownEl.textContent = count;
      const countInterval = setInterval(() => {
        count--;
        if (count > 0) {
          countdownEl.textContent = count;
        } else {
          clearInterval(countInterval);
          countdownEl.classList.remove('active');
          capturePhoto();
        }
      }, 1000);
    });
  }

  function capturePhoto() {
    const wrapper = document.querySelector('.camera-preview-wrapper');
    // Flash effect
    const flash = document.createElement('div');
    flash.className = 'camera-flash';
    wrapper.appendChild(flash);
    setTimeout(() => flash.remove(), 500);

    // Capture from video
    const ctx = photoCanvas.getContext('2d');
    photoCanvas.width = cameraVideo.videoWidth || 640;
    photoCanvas.height = cameraVideo.videoHeight || 480;
    ctx.save();
    ctx.translate(photoCanvas.width, 0);
    ctx.scale(-1, 1); // mirror
    ctx.drawImage(cameraVideo, 0, 0, photoCanvas.width, photoCanvas.height);
    ctx.restore();

    const dataUrl = photoCanvas.toDataURL('image/png');
    photosTaken.push(dataUrl);

    // Update count
    snapCountEl.textContent = photosTaken.length;

    // Place into strip frame
    const frameEl = document.getElementById('strip-frame-' + photosTaken.length);
    if (frameEl) {
      frameEl.innerHTML = '';
      const img = document.createElement('img');
      img.src = dataUrl;
      img.alt = 'Photo ' + photosTaken.length;
      frameEl.appendChild(img);
    }

    snapBtn.disabled = false;

    if (photosTaken.length >= 3) {
      // All photos taken — show strip, stop camera
      setTimeout(() => {
        snapBtn.style.display = 'none';
        if (cameraStream) {
          cameraStream.getTracks().forEach(t => t.stop());
          cameraStream = null;
        }
        cameraArea.style.display = 'none';
        stripContainer.style.display = 'block';
        // Set date
        const dateEl = document.getElementById('strip-date');
        if (dateEl) {
          const now = new Date();
          dateEl.textContent = now.toLocaleDateString('id-ID', {
            day: 'numeric', month: 'long', year: 'numeric'
          });
        }
        stripContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        launchConfetti();
      }, 600);
    }
  }

  // Helper: draw rounded rectangle (compatible with all browsers)
 function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

 // FUNGSI DOWNLOAD UTAMA
// FUNGSI DOWNLOAD UTAMA
if (downloadBtn) {
  downloadBtn.addEventListener('click', () => {
    if (photosTaken.length < 3) {
        alert("Selesaikan foto 3 kali dulu ya!");
        return; 
    }
    
    const W = 600, PAD = 20, GAP = 12;
    const FRAME_W = W - PAD * 2;
    
    // PERBAIKAN 1: Ubah rasio jadi 4/3 biar frame-nya portrait (berdiri) cocok buat selfie HP
    const FRAME_H = Math.round(FRAME_W * 4 / 3); 
    
    const HEADER = 50, FOOTER = 150;
    const totalH = PAD + HEADER + (FRAME_H + GAP) * 3 - GAP + FOOTER + PAD;

    const c = document.createElement('canvas');
    c.width = W; c.height = totalH;
    const cx = c.getContext('2d');

    // 1. Background
    const grad = cx.createLinearGradient(0, 0, 0, totalH);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(1, '#fdf2f8');
    cx.fillStyle = grad;
    cx.fillRect(0, 0, W, totalH);

    // 2. Border Luar
    cx.strokeStyle = '#fbcfe8';
    cx.lineWidth = 4;
    drawRoundedRect(cx, 2, 2, W - 4, totalH - 4, 16);
    cx.stroke();

    // 3. Header text
    cx.fillStyle = '#ec4899';
    cx.font = 'bold 28px sans-serif';
    cx.textAlign = 'center';
    cx.fillText('🎂 Happy Birthday! 🎂', W / 2, PAD + 36);

    let y = PAD + HEADER;

    // 4. Draw All Photos dengan Logika Anti-Gepeng (Object-fit: cover manual)
    const drawAllPhotos = () => {
      const promises = photosTaken.map((src, i) => {
        return new Promise(resolve => {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.onload = () => {
            const fy = y + i * (FRAME_H + GAP);
            
            // Frame border
            cx.strokeStyle = '#fbcfe8';
            cx.lineWidth = 3;
            drawRoundedRect(cx, PAD - 2, fy - 2, FRAME_W + 4, FRAME_H + 4, 10);
            cx.stroke();
            
            // PERBAIKAN 2: Rumus matematika untuk crop tengah (anti-gepeng)
            const imgRatio = img.width / img.height;
            const frameRatio = FRAME_W / FRAME_H;
            
            let sWidth = img.width;
            let sHeight = img.height;
            let sx = 0;
            let sy = 0;

            if (imgRatio > frameRatio) {
                // Gambar aslinya terlalu lebar -> potong kiri & kanan
                sWidth = img.height * frameRatio;
                sx = (img.width - sWidth) / 2;
            } else {
                // Gambar aslinya terlalu tinggi -> potong atas & bawah
                sHeight = img.width / frameRatio;
                sy = (img.height - sHeight) / 2;
            }
            
            // Photo (clipped with rounded rect)
            cx.save();
            drawRoundedRect(cx, PAD, fy, FRAME_W, FRAME_H, 8);
            cx.clip();
            
            // Menggunakan 9 parameter drawImage untuk menaruh gambar yang sudah di-crop
            cx.drawImage(img, sx, sy, sWidth, sHeight, PAD, fy, FRAME_W, FRAME_H);
            cx.restore();
            resolve();
          };
          img.onerror = () => resolve(); 
          img.src = src;
        });
      });
      return Promise.all(promises);
    };

    drawAllPhotos().then(() => {
      const footerY = y + 3 * (FRAME_H + GAP) - GAP + 10;

      const drawChars = () => {
        return new Promise(res => {
          let loaded = 0;
          const img1 = new Image();
          const img2 = new Image();
          
          const check = () => { 
              loaded++; 
              if(loaded === 2) res(); 
          };
          
          img1.onload = () => { cx.drawImage(img1, W/2 - 65, footerY, 60, 60); check(); };
          img2.onload = () => { cx.drawImage(img2, W/2 + 5, footerY, 60, 60); check(); };
          img1.onerror = check; 
          img2.onerror = check;

          // Ingat sesuaikan nama file karakternya
          img1.src = 'nailong.png'; 
          img2.src = 'bopeep.png';
       });
      };

      drawChars().then(() => {
        // 5. Footer Text
        cx.fillStyle = '#ec4899';
        cx.font = '16px sans-serif';
        const now = new Date();
        cx.fillText(now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }), W / 2, footerY + 80);
        cx.font = 'bold 22px sans-serif';
        cx.fillText('💖 with love 💖', W / 2, footerY + 110);

        // 6. Eksekusi Download
        c.toBlob(function(blob) {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.download = 'birthday-photobooth.png';
          link.href = url;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }, 'image/png');
      });
    });
  });
}
  // Retake
  if (retakeBtn) {
    retakeBtn.addEventListener('click', () => {
      photosTaken = [];
      snapCountEl.textContent = '0';
      // Reset frames
      for (let i = 1; i <= 3; i++) {
        const f = document.getElementById('strip-frame-' + i);
        if (f) f.innerHTML = '<div class="frame-placeholder">📷 ' + i + '</div>';
      }
      stripContainer.style.display = 'none';
      cameraArea.style.display = 'block';
      startCameraBtn.style.display = 'inline-flex';
      snapBtn.style.display = 'none';
    });
  }
});
