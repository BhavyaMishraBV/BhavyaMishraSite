/* =========================================
   MY PROJECTS — PAGE INTERACTIONS
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // Smooth scrolling for internal page links
  document.querySelectorAll('.mp-page a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
      });
    });
  });


  // Hero video fallback
  const heroVideo = document.querySelector(".mp-hero-video");

  if (heroVideo) {
    heroVideo.addEventListener("error", () => {
      heroVideo.style.display = "none";
    });

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motionPreference.matches) {
      heroVideo.pause();
    }
  }


  // Subtle story-card reveal
  const stories = document.querySelectorAll(".mp-story");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reducedMotion) {

    stories.forEach(story => {
      story.classList.add("mp-reveal-pending");
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("mp-revealed");
          observer.unobserve(entry.target);
        }

      });
    }, {
      threshold: 0.08
    });

    stories.forEach(story => observer.observe(story));
  }

});
