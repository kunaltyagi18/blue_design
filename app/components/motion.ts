import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

export function setupPageMotion(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
  const ease = CustomEase.create("studio-out", "0.22,0.61,0.28,1");
  const media = gsap.matchMedia(root);

  media.add("(prefers-reduced-motion: no-preference)", () => {
    const lenis = new Lenis({ smoothWheel: true, lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (seconds: number) => lenis.raf(seconds * 1000);
    gsap.ticker.add(tick);

    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      const hash = link?.getAttribute("href");
      if (!hash?.startsWith("#") || link?.target || link?.hasAttribute("download")) return;
      const target = document.getElementById(hash.slice(1));
      if (!target || !root.contains(target)) return;
      event.preventDefault();
      if (window.location.hash !== hash) window.history.pushState(null, "", hash);
      // Remove any current sticky displacement before applying scroll margins.
      const panel = target.closest<HTMLElement>("[data-room-pin]");
      const offset = panel?.parentElement
        ? panel.parentElement.getBoundingClientRect().top - panel.getBoundingClientRect().top
        : 0;
      lenis.scrollTo(target, { offset, duration: 1.05, onComplete: () => target.focus({ preventScroll: true }) });
    }

    root.addEventListener("click", navigate);

    const splits = gsap.utils.toArray<HTMLElement>("[data-heading]", root).map((heading) => SplitText.create(heading, {
      type: "words,chars",
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.chars, {
          duration: 0.55, x: 20, autoAlpha: 0, stagger: 0.019, ease: "power2.out",
          scrollTrigger: { trigger: heading, start: "top 90%" },
        });
      },
    }));

    gsap.utils.toArray<HTMLElement>("[data-rise]", root).forEach((item) => {
      gsap.from(item, {
        y: 27, opacity: 0, duration: 0.7, ease, delay: Number(item.dataset.rise) || 0,
        scrollTrigger: { trigger: item, start: "top 95%" },
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-count]", root).forEach((item) => {
      const countUp = gsap.fromTo(item, { textContent: 0 }, {
        textContent: Number(item.textContent),
        snap: { textContent: 1 },
        duration: 1.35,
        ease: "power2.out",
        immediateRender: false,
        paused: true,
      });
      ScrollTrigger.create({
        trigger: item,
        start: "top 92%",
        onEnter(trigger) {
          trigger.kill();
          countUp.play();
        },
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-mask]", root).forEach((item) => {
      const img = item.querySelector("img");
      if (!img) return;
      const reveal = gsap.timeline({ paused: true })
        .from(item, { clipPath: "inset(0 100% 0 0)", duration: 0.9, ease }, 0)
        .from(img, { scale: 1.16, xPercent: -4, duration: 1.3, ease }, 0);
      ScrollTrigger.create({ trigger: item, animation: reveal, start: "top 94%" });
    });

    const disposeHero = root.querySelector(".hero") ? setupHero(root, lenis, ease) : undefined;
    return () => {
      disposeHero?.();
      splits.forEach((split) => split.revert());
      root.removeEventListener("click", navigate);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  });

  return () => media.revert();
}

const frameCount = 60;

// Identical WebPs occupy multiple positions in the original 60-frame timeline.
function frameRuns(portrait: boolean) {
  const runs = [];
  for (let index = 0; index < frameCount;) {
    const count = index === 0 ? 2 : index === 56 ? 4 : portrait && index === 47 ? 3 : 1;
    runs.push({ index, count });
    index += count;
  }
  return runs;
}

function setupHero(root: HTMLElement, lenis: Lenis, ease: gsap.EaseFunction) {
  const hero = root.querySelector<HTMLElement>(".hero")!;
  const loader = hero.querySelector<HTMLElement>(".loader")!;
  const counter = loader.querySelector<HTMLElement>(".loader-percent")!;
  const bar = loader.querySelector<HTMLElement>(".loader-fill")!;
  const canvas = hero.querySelector<HTMLCanvasElement>(".hero-canvas")!;
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) {
    document.documentElement.classList.remove("motion-preflight", "motion-boot");
    return () => {};
  }

  const preloading = window.scrollY < 5 && !window.location.hash && (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type !== "back_forward";
  const portraitFrames = window.matchMedia("(max-width: 767px) and (max-aspect-ratio: 1/1)");
  const playhead = { frame: 0 };
  const progress = { value: 0 };
  let frames: Array<HTMLImageElement | undefined> = [];
  let batch = 0;
  let drawn: HTMLImageElement | undefined;
  let ready = !preloading;
  let intro: gsap.core.Timeline | undefined;
  let resumeFrames: (() => void) | undefined;

  function draw() {
    const target = Math.round(playhead.frame);
    if (target > 0) resumeFrames?.();
    let image = frames[target];
    for (let distance = 1; !image && distance < frameCount; distance++) {
      image = frames[target - distance] ?? frames[target + distance];
    }
    if (!image || image === drawn || !context) return;

    if (canvas.width !== image.naturalWidth || canvas.height !== image.naturalHeight) {
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
    }
    context.drawImage(image, 0, 0);
    canvas.dataset.drawn = "true";
    drawn = image;
  }

  function displayPercent() {
    counter.textContent = Math.round(progress.value) + "%";
    bar.style.transform = "scaleX(" + progress.value / 100 + ")";
  }

  function begin() {
    if (ready) return;
    ready = true;
    draw();

    intro = gsap.timeline({ onComplete: () => { loader.hidden = true; } });
    intro.to(progress, { value: 100, duration: 0.22, ease: "power2.out", overwrite: true, onUpdate: displayPercent })
      .to(loader, { yPercent: -100, duration: 0.8, ease }, 0.27)
      .to(".hero-media", { clipPath: "inset(0 0 0% 0)", duration: 0.96, ease }, 0.42)
      .to(".hero-header", { yPercent: 0, duration: 0.64, ease }, 0.55)
      .to(".hero-line > span", { yPercent: 0, duration: 0.82, stagger: 0.085, ease }, 0.57)
      .to(".hero-detail > span", { yPercent: 0, duration: 0.65, ease }, 0.77)
      .to(".hero-actions > *", { y: 0, opacity: 1, duration: 0.57, stagger: 0.08, ease }, 0.88)
      .call(() => { lenis.start(); ScrollTrigger.refresh(); }, [], 0.94);
  }

  function loadFrames() {
    const thisBatch = ++batch;
    frames = [];
    const folder = portraitFrames.matches ? "mobile" : "desktop";
    const version = portraitFrames.matches ? "portrait-hd" : "kitchen-assembly";
    // Load the opening poses and spaced keyframes first. Fill the gaps only
    // when playback starts, prioritising the current position during fast scroll.
    const runs = frameRuns(portraitFrames.matches);
    const initial = runs.filter(({ index }) => index < 10 || index % 6 === 0 || index === 56);
    const deferred = runs.filter(run => !initial.includes(run));
    const workers = portraitFrames.matches ? 5 : 7;
    const started = performance.now();
    const initialCount = initial.length;
    let completed = 0;
    let running = 0;
    let playing = playhead.frame > 0;

    function takeNext() {
      if (thisBatch !== batch || running >= workers) return;
      const opening = initial.length > 0;
      if (!opening && (!playing || !deferred.length)) return;
      if (!opening) {
        const target = playhead.frame;
        deferred.sort((a, b) => Math.abs(a.index - target) - Math.abs(b.index - target));
      }
      const { index, count } = (opening ? initial : deferred).shift()!;
      running++;
      const frame = new Image();
      frame.decoding = "async";

      function advance(success: boolean) {
        if (thisBatch !== batch) return;
        running--;
        if (success) {
          for (let offset = 0; offset < count; offset++) frames[index + offset] = frame;
          draw();
        }
        if (!ready && opening) {
          completed++;
          gsap.to(progress, { value: Math.min(98, 7 + completed / initialCount * 94), duration: 0.2, overwrite: true, onUpdate: displayPercent });
          if (completed === initialCount) {
            window.clearTimeout(endWait);
            endWait = window.setTimeout(begin, Math.max(0, 980 - (performance.now() - started)));
          }
        }
        takeNext();
      }

      frame.onload = () => advance(true);
      frame.onerror = () => advance(false);
      frame.src = `/hero/${folder}/f-${String(index + 1).padStart(3, "0")}.webp?v=${version}`;
    }

    function startWorkers() {
      for (let worker = 0; worker < workers; worker++) takeNext();
    }
    resumeFrames = () => {
      resumeFrames = undefined;
      playing = true;
      startWorkers();
    };
    startWorkers();
  }

  hero.dataset.motion = "true";
  if (preloading) {
    loader.hidden = false;
    lenis.stop();
    gsap.set(".hero-media", { clipPath: "inset(0 0 100% 0)" });
    gsap.set(".hero-header", { yPercent: -110 });
    gsap.set(".hero-line > span, .hero-detail > span", { yPercent: 110 });
    gsap.set(".hero-actions > *", { y: 22, opacity: 0 });
  }

  document.documentElement.classList.remove("motion-preflight", "motion-boot");

  const scrub = gsap.timeline({ paused: true })
    .to(playhead, { frame: frameCount - 1, ease: "none", duration: 1, onUpdate: draw })
    .to({}, { duration: 0.22 });
  ScrollTrigger.create({ animation: scrub, trigger: hero, start: "top top", end: "bottom bottom", scrub: 0.14 });

  let endWait = preloading ? window.setTimeout(begin, 2900) : undefined;
  const preloadNearby = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    loadFrames();
    portraitFrames.addEventListener("change", loadFrames);
    preloadNearby.disconnect();
  }, { rootMargin: "35% 0px" });

  if (preloading) {
    loadFrames();
    portraitFrames.addEventListener("change", loadFrames);
  } else {
    preloadNearby.observe(hero);
  }
  ScrollTrigger.refresh();

  return () => {
    batch++;
    window.clearTimeout(endWait);
    preloadNearby.disconnect();
    portraitFrames.removeEventListener("change", loadFrames);
    gsap.killTweensOf(progress);
    intro?.revert();
    loader.hidden = true;
    delete hero.dataset.motion;
    delete canvas.dataset.drawn;
    gsap.set(".hero-media, .hero-header, .hero-line > span, .hero-detail > span, .hero-actions > *", { clearProps: "all" });
  };
}
