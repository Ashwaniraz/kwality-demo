// ScrollTrigger plugin register karna
  gsap.registerPlugin(ScrollTrigger);

  // Section #s1 ka animation
  gsap.timeline({
    scrollTrigger: {
      trigger: "#s1",
      start: "0% 50%",
      end: "50% 50%",
      scrub: true
    }
  }).to(".hero-center-image", {
    top: "123%",
    left: "52.5%",
    width: "17vw",
    rotate: 0,
    ease: "power2.out"
  });

  // Section #s2 ka animation
  gsap.timeline({
    scrollTrigger: {
      trigger: "#s2",
      start: "0% 50%",
      end: "50% 50%",
      scrub: true
    }
  }).to(".hero-center-image", {
    top: "190%",
    left: "29%",
    width: "11vw",
    rotate: 0,
    ease: "power2.out"
  });

  // Section #s3 ka animation
  gsap.timeline({
    scrollTrigger: {
      trigger: "#s3",
      start: "0% 50%",
      end: "50% 50%",
      scrub: true
    }
  }).to(".hero-center-image", {
    top: "244%",
    left: "29%",
    width: "15vw",
    rotate: -50,
    ease: "power2.out"
  });

  // Navbar animation on page load
  gsap.from(".navbar", {
    y: -100,
    opacity: 0,
    duration: 1,
    ease: "bounce.out"
  });

  gsap.from(".navlist li", {
    y: -40,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
    ease: "power3.out"
  });

  gsap.from(".nav-icons .icon", {
    scale: 0,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: "back.out(1.7)"
  });

  // Scroll par sticky navbar
  window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");
    nav.classList.toggle("sticky", window.scrollY > 50);
  });


