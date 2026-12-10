import { useEffect, useLayoutEffect, useRef } from "react";
import {
  HeroSection,
  StatusBadge,
  BadgeMotion,
  StatusDot,
  TitleEntrance,
  PortraitEntrance,
  HybridTitle,
  TitleLineSans,
  TitleLineSerif,
  Subtitle,
  SubtitleMotion,
  HeroBackdrop,
  ShowcaseBand,
  ShowcaseTrack,
  ShowcaseScreen,
  PortraitMotion
} from "./style";
import { PortraitReveal } from "../PortraitReveal";
import { portfolioData } from "../../data/portfolio";
import { heroShowcase } from "../../data/heroShowcase";

export function Hero({ heroData = portfolioData.hero, profileData = portfolioData.profile }) {
  const heroRef = useRef(null);
  const portraitMotionRef = useRef(null);
  const showcaseRef = useRef(null);

  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const navigation = performance.getEntriesByType("navigation")[0];
    if (reducedMotion.matches || window.scrollY > 8 ||
      (window.location.hash && window.location.hash !== "#home") || navigation?.type === "back_forward") return;
    const hero = heroRef.current;
    const compact = window.matchMedia("(max-width: 900px)").matches;
    const curve = "cubic-bezier(.22, 1, .36, 1)";
    const animate = (selector, distance, duration, delay = 0) => {
      const element = hero.querySelector(selector);
      if (!element || !element.getClientRects().length) return null;
      return element.animate([
        { opacity: 0, transform: `translateY(${distance}px)` },
        { opacity: 1, transform: "none" },
      ], { duration, delay, easing: curve, fill: "backwards" });
    };
    // One entrance per visual plane; the scroll timeline owns their outer layers.
    const animations = [
      animate("[data-portrait-entrance]", 64, 700),
      animate("[data-title-entrance]", compact ? 6 : 10, 560, 35),
      animate("[data-showcase-entrance]", compact ? 6 : 14, 620, 60),
      animate("[data-hero-badge]", 0, 460),
      animate("[data-hero-subtitle]", 0, 480, 70),
    ].filter(Boolean);
    let disposed = false;
    const finish = () => {
      animations.forEach((animation) => { if (animation.playState !== "finished") animation.finish(); });
    };
    const onScroll = () => { if (window.scrollY > 12) finish(); };
    const onPreference = () => { if (reducedMotion.matches) finish(); };
    const onVisibility = () => { if (document.hidden) finish(); };
    const removeListeners = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", finish);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", onPreference);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", finish);
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", onPreference);
    Promise.all(animations.map((animation) => animation.finished.catch(() => {}))).then(() => {
      if (!disposed) removeListeners();
    });
    return () => {
      disposed = true;
      removeListeners();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const range = hero.closest("[data-nav-section='home']");
    if (!range) return;
    const portrait = portraitMotionRef.current;
    const showcase = showcaseRef.current;
    const screens = [...showcase.children];
    const title = hero.querySelector("h1");
    const subtitle = hero.querySelector("[data-subtitle-motion]");
    const backdrop = hero.querySelector("[data-hero-backdrop]");
    const badge = hero.querySelector("[data-badge-motion]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shortViewport = window.matchMedia("(max-height: 600px)");
    const mobile = window.matchMedia("(max-width: 900px)");
    let frame = 0;
    let start = 0;
    let distance = 1;
    let heroWidth = 1;
    let needsMeasurement = true;
    let previousProgress = -1;
    let previousCompact = null;
    let previousHeroWidth = 0;
    let previousViewportHeight = 0;
    const reset = () => {
      [portrait, title, subtitle, backdrop, showcase, badge].filter(Boolean).forEach((element) => {
        element.style.removeProperty("transform");
        element.style.removeProperty("opacity");
      });
      delete showcase.dataset.orbit;
      screens.forEach((screen) => screen.style.removeProperty("transform"));
      delete range.dataset.heroMotion;
      previousProgress = -1;
    };
    const paint = () => {
      frame = 0;
      if (reducedMotion.matches || shortViewport.matches) {
        if (previousProgress !== -1) reset();
        return;
      }
      if (needsMeasurement) {
        const bounds = range.getBoundingClientRect();
        start = bounds.top + window.scrollY;
        heroWidth = hero.clientWidth;
        distance = Math.max(1, bounds.height - range.firstElementChild.offsetHeight);
        needsMeasurement = false;
      }
      const progress = Math.max(0, Math.min(1, (window.scrollY - start) / distance));
      const compact = mobile.matches;
      if (progress === previousProgress && compact === previousCompact && heroWidth === previousHeroWidth && window.innerHeight === previousViewportHeight) return;
      previousProgress = progress;
      previousCompact = compact;
      previousHeroWidth = heroWidth;
      previousViewportHeight = window.innerHeight;
      const eased = progress * progress * (3 - 2 * progress);
      range.dataset.heroMotion = "true";
      // A finite arc changes each screen's depth continuously. No wrapping or jumps.
      showcase.dataset.orbit = "true";
      screens.forEach((screen, index) => {
        const position = (index - (screens.length - 1) / 2) * .58 + (.5 - eased) * (compact ? .42 : .72);
        const depth = Math.min(1.6, Math.abs(position));
        const x = Math.sin(position * .65) * heroWidth * (compact ? 1.25 : .73);
        const y = -position * position * (compact ? 5 : 13);
        const scale = (compact ? .82 : .72) + depth * (compact ? .12 : .23);
        const rotation = -position * (compact ? 13 : 24);
        screen.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) rotateY(${rotation}deg) scale(${scale})`;
      });
      if (badge) {
        badge.style.transform = `translate3d(0, ${-eased * (compact ? 8 : 20)}px, 0)`;
        badge.style.opacity = String(1 - eased);
      }
      // Write only to independent visual planes, never React state.
      const textTransform = `translate3d(0, ${-eased * (compact ? 8 : 22)}px, 0)`;
      title.style.transform = textTransform;
      subtitle.style.transform = textTransform;
      portrait.style.transform = `translate3d(0, ${eased * (window.innerHeight <= 740 ? 42 : 65)}px, 0)`;
      portrait.style.opacity = "1";
      backdrop.style.transform = `translate3d(0, ${-eased * (compact ? 14 : 36)}px, 0) scale(${1 + eased * .08})`;
      backdrop.style.opacity = String(1 - eased * .7);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const measure = () => { needsMeasurement = true; schedule(); };
    const observer = new ResizeObserver(measure);
    observer.observe(range);
    observer.observe(range.firstElementChild);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reducedMotion.addEventListener("change", measure);
    shortViewport.addEventListener("change", measure);
    mobile.addEventListener("change", measure);
    paint();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reducedMotion.removeEventListener("change", measure);
      shortViewport.removeEventListener("change", measure);
      mobile.removeEventListener("change", measure);
      reset();
    };
  }, []);

  const badgeText = heroData?.badge || profileData?.statusText || portfolioData.profile.statusText;
  const prefix = heroData?.titlePrefix || portfolioData.hero.titlePrefix;
  const serif = heroData?.titleSerif || portfolioData.hero.titleSerif;
  const suffix = heroData?.titleSuffix || portfolioData.hero.titleSuffix;
  const description =
    heroData?.description ||
    portfolioData.hero.description;

  return (
    <HeroSection ref={heroRef}>
      <HeroBackdrop data-hero-backdrop aria-hidden="true" />
      {profileData?.available && (
        <BadgeMotion data-badge-motion>
        <StatusBadge data-hero-badge>
          <StatusDot aria-hidden="true" />
          <span>{badgeText}</span>
        </StatusBadge>
        </BadgeMotion>
      )}

      <TitleEntrance data-title-entrance>
      <HybridTitle>
        <TitleLineSans>{prefix}</TitleLineSans>
        <TitleLineSerif>{serif}</TitleLineSerif>
        <TitleLineSans>{suffix}</TitleLineSans>
      </HybridTitle>
      </TitleEntrance>

      <SubtitleMotion data-subtitle-motion>
        <Subtitle data-hero-subtitle>{description}</Subtitle>
      </SubtitleMotion>
      <ShowcaseBand data-showcase-entrance aria-label="Estudos de interface. Mockups temporários">
        <ShowcaseTrack ref={showcaseRef}>
          {heroShowcase.map((screen) => <ShowcaseScreen key={screen.id} $tone={screen.tone} $layout={screen.layout}>
            <div className="screen-chrome" aria-hidden="true"><i /><i /><i /><span /></div>
            {screen.previewSrc ? <img src={screen.previewSrc} alt={`Prévia de ${screen.title}`} loading="lazy" /> :
              <div className="screen-ui" aria-hidden="true">
                <div className="ui-sidebar"><b /><i /><i /><i /><i /></div>
                <div className="ui-main"><div className="ui-heading"><b /><i /></div>
                  <div className="ui-content"><div className="ui-feature"><span /><span /><span /><span /><span /></div>
                    <div className="ui-tile" /><div className="ui-tile" /><div className="ui-tile" /></div>
                </div>
              </div>}
            <figcaption><span>{screen.title}</span><small>{screen.previewSrc ? "Prévia" : "Mockup temporário"}</small></figcaption>
          </ShowcaseScreen>)}
        </ShowcaseTrack>
      </ShowcaseBand>
      <PortraitMotion ref={portraitMotionRef}>
        <PortraitEntrance data-portrait-entrance>
          <PortraitReveal name={profileData?.name || portfolioData.profile.name} />
        </PortraitEntrance>
      </PortraitMotion>
    </HeroSection>
  );
}
