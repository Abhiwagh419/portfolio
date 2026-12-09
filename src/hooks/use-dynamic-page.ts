import { useEffect } from "react";

/**
 * Small, dependency-free motion layer for the home page:
 * scroll progress bar, section reveals, active nav link, number count-up,
 * and a gentle cursor tilt on the hero stamp. Everything is skipped for
 * visitors who prefer reduced motion, and content stays visible without JS.
 */
export function useDynamicPage(pageKey?: string) {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    // Scroll progress + "top of page" nav reset
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".site-nav a"));
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll", max > 0 ? String(Math.min(1, window.scrollY / max)) : "0");
      if (window.scrollY < 120) navLinks.forEach((a) => a.removeAttribute("data-active"));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });

    // Highlight the nav link of the section in view
    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          navLinks.forEach((a) =>
            a.toggleAttribute("data-active", a.getAttribute("href") === `/#${entry.target.id}`),
          );
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navLinks.forEach((a) => {
      const section = document.getElementById(a.getAttribute("href")?.split("#")[1] ?? "");
      if (section) navObserver.observe(section);
    });
    cleanups.push(() => navObserver.disconnect());

    if (reduce) return () => cleanups.forEach((fn) => fn());

    // Reveal blocks as they scroll into view (only ones that start below the fold)
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    for (const el of revealEls) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("is-armed");
        revealObserver.observe(el);
      }
    }
    cleanups.push(() => {
      revealObserver.disconnect();
      revealEls.forEach((el) => el.classList.remove("is-armed", "is-in"));
    });

    // Count numbers up once visible
    document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
      const target = Number(el.getAttribute("data-count"));
      const decimals = Number(el.getAttribute("data-decimals") ?? 0);
      const suffix = el.getAttribute("data-suffix") ?? "";
      const finalText = el.textContent ?? "";
      let frame = 0;
      const observer = new IntersectionObserver(
        ([entry], obs) => {
          if (!entry?.isIntersecting) return;
          obs.disconnect();
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / 1200);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = t < 1 ? (target * eased).toFixed(decimals) + suffix : finalText;
            if (t < 1) frame = requestAnimationFrame(tick);
          };
          frame = requestAnimationFrame(tick);
        },
        { threshold: 0.6 },
      );
      observer.observe(el);
      cleanups.push(() => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        el.textContent = finalText;
      });
    });

    // Hero stamp drifts and tilts with the cursor (mouse devices only)
    const stamp = document.querySelector<HTMLElement>(".hero-stamp");
    const parallax = document.querySelector<HTMLElement>(".hero-parallax");
    if (stamp && window.matchMedia("(pointer: fine)").matches) {
      const onMove = (e: MouseEvent) => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        stamp.style.setProperty("--tx", `${(x * 18).toFixed(1)}px`);
        stamp.style.setProperty("--ty", `${(y * 12).toFixed(1)}px`);
        stamp.style.setProperty("--tr", `${(x * 5).toFixed(2)}deg`);
        parallax?.style.setProperty("--vx", `${(x * -14).toFixed(1)}px`);
        parallax?.style.setProperty("--vy", `${(y * -10).toFixed(1)}px`);
      };
      window.addEventListener("mousemove", onMove, { passive: true });
      cleanups.push(() => window.removeEventListener("mousemove", onMove));
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pageKey]);
}
