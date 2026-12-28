document.addEventListener("DOMContentLoaded", () => {
  const navLinks = Array.from(
    document.querySelectorAll(
      ".navbar .nav-link[data-section-link], .navbar .navbar-brand[data-section-link]"
    )
  );
  if (!navLinks.length) return;

  const homeNavLink = document.querySelector(
    '.navbar .nav-link[data-section-link][href$="#home"]'
  );

  const sectionMap = new Map();
  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;

    const id = href.slice(hashIndex + 1);
    const target = document.getElementById(id);
    if (!sectionMap.has(id) || link.classList.contains("nav-link")) {
      sectionMap.set(id, { link, target });
    }
  });

  const sections = Array.from(sectionMap.entries())
    .filter(([, entry]) => Boolean(entry.target))
    .map(([id, entry]) => ({ id, link: entry.link, target: entry.target }));

  let urlTimer = null;
  let isClickScrolling = false;
  let scrollUnlockTimer = null;

  const applyActiveLink = (activeLink) => {
    const targetActiveLink = activeLink?.classList.contains("navbar-brand")
      ? homeNavLink
      : activeLink;

    navLinks.forEach((link) => {
      if (!link.classList.contains("nav-link")) return;
      const isMatch = link === targetActiveLink;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const syncUrl = (id) => {
    const pathname = window.location.pathname || "/";
    const nextUrl = id === "home" ? pathname : `${pathname}#${id}`;
    const targetHref = new URL(nextUrl, window.location.origin).href;
    if (window.location.href !== targetHref) {
      history.replaceState(history.state, "", nextUrl);
    }
  };

  const setActiveById = (id, { updateUrl = false, immediateUrl = false } = {}) => {
    const entry = sectionMap.get(id);
    if (!entry) return;

    applyActiveLink(entry.link);

    if (!updateUrl) return;
    clearTimeout(urlTimer);
    if (immediateUrl) {
      syncUrl(id);
    } else {
      urlTimer = setTimeout(() => syncUrl(id), 150);
    }
  };

  const initialHash = window.location.hash.replace(/^#/, "");
  if (initialHash && sectionMap.has(initialHash)) {
    setActiveById(initialHash, { updateUrl: false });
  } else if (sectionMap.has("home")) {
    setActiveById("home", { updateUrl: false });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href") || "";
      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;

      const id = href.slice(hashIndex + 1);
      const entry = sectionMap.get(id);

      if (!entry?.target && id !== "home") return;

      event.preventDefault();
      isClickScrolling = true;
      applyActiveLink(link);
      clearTimeout(urlTimer);
      syncUrl(id);

      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (entry?.target) {
        const navHeight = (document.querySelector(".navbar")?.offsetHeight || 72) + 12;
        const top = entry.target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }

      const collapseEl = document.getElementById("navbarContent");
      if (collapseEl && collapseEl.classList.contains("show") && window.bootstrap?.Collapse) {
        window.bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
      }

      clearTimeout(scrollUnlockTimer);
      scrollUnlockTimer = setTimeout(() => {
        isClickScrolling = false;
      }, 850);
    });
  });

  const getCurrentSectionId = () => {
    if (!sections.length) return "home";

    if (window.scrollY < 120) {
      return "home";
    }

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom) {
      return sections[sections.length - 1].id;
    }

    const navOffset = (document.querySelector(".navbar")?.offsetHeight || 72) + 48;
    let currentId = sections[0].id;
    for (const section of sections) {
      if (section.target.getBoundingClientRect().top <= navOffset) {
        currentId = section.id;
      }
    }
    return currentId;
  };

  const updateFromScroll = () => {
    if (isClickScrolling || !sections.length) return;
    setActiveById(getCurrentSectionId(), { updateUrl: true, immediateUrl: false });
  };

  let scrollRaf = null;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        updateFromScroll();
        scrollRaf = null;
      });
    },
    { passive: true }
  );

  window.addEventListener(
    "scrollend",
    () => {
      if (isClickScrolling || !sections.length) return;
      setActiveById(getCurrentSectionId(), { updateUrl: true, immediateUrl: true });
    },
    { passive: true }
  );
});
