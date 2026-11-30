/* =========================================================
   IM22503 - Interactive Scripts & Canvas Particle Animation
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // 2. Interactive Canvas Floating Orb Animation (Modern Flash Equivalent)
  const canvas = document.getElementById("bg-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let particles = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    class Orb {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * 4 + 1.5;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.color = Math.random() > 0.5
          ? "rgba(255, 77, 148, 0.45)"
          : "rgba(168, 85, 247, 0.45)";
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    for (let i = 0; i < 45; i++) {
      particles.push(new Orb());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    };
    animate();
  }

  // 3. Portfolio Category Filter (portfolio.html)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");
      projectCards.forEach((card) => {
        if (category === "all" || card.getAttribute("data-category") === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 4. Custom Video Controls (video.html)
  const videoEl = document.getElementById("portfolio-video");
  const playPauseBtn = document.getElementById("btn-play-pause");
  const muteBtn = document.getElementById("btn-mute");
  const restartBtn = document.getElementById("btn-restart");

  if (videoEl && playPauseBtn) {
    playPauseBtn.addEventListener("click", () => {
      if (videoEl.paused) {
        videoEl.play();
        playPauseBtn.textContent = "Pause Video";
      } else {
        videoEl.pause();
        playPauseBtn.textContent = "Play Video";
      }
    });

    muteBtn.addEventListener("click", () => {
      videoEl.muted = !videoEl.muted;
      muteBtn.textContent = videoEl.muted ? "Unmute" : "Mute";
    });

    restartBtn.addEventListener("click", () => {
      videoEl.currentTime = 0;
      videoEl.play();
      playPauseBtn.textContent = "Pause Video";
    });
  }

  // 5. Guestbook / Comments Form Submission (comments.html)
  const commentForm = document.getElementById("comment-form");
  const commentList = document.getElementById("comment-list");

  if (commentForm && commentList) {
    commentForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("visitor-name").value.trim();
      const email = document.getElementById("visitor-email").value.trim();
      const rating = document.getElementById("visitor-rating").value;
      const message = document.getElementById("visitor-message").value.trim();

      if (!name || !message) return;

      const dateStr = new Date().toLocaleDateString("en-MY", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });

      const newCard = document.createElement("div");
      newCard.className = "comment-item";
      newCard.innerHTML = `
        <div class="comment-meta">
          <strong>${escapeHTML(name)} (${escapeHTML(rating)})</strong>
          <span>${dateStr}</span>
        </div>
        <p>${escapeHTML(message)}</p>
      `;

      commentList.prepend(newCard);
      commentForm.reset();
      alert("Terima kasih! Komen anda telah berjaya dihantar.");
    });
  }
});

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, (tag) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[tag]));
}