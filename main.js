var t1 = gsap.timeline({
    scrollTrigger: {
        trigger: "#s1",
        start: "0% 80%",
        end: "50% 50%",
        scrub: true,
    }
})

var t2 = gsap.timeline({
    scrollTrigger: {
        trigger: "#s2",
        start: "0% 80%",
        end: "50% 50%",
        scrub: true,
    }
})

var t3 = gsap.timeline({
    scrollTrigger: {
        trigger: "#s3",
        start: "0% 65%",
        end: "50% 50%",
        scrub: true,
    }
})
t1.to(".hero-center-image", {
    top: "126%",
    width: "15vw",
    left:"52.5%",
    rotate: "0",
})
t2.to(".hero-center-image", {
    top: "217%",
    width: "11vw",
    left:"28.7%",
})
t3.to(".hero-center-image", {
    top: "285%",
    width: "19vw",
    left:"29%",
    rotate: "-53deg",
})









// main.js

gsap.registerPlugin(ScrollTrigger);

// Simple example animations for hero + cards + sections
function initAnimations() {

  // Hero title animation
  gsap.from("h1", {
    opacity: 0,
    y: 100,
    duration: 1.5,
    ease: "power4.out",
  });

  // Hero center image animation
  gsap.from(".hero-center-image img", {
    opacity: 0,
    scale: 0.8,
    duration: 1.5,
    delay: 0.3,
    ease: "back.out(1.7)",
  });

  // Cards animation (scroll based)
  gsap.utils.toArray(".card").forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      y: 100,
      duration: 1,
      delay: i * 0.1,
      ease: "power3.out",
    });
  });

  // Section fade-in on scroll
  gsap.utils.toArray("section").forEach((sec) => {
    gsap.from(sec, {
      scrollTrigger: {
        trigger: sec,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      y: 80,
      duration: 1,
      ease: "power2.out",
    });
  });
}

// Run for all devices, but adjust if mobile
function responsiveAnimations() {
  const isMobile = window.innerWidth <= 768;

  if (isMobile) {
    // disable heavy parallax or big motions on mobile
    ScrollTrigger.config({ limitCallbacks: true });
    gsap.set(".hero-center-image img", { rotate: 0 });
  } else {
    // desktop-specific effect (optional parallax)
    gsap.to(".hero-center-image img", {
      yPercent: -10,
      scrollTrigger: {
        trigger: ".hero",
        scrub: 1,
      },
    });
  }

  // initialize animations common to both
  initAnimations();
}

// call once
responsiveAnimations();

// also reinit when window resized (for better responsive behavior)
window.addEventListener("resize", () => {
  ScrollTrigger.refresh();
});

