import { useEffect, useRef } from "react";
import {
  EditorialJourney, EditorialStage, EditorialBackdrop, EditorialWindow,
  EditorialScene, EditorialCaption, EditorialProgress, EditorialSteps,
  EditorialStep, EditorialFigure,
} from "./autoStoreJourneyStyle";

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const smooth = (value) => value * value * (3 - 2 * value);

function CaptureFigure({ chapter }) {
  return (
    <EditorialFigure>
      <img src={chapter.image.src} alt={chapter.image.alt} width={chapter.image.width}
        height={chapter.image.height} loading="lazy" decoding="async" />
      {chapter.closeup && <img className="figure-detail" src={chapter.closeup.src}
        alt={chapter.closeup.alt} width={chapter.closeup.width} height={chapter.closeup.height}
        loading="lazy" decoding="async" />}
      <figcaption>{chapter.detail}</figcaption>
    </EditorialFigure>
  );
}

export function AutoStoreJourney({ chapters, title }) {
  const journeyRef = useRef(null);
  const stageRef = useRef(null);
  const backdropRef = useRef(null);
  const progressRef = useRef(null);
  const captionRef = useRef(null);

  useEffect(() => {
    const journey = journeyRef.current;
    const media = window.matchMedia("(min-width: 1001px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)");
    const steps = [...journey.querySelectorAll("[data-editorial-step]")];
    const scenes = [...stageRef.current.querySelectorAll("[data-editorial-scene]")];
    const backdrop = backdropRef.current;
    const progress = progressRef.current;
    let frame = 0;
    let active = -1;

    const paint = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      const bounds = steps.map((step) => step.getBoundingClientRect());
      if (!bounds.length) return;
      const center = viewportHeight * .5;
      let position = 0;
      for (let index = 1; index < bounds.length; index += 1) {
        // Start changing pages only as the next chapter approaches the reading area.
        const transition = clamp((viewportHeight * .5 - bounds[index].top) / (viewportHeight * .34), 0, 1);
        if (transition > 0) position = index - 1 + smooth(transition);
      }
      position = clamp(position, 0, scenes.length - 1);
      const visualPosition = position;

      scenes.forEach((scene, sceneIndex) => {
        // Each opaque page travels across the clipped window without blending text.
        const distance = sceneIndex - visualPosition;
        scene.style.transform = `translate3d(${distance * 100}%, 0, 0)`;
      });
      // The background moves independently of the original-size captures.
      const travel = clamp((center - bounds[0].top) /
        Math.max(1, bounds[bounds.length - 1].bottom - bounds[0].top), 0, 1);
      backdrop.style.transform = `translate3d(0, ${(travel - .5) * 24}px, 0)`;
      progress.style.transform = `scaleX(${scenes.length > 1 ? visualPosition / (scenes.length - 1) : 1})`;

      const next = Math.round(visualPosition);
      if (next !== active) {
        steps.forEach((step, stepIndex) => { step.dataset.active = String(stepIndex === next); });
        captionRef.current.textContent = chapters[next].detail;
        active = next;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      delete journey.dataset.editorialMotion;
      scenes.forEach((scene) => {
        scene.style.removeProperty("transform");
      });
      steps.forEach((step) => { delete step.dataset.active; });
      backdrop.style.removeProperty("transform");
      progress.style.removeProperty("transform");
      captionRef.current.textContent = chapters[0]?.detail || "";
      active = -1;
    };
    const configure = () => {
      stop();
      if (!media.matches || !steps.length) return;
      journey.dataset.editorialMotion = "true";
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      paint();
    };
    configure();
    media.addEventListener("change", configure);
    return () => {
      stop();
      media.removeEventListener("change", configure);
    };
  }, [chapters]);

  return (
    <EditorialJourney ref={journeyRef}>
      <EditorialStage ref={stageRef} aria-hidden="true">
        <EditorialBackdrop ref={backdropRef} />
        <div className="editorial-stage-heading"><span>{title}</span><span>Capturas do projeto</span></div>
        <EditorialWindow>
          {chapters.map((chapter) => (
            <EditorialScene key={chapter.id} data-editorial-scene data-layout={chapter.layout}>
              <img className="editorial-overview" src={chapter.image.src} alt=""
                width={chapter.image.width} height={chapter.image.height} loading="lazy" decoding="async" />
              {chapter.closeup && <img className="editorial-detail" src={chapter.closeup.src} alt=""
                width={chapter.closeup.width} height={chapter.closeup.height} loading="lazy" decoding="async" />}
            </EditorialScene>
          ))}
        </EditorialWindow>
        <EditorialCaption>
          <span ref={captionRef}>{chapters[0]?.detail}</span>
          <EditorialProgress><span ref={progressRef} /></EditorialProgress>
        </EditorialCaption>
      </EditorialStage>
      <EditorialSteps>
        {chapters.map((chapter, index) => (
          <EditorialStep key={chapter.id} data-editorial-step $emphasis={chapter.emphasis}>
            <div className="editorial-copy">
              <span className="editorial-label"><span aria-hidden="true">{String(index + 1).padStart(2, "0")} / </span>{chapter.label}</span>
              <h3>{chapter.title}</h3>
              <p>{chapter.description}</p>
            </div>
            <CaptureFigure chapter={chapter} />
          </EditorialStep>
        ))}
      </EditorialSteps>
    </EditorialJourney>
  );
}
