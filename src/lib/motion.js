import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Foydalanuvchi harakatni kamaytirishni yoqqan bo'lsa, animatsiya ishlamaydi
export const FULL_MOTION = "(prefers-reduced-motion: no-preference)";

// Bo'lim ichidagi [data-reveal] elementlar scroll qilinganda bir marta yuqoriga chiqadi
export function useScrollReveal(scopeRef) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return undefined;

    const mm = gsap.matchMedia();
    mm.add(FULL_MOTION, () => {
      const items = scope.querySelectorAll("[data-reveal]");
      if (!items.length) return;
      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          clearProps: "transform",
          scrollTrigger: { trigger: scope, start: "top 85%", once: true },
        }
      );
    });

    return () => mm.revert();
  }, [scopeRef]);
}

// Sahifa ochilganda hero matnlari ketma-ket paydo bo'ladi
export function useHeroIntro(scopeRef) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return undefined;

    const mm = gsap.matchMedia();
    mm.add(FULL_MOTION, () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        scope.querySelectorAll("[data-hero]"),
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 }
      ).fromTo(
        scope.querySelectorAll("[data-hero-media]"),
        { autoAlpha: 0, scale: 0.94, rotate: -2 },
        { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.1 },
        "<0.15"
      );
    });

    return () => mm.revert();
  }, [scopeRef]);
}

// Kartochkalar (menyu filtrlanganda) ketma-ket chiqadi
export function useCardStagger(containerRef, key) {
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || !container.children.length) return undefined;

    const mm = gsap.matchMedia();
    mm.add(FULL_MOTION, () => {
      gsap.fromTo(
        container.children,
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          ease: "power2.out",
          stagger: 0.06,
          clearProps: "transform",
        }
      );
    });

    return () => mm.revert();
  }, [containerRef, key]);
}

// Bir martalik "pulse" effekti (savatga qo'shilganda, savat soni o'zgarganda)
export function pulse(element, scale = 0.9) {
  if (!element || !window.matchMedia(FULL_MOTION).matches) return;
  gsap.fromTo(
    element,
    { scale },
    { scale: 1, duration: 0.45, ease: "back.out(2.5)", overwrite: "auto" }
  );
}
