
document.getElementById("resume-btn").addEventListener("click", function() {
    this.style.transform = "scale(0.95)";
    setTimeout(() => {
        this.style.transform = "scale(1)";
    }, 100);
});

  let lastScroll = 0;
  const nav = document.querySelector('.nav-bar');

  window.addEventListener('scroll', () => {
    const current = window.scrollY;

    if (current > lastScroll && current > 50) {
      // scrolling down to shrink
      nav.classList.add('shrink');
    } else {
      // scrolling up to grow back
      nav.classList.remove('shrink');
    }

    lastScroll = current;
  });

