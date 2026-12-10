// Scroll behavior and interactions are intentionally not included because this
// build is limited to the Hero and Materials sections.

const bonesSection = document.querySelector(".bones");

if (bonesSection) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    bonesSection.classList.add("is-js-ready");

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            bonesSection.classList.add("is-visible");
            currentObserver.unobserve(bonesSection);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(bonesSection);
  }
}

const timelapseVideo = document.querySelector(".timelapse video");

if (timelapseVideo) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    let autoplayAttempted = false;

    const timelapseObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (autoplayAttempted) {
            observer.unobserve(timelapseVideo);
            return;
          }

          if (entry.isIntersecting) {
            autoplayAttempted = true;
            const playPromise = timelapseVideo.play();

            if (playPromise && typeof playPromise.catch === "function") {
              playPromise.catch(() => {});
            }

            observer.unobserve(timelapseVideo);
          }
        });
      },
      { threshold: 0.5 }
    );

    timelapseObserver.observe(timelapseVideo);
  }
}

const hotspotSection = document.querySelector(".hotspots");

if (hotspotSection) {
  const plusButtons = Array.from(hotspotSection.querySelectorAll(".hotspots__plus"));
  const zooms = Array.from(hotspotSection.querySelectorAll(".hotspots__zoom"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const getZoom = (button) => {
    const targetId = button.getAttribute("aria-controls");
    return document.getElementById(targetId);
  };

  const closeZoom = (zoom, restoreFocus = true) => {
    if (!zoom || zoom.hidden) return;

    const opener = plusButtons.find((button) => button.getAttribute("aria-controls") === zoom.id);

    const hide = () => {
      zoom.hidden = true;
      zoom.classList.remove("is-closing", "is-opening");
      if (opener) opener.setAttribute("aria-expanded", "false");
      if (restoreFocus && opener) opener.focus();
    };

    if (reduceMotion.matches) {
      hide();
      return;
    }

    zoom.classList.remove("is-opening");
    zoom.classList.add("is-closing");

    zoom.addEventListener("animationend", hide, { once: true });
  };

  const openZoom = (button) => {
    const zoom = getZoom(button);
    if (!zoom) return;

    if (window.matchMedia("(max-width: 599px)").matches) {
      zooms.forEach((otherZoom) => {
        if (otherZoom !== zoom && !otherZoom.hidden) closeZoom(otherZoom, false);
      });
    }

    if (!zoom.hidden) {
      closeZoom(zoom);
      return;
    }

    zoom.hidden = false;
    zoom.classList.remove("is-closing");
    if (!reduceMotion.matches) zoom.classList.add("is-opening");
    button.setAttribute("aria-expanded", "true");
  };

  plusButtons.forEach((button) => {
    button.addEventListener("click", () => openZoom(button));
  });

  zooms.forEach((zoom) => {
    const closeButton = zoom.querySelector(".hotspots__close");
    if (closeButton) {
      closeButton.addEventListener("click", (event) => {
        event.stopPropagation();
        closeZoom(zoom);
      });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      zooms.forEach((zoom) => closeZoom(zoom));
    }
  });

  document.addEventListener("click", (event) => {
    zooms.forEach((zoom) => {
      if (!zoom.hidden && !zoom.contains(event.target)) {
        const clickedPlus = plusButtons.includes(event.target.closest(".hotspots__plus"));
        if (!clickedPlus) closeZoom(zoom);
      }
    });
  });
}

const finalSection = document.querySelector(".final");

if (finalSection) {
  const portrait = finalSection.querySelector(".final__portrait");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (portrait) {
    if (!reduceMotion.matches && "IntersectionObserver" in window) {
      portrait.classList.add("is-final-js-ready");

      const finalObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              portrait.classList.remove("is-final-js-ready");
              portrait.classList.add("is-final-visible");
              observer.unobserve(finalSection);
            }
          });
        },
        { threshold: 0.3 }
      );

      finalObserver.observe(finalSection);
    }
  }
}

const hero = document.querySelector(".hero");

if (hero) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const heroTitle = hero.querySelector(".hero__title");
  const heroSubtitle = hero.querySelector(".hero__subtitle");

  if (!reduceMotion.matches) {
    hero.classList.add("is-hero-js-ready");

    requestAnimationFrame(() => {
      if (heroTitle) heroTitle.classList.add("is-hero-visible");

      window.setTimeout(() => {
        if (heroSubtitle) heroSubtitle.classList.add("is-hero-visible");
      }, 200);
    });
  }
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reduceMotion.matches && "IntersectionObserver" in window) {
  const headingSelectors = [
    ".bones__heading",
    ".timelapse__heading",
    ".details__heading",
    ".final__heading",
    ".fin__heading"
  ];

  const headingElements = document.querySelectorAll(headingSelectors.join(","));
  headingElements.forEach((element) => element.classList.add("is-motion-ready"));

  const headingObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-motion-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  headingElements.forEach((element) => headingObserver.observe(element));

  const detailAndFinElements = document.querySelectorAll(
    ".details__cluster, .fin__thanks, .fin__info, .fin__links"
  );

  detailAndFinElements.forEach((element) => element.classList.add("is-motion-ready"));

  const detailAndFinObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-motion-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  detailAndFinElements.forEach((element) => detailAndFinObserver.observe(element));
}
