import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { PageContainer, MainContent, CenterStage, HeroEnvironment, HeaderLayer, HeaderSpace, AboutSection, AboutPanel, AboutContent, AboutCopy, ContactSection, ContactContent, Footer, FooterContent } from "./style";
import { CanvasFrame } from "../../components/CanvasFrame";
import { Dock } from "../../components/Dock";
import { TopBar } from "../../components/TopBar";
import { Hero } from "../../components/Hero";
import { ProjectsSection } from "../../components/ProjectsSection";
import { ProjectCaseStudy } from "../../components/ProjectCaseStudy";
import { MetricsCard } from "../../components/MetricsCard";
import { Technologies } from "../../components/Technologies";
import { portfolioData } from "../../data/portfolio";
import fotoPerfil from "../../../imagens/fotoPerfil.jpg";

const caseProjects = portfolioData.projects.filter((project) => project.caseStudy);

function caseIdFromHash() {
  let target;
  try { target = decodeURIComponent(window.location.hash.slice(1)); }
  catch { return null; }
  return caseProjects.find((project) => project.caseStudy.id === target)?.caseStudy.id || null;
}

export function Details() {
  const pageRef = useRef(null);
  const headerRef = useRef(null);
  const aboutRef = useRef(null);
  const caseStudyTriggerRef = useRef(new Map());
  const technologiesTriggerRef = useRef(null);
  const [technologiesOpen, setTechnologiesOpen] = useState(false);
  const [animateTechnologies, setAnimateTechnologies] = useState(false);
  const closeTechnologies = () => {
    setTechnologiesOpen(false);
    technologiesTriggerRef.current?.focus();
  };
  const focusReturnCaseId = useRef(null);
  const [openCaseId, setOpenCaseId] = useState(caseIdFromHash);
  const [selectedProjectId, setSelectedProjectId] = useState(() => caseProjects.find((project) => project.caseStudy.id === caseIdFromHash())?.id || portfolioData.projects[0]?.id);
  const selectedProjectIdRef = useRef(selectedProjectId);
  const pendingTriggerFocus = useRef(null);
  const changeCaseStudy = useCallback((project) => {
    focusReturnCaseId.current = null;
    setOpenCaseId(project?.caseStudy?.id || null);
  }, []);
  const closeCaseStudy = useCallback((project) => {
    focusReturnCaseId.current = project.caseStudy.id;
    setOpenCaseId(null);
  }, []);
  const afterCaseClose = useCallback((caseId) => {
    if (focusReturnCaseId.current !== caseId) return;
    const project = caseProjects.find((item) => item.caseStudy.id === caseId);
    if (project && selectedProjectIdRef.current !== project.id) {
      pendingTriggerFocus.current = caseId;
      setSelectedProjectId(project.id);
    } else caseStudyTriggerRef.current.get(caseId)?.focus();
    focusReturnCaseId.current = null;
  }, []);

  useLayoutEffect(() => {
    selectedProjectIdRef.current = selectedProjectId;
    if (!pendingTriggerFocus.current) return;
    caseStudyTriggerRef.current.get(pendingTriggerFocus.current)?.focus();
    pendingTriggerFocus.current = null;
  }, [selectedProjectId]);

  useEffect(() => {
    // Reopening cancels a pending exit and its requested focus return.
    if (openCaseId) focusReturnCaseId.current = null;
  }, [openCaseId]);

  useEffect(() => {
    const revealCase = () => {
      const caseId = caseIdFromHash();
      if (caseId) {
        setSelectedProjectId(caseProjects.find((project) => project.caseStudy.id === caseId).id);
        setOpenCaseId(caseId);
      }
    };
    window.addEventListener("hashchange", revealCase);
    window.addEventListener("popstate", revealCase);
    return () => {
      window.removeEventListener("hashchange", revealCase);
      window.removeEventListener("popstate", revealCase);
    };
  }, []);

  useLayoutEffect(() => {
    // The header is outside main, but reserves its original space in the hero.
    // Measuring only its height preserves the shared gradient when mobile text wraps.
    const header = headerRef.current;
    const updateHeight = () => {
      pageRef.current.style.setProperty("--topbar-height", `${header.getBoundingClientRect().height}px`);
    };
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    updateHeight();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = aboutRef.current;
    if (!section) return;
    const panel = section.parentElement;
    const sectionBoundary = panel.parentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const items = [
      { element: section.querySelector("[data-about-copy]"), direction: -1 },
      { element: section.querySelector(":scope > aside"), direction: 1 },
    ].filter((item) => item.element).map((item) => ({
      ...item, opacity: item.element.style.opacity, transform: item.element.style.transform,
    }));
    let frame = 0;
    const restore = () => {
      ["--about-scale", "--about-offset", "--about-radius"].forEach((property) => panel.style.removeProperty(property));
      items.forEach((item) => {
        item.element.style.opacity = item.opacity;
        item.element.style.transform = item.transform;
      });
    };
    const paint = () => {
      frame = 0;
      const height = window.innerHeight;
      // The boundary stays in document flow while the entire panel grows over the hero.
      const top = sectionBoundary.getBoundingClientRect().top;
      const raw = Math.max(0, Math.min(1, (height * 1.3 - top) / (height * 1.18)));
      const entry = panel.contains(document.activeElement) ? 1 : raw * raw * (3 - 2 * raw);
      panel.style.setProperty("--about-scale", String(.64 + .36 * entry));
      panel.style.setProperty("--about-offset", `${-height * .3 * (1 - entry)}px`);
      panel.style.setProperty("--about-radius", `${24 * (1 - entry)}px`);
      const positions = items.map((item) => item.element.getBoundingClientRect().top);
      const distance = window.innerWidth <= 900 ? Math.min(16, window.innerWidth * .02) : 48;
      items.forEach((item, index) => {
        const focused = item.element.contains(document.activeElement);
        const progress = focused ? 1 : Math.max(0, Math.min(1,
          (height * .9 - positions[index]) / (height * .25)));
        const eased = progress * progress * (3 - 2 * progress);
        const x = (1 - eased) * distance * item.direction;
        item.element.style.opacity = String(eased);
        item.element.style.transform = x ? `translate3d(${x}px, 0, 0)` : "none";
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const revealFocused = () => {
      cancelAnimationFrame(frame);
      paint();
    };
    const observer = new ResizeObserver(schedule);
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      section.removeEventListener("focusin", revealFocused);
      section.removeEventListener("focusout", schedule);
      restore();
    };
    const preferencesChanged = () => {
      stop();
      if (reducedMotion.matches) return;
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      section.addEventListener("focusin", revealFocused);
      section.addEventListener("focusout", schedule);
      observer.observe(section);
      items.forEach((item) => observer.observe(item.element));
      schedule();
    };
    preferencesChanged();
    reducedMotion.addEventListener("change", preferencesChanged);
    return () => {
      stop();
      reducedMotion.removeEventListener("change", preferencesChanged);
    };
  }, []);

  return (
    <PageContainer ref={pageRef} id="home">
      <a className="skip-link" href={portfolioData.site.skipLink.href}>{portfolioData.site.skipLink.label}</a>
      <Dock items={portfolioData.navigation} />
      <CanvasFrame>
        <HeaderLayer ref={headerRef}><TopBar profile={portfolioData.profile} site={portfolioData.site} /></HeaderLayer>
        <MainContent>
          <HeroEnvironment data-nav-section="home">
            <CenterStage>
              <HeaderSpace aria-hidden="true" />
              <Hero heroData={portfolioData.hero} profileData={portfolioData.profile} />
            </CenterStage>
          </HeroEnvironment>
          <AboutSection id="skills" data-nav-section="skills" aria-labelledby="about-heading">
            <AboutPanel>
            <AboutContent ref={aboutRef}>
              <AboutCopy data-about-copy>
                <small>{portfolioData.about.label}</small>
                <h2 id="about-heading">{portfolioData.about.title}</h2>
                <p>{portfolioData.profile.role}, em {portfolioData.profile.location}.</p>
                <p>{portfolioData.about.description}</p>
                <a href={portfolioData.about.link.href}>{portfolioData.about.link.label} ↓</a>
              </AboutCopy>
              <MetricsCard profile={portfolioData.profile} metrics={portfolioData.metrics} stack={portfolioData.stack} avatarSrc={fotoPerfil}
                technologiesOpen={technologiesOpen} onTechnologiesToggle={(event) => {
                  setAnimateTechnologies(event.detail > 0);
                  setTechnologiesOpen(!technologiesOpen);
                }}
                technologiesTriggerRef={technologiesTriggerRef} />
              <Technologies stack={portfolioData.stack} open={technologiesOpen} animateEntry={animateTechnologies} onClose={closeTechnologies} />
            </AboutContent>
            </AboutPanel>
          </AboutSection>
          <ProjectsSection projects={portfolioData.projects} openCaseId={openCaseId}
            selectedProjectId={selectedProjectId} onProjectSelect={setSelectedProjectId}
            onCaseStudyChange={changeCaseStudy} caseStudyTriggerRef={caseStudyTriggerRef} />
          {caseProjects.map((project) => <ProjectCaseStudy key={project.caseStudy.id} project={project}
            open={openCaseId === project.caseStudy.id} onClose={closeCaseStudy} onCloseComplete={afterCaseClose} />)}
          <ContactSection id="contact" aria-labelledby="contact-heading">
            <ContactContent>
              <small>{portfolioData.contact.label}</small>
              <h2 id="contact-heading">{portfolioData.contact.title}</h2>
              <p>{portfolioData.contact.introduction} {portfolioData.contact.email.split("@")[0]}@<wbr />{portfolioData.contact.email.split("@").slice(1).join("@")} {portfolioData.contact.invitation}</p>
              <a href={`mailto:${portfolioData.contact.email}`}>{portfolioData.contact.actionLabel} ↗</a>
            </ContactContent>
          </ContactSection>
        </MainContent>
        <Footer><FooterContent><span>{portfolioData.profile.name}</span><span>{portfolioData.site.professionalLabel}</span>
          <a href={portfolioData.footer.link.href} target="_blank" rel="noopener noreferrer"
            aria-label={`${portfolioData.footer.link.label} (abre em nova aba)`}>{portfolioData.footer.link.label} ↗</a>
        </FooterContent></Footer>
      </CanvasFrame>
    </PageContainer>
  );
}
