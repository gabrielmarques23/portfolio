import styled from "styled-components";
import { primaryAction } from "../../styles/actions";
import { sectionGutter } from "../../styles/layout";

export const PageContainer = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  background: ${({ theme }) => theme.COLORS.BACKGROUND_900};
  .skip-link { position: fixed; top: 1rem; left: 1rem; z-index: 100; padding: 1rem; border-radius: 12px; background: #18181c; transform: translateY(-200%); }
  .skip-link:focus { transform: translateY(0); }
`;
export const MainContent = styled.main`
  position: relative;
  width: 100%;
  min-width: 0;
`;
export const HeaderLayer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 5;
  width: 100%;
`;
export const HeaderSpace = styled.div`
  height: var(--topbar-height, 100px);
  @media (max-width: 900px) { height: var(--topbar-height, 90px); }
`;
export const HeroEnvironment = styled.div`
  position: relative;
  isolation: isolate;
  min-height: 200svh;
  background:
    radial-gradient(ellipse at 50% 55%, rgba(59, 158, 255, .18), transparent 58%),
    linear-gradient(145deg, #142334, #0a1420 60%, #101e2c);
  @media (max-width: 900px) { min-height: 160svh; }
  @media (max-height: 600px), (prefers-reduced-motion: reduce) { min-height: 0; }
`;
export const CenterStage = styled.div`
  position: sticky;
  top: 0;
  width: 100%;
  height: 100svh;
  overflow: clip;
  @media (max-height: 600px), (prefers-reduced-motion: reduce) {
    position: relative;
    height: auto;
    min-height: 100svh;
  }
`;
export const AboutSection = styled.section.attrs({ "data-dock-tone": "light" })`
  position: relative;
  z-index: 1;
  background: linear-gradient(110deg, #0d1926, #101e2c);
  color: #142334;
`;
export const AboutPanel = styled.div`
  background: #FBFCF6;
  transform-origin: top center;
  transform: translate3d(0, var(--about-offset, 0px), 0) scale(var(--about-scale, 1));
  border-radius: var(--about-radius, 0px);
  @media (prefers-reduced-motion: reduce) { transform: none; border-radius: 0; }
`;
export const AboutContent = styled.div`
  width: 100%;
  min-width: 0;
  padding-block: 3rem;
  ${sectionGutter}
  min-height: min(900px, 100svh);
  display: grid;
  align-content: center;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);
  > aside { --action-surface: transparent; --action-ink: #334155; --action-border: rgb(20 35 52 / 18%); --action-hover: rgb(20 35 52 / 6%); --action-hover-border: rgb(20 35 52 / 40%); --metrics-muted: #475569; --metrics-divider: rgb(20 35 52 / 12%); width: 100%; max-width: 560px; justify-self: end; color: #142334; background: rgb(20 35 52 / 7%); box-shadow: 0 12px 32px -12px rgb(20 35 52 / 18%); }
  > aside::after { border-color: rgb(20 35 52 / 18%); }
  @media (max-width: 750px) { min-height: 0; grid-template-columns: minmax(0, 1fr); > aside { justify-self: center; } }
`;
export const AboutCopy = styled.div`
  small { display: inline-block; color: #075985; font-size: .875rem; }
  h2 { font-size: clamp(1.9rem, 3.4vw, 3.2rem); line-height: 1.2; font-weight: 500; letter-spacing: -.03em; margin: 1rem 0; }
  p { color: #475569; font-size: 1.125rem; }
  @media (max-width: 600px) { p { font-size: 1.0625rem; } }
  a { display: inline-block; margin-top: .5rem; padding-block: .6rem; color: #075985; }
  a:focus-visible { outline-color: #075985; }
`;
export const ContactSection = styled.section.attrs({ "data-dock-tone": "light" })`
  background: #FBFCF6;
  color: #142334;
  border-top: 1px solid rgb(20 35 52 / 12%);
`;
export const ContactContent = styled.div`
  width: 100%;
  min-width: 0;
  padding-block: 4rem;
  ${sectionGutter}
  text-align: center;
  small { color: #075985; }
  h2 { font-size: clamp(1.9rem, 3.4vw, 3.2rem); font-weight: 500; line-height: 1.25; }
  p { color: #475569; font-size: 1.125rem; }
  @media (max-width: 600px) { p { font-size: 1.0625rem; } }
  > a { ${primaryAction} }
  > a:focus-visible { outline-color: #075985; }
`;
export const Footer = styled.footer.attrs({ "data-dock-tone": "light" })`
  background: #FBFCF6;
  color: #142334;
  border-top: 1px solid rgb(20 35 52 / 12%);
`;
export const FooterContent = styled.div`
  width: 100%;
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  justify-content: space-evenly;
  align-items: center;
  padding: 1.5rem clamp(1rem, 3vw, 3rem);
  text-align: center;
  color: #475569;
  font-size: .875rem;
  a { padding-block: .65rem; color: #075985; }
  a:focus-visible { outline-color: #075985; }
  @media (max-width: 900px) {
    padding-bottom: calc(7rem + env(safe-area-inset-bottom));
  }
  @media (max-width: 600px) {
    flex-direction: column;
    justify-content: center;
    gap: .75rem;
  }
`;
