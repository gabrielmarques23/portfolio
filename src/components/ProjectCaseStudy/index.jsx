import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ProjectInformation } from "../ProjectDetails";
import { CardArt } from "../ProjectCard/style";
import { AutoStoreJourney } from "./AutoStoreJourney";
import { CaseSection, CaseHeader, CaseInformation, Journey, VisualStage, Scene, Steps, Step, Capture, CaseFooter, CaseCloseButton } from "./style";

function ChapterCapture({ chapter, mark, decorative = false }) {
  return (
    <Capture $variant={chapter.layout}>
      {chapter.art ? <CardArt className="concept-art" $variant={chapter.art}
        role={decorative ? undefined : "img"} aria-label={decorative ? undefined : chapter.detail}>
        <span aria-hidden="true">{mark}</span>
      </CardArt> : <img className="capture-overview" src={chapter.image.src} alt={decorative ? "" : chapter.image.alt}
        width={chapter.image.width} height={chapter.image.height} loading="lazy" decoding="async" />}
      {chapter.closeup && <img className="capture-closeup" src={chapter.closeup.src}
        alt={decorative ? "" : chapter.closeup.alt} width={chapter.closeup.width} height={chapter.closeup.height}
        loading="lazy" decoding="async" />}
    </Capture>
  );
}

