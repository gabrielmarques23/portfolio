import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { ProjectCard } from "../ProjectCard";
import { ProjectDetails } from "../ProjectDetails";
import { Section, SceneLayer, SectionContent, SectionHeading, Summary, ExpandButton, QueueViewport, QueueItem, Controls, ArrowButton, PositionBar } from "./style";

const DESKTOP_CARD_STEP = 270;
const MOBILE_CARD_STEP = 290;

function Chevron({ direction }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d={direction === "previous" ? "m15 4-8 8 8 8" : "m9 4 8 8-8 8"} />
  </svg>;
}

function ProjectPanel({ project, active, openCaseId, onCaseStudyChange, caseStudyTriggerRef }) {
  const [expanded, setExpanded] = useState(false);
  const triggerRef = useRef(null);
  const panelId = useId();
  const hasCase = Boolean(project.caseStudy && onCaseStudyChange);
  const caseId = project.caseStudy?.id;
  const open = hasCase ? openCaseId === caseId : expanded;
  const registerTrigger = useCallback((element) => {
    const previous = triggerRef.current;
    triggerRef.current = element;
    if (!hasCase || !caseStudyTriggerRef) return;
    const triggers = caseStudyTriggerRef.current;
    if (element) triggers.set(caseId, element);
    else if (triggers.get(caseId) === previous) triggers.delete(caseId);
  }, [hasCase, caseId, caseStudyTriggerRef]);
  useEffect(() => { if (!active) setExpanded(false); }, [active]);
  const close = () => { setExpanded(false); triggerRef.current?.focus(); };

  return <Summary hidden={!active} data-project-panel={project.id}>
    <small>{project.category}</small>
    {project.demonstration && <span className="project-kind">Conceito fictício</span>}
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    {project.technologies?.length > 0 && <ul aria-label="Tecnologias do projeto">
      {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
    </ul>}
    <ExpandButton ref={registerTrigger} type="button" aria-expanded={open}
      aria-controls={hasCase ? caseId : panelId}
      onClick={() => hasCase ? onCaseStudyChange(open ? null : project) : setExpanded(!expanded)}>
      <span>{open ? "Fechar detalhes" : project.featured?.actionLabel || (hasCase ? `Explorar ${project.title}` : "Ver estudo de interface")}</span>
      <span aria-hidden="true">{open ? "↑" : "↗"}</span>
    </ExpandButton>
    <span className="scene-note">{project.demonstration ? "Estudo visual fictício." : "Capturas estáticas do projeto."}</span>
    {!hasCase && <ProjectDetails project={project} open={expanded} onClose={close} panelId={panelId} compact />}
  </Summary>;
}

export function ProjectsSection({ projects = [], selectedProjectId, onProjectSelect, openCaseId = null, onCaseStudyChange, caseStudyTriggerRef }) {
  const sectionRef = useRef(null);
  const cardNodes = useRef(new Map());
  const animations = useRef([]);
  const transitionVersion = useRef(0);
  const previousIndex = useRef(null);
  const motionRequest = useRef(null);
  const focusSelection = useRef(false);
  const [compactLayout, setCompactLayout] = useState(() => window.matchMedia("(max-width: 900px)").matches);
  const activeIndex = Math.max(0, projects.findIndex((project) => project.id === selectedProjectId));
  const project = projects[activeIndex];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !projects.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 901px)");
    const cardStep = compactLayout ? MOBILE_CARD_STEP : DESKTOP_CARD_STEP;
    const request = motionRequest.current;
    const version = ++transitionVersion.current;
    motionRequest.current = null;
    const shouldAnimate = Boolean(request?.animate && previousIndex.current !== null && desktop.matches && !reduce.matches);
    section.dataset.instant = String(!request?.animate || reduce.matches);
    // Snapshot before cancellation so a new selection starts at the displayed frame.
    const snapshots = new Map([...cardNodes.current].map(([id, node]) => {
      const matrix = new DOMMatrixReadOnly(getComputedStyle(node).transform);
      return [id, matrix.m41];
    }));
    animations.current.forEach((animation) => animation.cancel());
    animations.current = [];
    for (let index = 0; index < projects.length; index += 1) {
      const node = cardNodes.current.get(projects[index].id);
      if (!node) continue;
      const offset = (index - activeIndex + projects.length) % projects.length;
      const target = offset === 0 ? -cardStep : (offset - 1) * cardStep;
      node.style.transform = `translate3d(${target}px, 0, 0)`;
      delete node.dataset.moving;
      if (!shouldAnimate) continue;
      let from = snapshots.get(projects[index].id) ?? target;
      if (offset > 0 && from <= -230) from = request.direction > 0 ? (projects.length - 1) * cardStep : -cardStep;
      const to = offset === 0 && request.direction < 0 ? (projects.length - 1) * cardStep : target;
      node.dataset.moving = "true";
      const animation = node.animate([
        { transform: `translate3d(${from}px, 0, 0)` },
        { transform: `translate3d(${to}px, 0, 0)` },
      ], { duration: 300, delay: 10, easing: "ease", fill: "backwards" });
      animation.finished.then(() => {
        if (transitionVersion.current === version) delete node.dataset.moving;
      }).catch(() => {});
      animations.current.push(animation);
    }
    previousIndex.current = activeIndex;
    if (focusSelection.current) {
      const selected = projects[activeIndex];
      [...section.querySelectorAll("[data-project-panel]")]
        .find((panel) => panel.dataset.projectPanel === selected.id)?.querySelector("button")?.focus({ preventScroll: true });
      focusSelection.current = false;
    }
  }, [activeIndex, compactLayout, projects]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 900px)");
    const stopMotion = () => {
      if (!media.matches) return;
      sectionRef.current.dataset.instant = "true";
      animations.current.forEach((animation) => animation.finish());
    };
    media.addEventListener("change", stopMotion);
    const syncLayout = () => setCompactLayout(compact.matches);
    compact.addEventListener("change", syncLayout);
    return () => {
      media.removeEventListener("change", stopMotion);
      compact.removeEventListener("change", syncLayout);
      animations.current.forEach((animation) => animation.cancel());
    };
  }, []);

  if (!project) return null;
  const select = (index, event, direction) => {
    if (index === activeIndex) return;
    const pointer = event?.detail > 0;
    motionRequest.current = { animate: pointer, direction };
    sectionRef.current.dataset.instant = String(!pointer || window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const cardTrigger = event?.target?.closest("[data-queue-item] button");
    focusSelection.current = Boolean(cardTrigger && cardTrigger === document.activeElement);
    onCaseStudyChange?.(null);
    onProjectSelect?.(projects[index].id);
  };
  const step = (direction, event) => select((activeIndex + direction + projects.length) % projects.length, event, direction);
  const onKeyDown = (event) => {
    if (!event.target.closest("[data-project-selection]")) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1, event);
    }
  };

  return <Section ref={sectionRef} id="projects" aria-labelledby="projects-heading" data-instant="true" onKeyDown={onKeyDown}>
    <div className="scene-backgrounds" aria-hidden="true">
      {projects.map((item, index) => <SceneLayer key={item.id} $variant={item.art} $sceneImage={item.sceneImage} data-active={index === activeIndex}>
        {(item.sceneImage?.src || item.image) && <img src={item.sceneImage?.src || item.image} alt="" loading="lazy" decoding="async" />}
      </SceneLayer>)}
    </div>
    <SectionContent>
      <SectionHeading>
        <h2 id="projects-heading">Projetos em destaque</h2>
        {projects.length > 1 && <div className="project-picker" role="group" aria-label="Selecionar projeto">
          {projects.map((item, index) => <button key={item.id} type="button"
            aria-pressed={index === activeIndex}
            onClick={(event) => select(index, event, index > activeIndex ? 1 : -1)}>
            {item.title}
          </button>)}
        </div>}
      </SectionHeading>
      {projects.map((item, index) => <ProjectPanel key={item.id} project={item} active={index === activeIndex}
        openCaseId={openCaseId} onCaseStudyChange={onCaseStudyChange} caseStudyTriggerRef={caseStudyTriggerRef} />)}
      <QueueViewport aria-label="Selecionar outro projeto" data-project-selection>
        {projects.map((item, index) => <QueueItem key={item.id} data-queue-item data-active={index === activeIndex}
          aria-hidden={index === activeIndex} inert={index === activeIndex ? "" : undefined}
          ref={(element) => { if (element) cardNodes.current.set(item.id, element); else cardNodes.current.delete(item.id); }}>
          <ProjectCard project={item} onSelect={(event) => {
            const distance = (index - activeIndex + projects.length) % projects.length;
            select(index, event, distance <= projects.length / 2 ? 1 : -1);
          }} />
        </QueueItem>)}
      </QueueViewport>
      <Controls data-project-selection>
        <div className="arrows">
          <ArrowButton type="button" aria-label="Projeto anterior" onClick={(event) => step(-1, event)} disabled={projects.length < 2}><Chevron direction="previous" /></ArrowButton>
          <ArrowButton type="button" aria-label="Próximo projeto" onClick={(event) => step(1, event)} disabled={projects.length < 2}><Chevron direction="next" /></ArrowButton>
        </div>
        <PositionBar aria-hidden="true"><span style={{ transform: `scaleX(${(activeIndex + 1) / projects.length})` }} /></PositionBar>
        <span className="position" aria-hidden="true">{String(activeIndex + 1).padStart(2, "0")}</span>
        <span className="sr-only" aria-live="polite" aria-atomic="true">Projeto {activeIndex + 1} de {projects.length}: {project.title}.</span>
      </Controls>
    </SectionContent>
  </Section>;
}