export function ProjectCaseStudy({ project, open = false, onClose, onCloseComplete }) {
  const { caseStudy } = project;
  const { chapters } = caseStudy;
  const headingId = `${caseStudy.id}-heading`;
  const informationId = `${caseStudy.id}-information`;
  const informationHeadingId = `${informationId}-heading`;
  const footerLink = project.links?.find((link) => /^https?:\/\//.test(link.href));
  const sectionRef = useRef(null);
  const interruptedMotion = useRef(null);
  const [rendered, setRendered] = useState(open);

  useEffect(() => {
    if (open) setRendered(true);
  }, [open]);

  useLayoutEffect(() => {
    if (!rendered) return;
    const section = sectionRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation;
    let cancelled = false;
    const from = interruptedMotion.current || {
      opacity: open ? "0" : "1", transform: open ? "translateY(-18px)" : "none",
    };
    interruptedMotion.current = null;
    if (!reducedMotion.matches) {
      section.style.opacity = from.opacity;
      section.style.transform = from.transform;
    }
    const frame = requestAnimationFrame(() => {
      if (open) {
        section.focus({ preventScroll: true });
        section.scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "start" });
        if (!reducedMotion.matches) {
          animation = section.animate([
            from,
            { opacity: 1, transform: "none" },
          ], { duration: 440, easing: "cubic-bezier(.22, 1, .36, 1)" });
        }
      } else {
        const finishClose = () => {
          if (cancelled) return;
          setRendered(false);
          onCloseComplete?.(caseStudy.id);
        };
        if (reducedMotion.matches) finishClose();
        else {
          animation = section.animate([
            from,
            { opacity: 0, transform: "translateY(-6px)" },
          ], { duration: 180, easing: "cubic-bezier(.4, 0, 1, 1)" });
          animation.finished.then(finishClose).catch(() => {});
        }
      }
      section.style.removeProperty("opacity");
      section.style.removeProperty("transform");
    });
    const finishMotion = () => { if (reducedMotion.matches) animation?.finish(); };
    reducedMotion.addEventListener("change", finishMotion);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      if (animation?.playState === "running" || section.style.opacity) {
        const current = getComputedStyle(section);
        interruptedMotion.current = { opacity: current.opacity, transform: current.transform };
      }
      animation?.cancel();
      section.style.removeProperty("opacity");
      section.style.removeProperty("transform");
      reducedMotion.removeEventListener("change", finishMotion);
    };
  }, [open, rendered, onCloseComplete, caseStudy.id]);

  useEffect(() => {
    if (!rendered || project.id === "autostore") return;
    const section = sectionRef.current;
    const media = window.matchMedia("(min-width: 1001px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)");
    const steps = [...section.querySelectorAll("[data-case-step]")];
    const scenes = [...section.querySelectorAll("[data-case-scene]")];
    const focusIndex = chapters.findIndex((chapter) => chapter.layout === "focus");
    let frame = 0;
    let active = -1;

    const paint = () => {
      frame = 0;
      const midpoint = window.innerHeight * .5;
      const bounds = steps.map((step) => step.getBoundingClientRect());
      let next = 0;
      bounds.forEach((bound, index) => { if (bound.top <= midpoint) next = index; });
      if (active !== next) {
        scenes.forEach((scene, index) => { scene.dataset.active = String(index === next); });
        steps.forEach((step, index) => { step.dataset.active = String(index === next); });
        active = next;
      }
      const focusBounds = bounds[focusIndex];
      const progress = focusBounds ? Math.max(0, Math.min(1, (midpoint - focusBounds.top) / Math.max(1, focusBounds.height * .65))) : 1;
      section.style.setProperty("--focus-progress", progress);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      delete section.dataset.motion;
      section.style.removeProperty("--focus-progress");
      active = -1;
    };
    const configure = () => {
      stop();
      if (!media.matches || chapters.length === 0) return;
      section.dataset.motion = "true";
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      paint();
    };
    configure();
    media.addEventListener("change", configure);
    return () => { stop(); media.removeEventListener("change", configure); };
  }, [rendered, chapters, project.id]);

  return (
    <CaseSection ref={sectionRef} id={caseStudy.id} hidden={!rendered}
      aria-hidden={!open} inert={open ? undefined : ""} tabIndex={-1}
      aria-labelledby={headingId} onKeyDown={(event) => {
        if (event.key === "Escape") { event.preventDefault(); onClose?.(project); }
      }}>
      <CaseHeader>
        <div>
          <span className="case-label">{caseStudy.label}</span>
          <h2 id={headingId}>{caseStudy.title}{caseStudy.accentTitle && <><br /><em>{caseStudy.accentTitle}</em></>}</h2>
          <p>{caseStudy.description}</p>
        </div>
        {caseStudy.logo && <img src={caseStudy.logo.src} alt={caseStudy.logo.alt} width={caseStudy.logo.width} height={caseStudy.logo.height} loading="lazy" />}
      </CaseHeader>

      {project && <CaseInformation id={informationId} aria-labelledby={informationHeadingId}
        onKeyDown={(event) => {
          if (event.key === "Escape") { event.preventDefault(); onClose?.(project); }
        }}>
        <div className="information-heading">
          <h3 id={informationHeadingId}>Por dentro do projeto</h3>
          <button type="button" onClick={() => onClose?.(project)}>Fechar estudo de caso ↑</button>
        </div>
        <ProjectInformation project={project} />
      </CaseInformation>}

      {project.id === "autostore" ? <AutoStoreJourney chapters={chapters} title={project.title} /> : <Journey>
        <VisualStage aria-hidden="true">
          <div className="visual-caption"><span>{project.title}</span><span>Capturas do projeto</span></div>
          <div className="visual-window">
            {chapters.map((chapter, index) => <Scene key={chapter.id} data-case-scene data-active={index === 0}>
              <ChapterCapture chapter={chapter} mark={project.title.slice(0, 1)} decorative />
              <span className="scene-label">{chapter.detail}</span>
            </Scene>)}
          </div>
          <p className="visual-note">Interface apresentada em imagens estáticas.</p>
        </VisualStage>
        <Steps>
          {chapters.map((chapter) => <Step key={chapter.id} data-case-step $peak={chapter.emphasis}>
            <div className="step-copy">
              <span className="step-label">{chapter.label}</span>
              <h3>{chapter.title}</h3>
              <p>{chapter.description}</p>
            </div>
            <figure className="step-capture">
              <ChapterCapture chapter={chapter} mark={project.title.slice(0, 1)} />
              <figcaption>{chapter.detail}. Captura do projeto.</figcaption>
            </figure>
          </Step>)}
        </Steps>
      </Journey>}

      <CaseFooter>
        <div><h3>{caseStudy.footer?.title}</h3><p>{project.technologies?.join(", ")}.</p></div>
        <div className="footer-actions">
        {footerLink && <a href={footerLink.href} target="_blank" rel="noopener noreferrer">{caseStudy.footer?.linkLabel || footerLink.label} ↗<span className="sr-only"> (abre em nova aba)</span></a>}
        <CaseCloseButton type="button" onClick={() => onClose?.(project)}>Fechar detalhes ↑</CaseCloseButton>
        </div>
      </CaseFooter>
    </CaseSection>
  );
}
