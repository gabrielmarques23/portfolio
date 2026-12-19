import styled from "styled-components";
import { ActionButton, actionSizing } from "../../styles/actions";
import { projectArtSurface } from "../ProjectCard/style";
import { contentFrame, contentMaxWidth } from "../../styles/layout";

export const Section = styled.section`
  --scene-left: max(104px, calc(min(100vw, ${contentMaxWidth}) * .05078125));
  --queue-left: calc(min(100vw, ${contentMaxWidth}) * .44140625);
  position: relative;
  isolation: isolate;
  min-width: 0;
  overflow: clip;
  background: ${({ theme }) => theme.COLORS.BACKGROUND_900};
  color: ${({ theme }) => theme.COLORS.TEXT_COLOR_01};
  border-top: 1px solid ${({ theme }) => theme.COLORS.BORDER_LIGHT};
  .scene-backgrounds { position: absolute; inset: 0; z-index: -1; pointer-events: none; }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  @media (max-width: 900px) { --scene-left: clamp(1.25rem, 6vw, 3rem); }
`;
export const SceneLayer = styled.div`
  ${projectArtSurface}
  ${({ $sceneImage }) => $sceneImage ? `background: ${$sceneImage.background || "#000000"};` : ""}
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 400ms ease 100ms;
  &[data-active="true"] { opacity: 1; }
  img { position: absolute; inset: 0; opacity: ${({ $sceneImage }) => $sceneImage?.opacity ?? 1}; width: 100%; height: 100%; object-fit: ${({ $sceneImage }) => $sceneImage?.fit || "cover"}; object-position: ${({ $sceneImage }) => $sceneImage?.position || "center"}; }
  &::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgb(8 15 24 / 98%) 0%, rgb(8 15 24 / 93%) 25%, rgb(8 15 24 / 73%) 40%, transparent 70%), linear-gradient(0deg, rgb(8 15 24 / 96%) 0%, transparent 38%); }
  [data-instant="true"] & { transition: none; }
  @media (prefers-reduced-motion: reduce) { transition: none; }
  @media (max-width: 900px) { &::after { background: linear-gradient(90deg, rgb(8 15 24 / 92%), rgb(8 15 24 / 84%)), linear-gradient(0deg, rgb(8 15 24 / 95%), transparent 65%); } }
  ${({ $sceneImage }) => $sceneImage ? `@media (max-width: 900px) { &::after { background: linear-gradient(0deg, rgb(0 0 0 / 82%), rgb(0 0 0 / 74%) 45%); } }` : ""}
`;
export const SectionContent = styled.div`
  position: relative;
  ${contentFrame}
  display: grid;
  grid-template-columns: minmax(0, calc(var(--queue-left) - var(--scene-left) - 40px)) minmax(0, 1fr);
  grid-template-rows: auto 350px minmax(66px, auto);
  align-content: start;
  column-gap: 40px;
  row-gap: 0;
  min-height: max(645px, 100svh);
  padding: 40px 0 40px var(--scene-left);
  @media (max-width: 900px) { display: flex; flex-direction: column; align-items: center; gap: 2rem; min-height: 100svh; padding: 2.5rem var(--scene-left) calc(96px + env(safe-area-inset-bottom)); }
`;
export const SectionHeading = styled.header`
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: .75rem 2rem;
  padding: 0 var(--scene-left) 2rem 0;
  .project-picker { display: flex; flex-wrap: wrap; gap: .4rem; }
  button { ${actionSizing} padding: .5rem .9rem; border: 1px solid rgb(255 255 255 / 36%); background: #111b26; color: inherit; }
  button[aria-pressed="true"] { background: #badfff; border-color: #badfff; color: #102031; }
  button:focus-visible { outline: 2px solid white; outline-offset: 2px; }
  h2 { margin: 0; font-size: 1.125rem; font-weight: 500; line-height: 1.5; }
  @media (max-width: 900px) { width: 100%; padding: 0; flex-direction: column; text-align: center; .project-picker { justify-content: center; } }
`;
export const Summary = styled.div`
  &[hidden] { display: none; }
  grid-column: 1;
  grid-row: 2 / 4;
  align-self: start;
  min-width: 0;
  small { display: block; font-size: .875rem; color: ${({ theme }) => theme.COLORS.ACCENT_HOVER}; }
  .project-kind { display: block; margin-top: .5rem; color: ${({ theme }) => theme.COLORS.TEXT_COLOR_02}; font-size: .875rem; }
  h3 { margin: 1rem 0 1.25rem; font-size: clamp(3rem, 5vw, 4rem); font-weight: 700; line-height: 1.05; letter-spacing: -.035em; text-transform: uppercase; overflow-wrap: anywhere; }
  p { margin: 0; color: ${({ theme }) => theme.COLORS.TEXT_COLOR_01}; font-size: 1rem; line-height: 1.6; }
  ul { display: flex; flex-wrap: wrap; gap: .35rem .85rem; padding: 0; margin: 1.25rem 0 0; list-style: none; color: ${({ theme }) => theme.COLORS.TEXT_COLOR_02}; font-size: .875rem; line-height: 1.6; }
  .scene-note { display: block; margin-top: 1rem; font-size: .75rem; line-height: 1.5; color: ${({ theme }) => theme.COLORS.TEXT_COLOR_02}; }
  @media (max-width: 900px) { width: 100%; max-width: 660px; text-align: center; h3 { font-size: clamp(2.4rem, 7vw, 4rem); } p { font-size: 1.0625rem; } ul { justify-content: center; } }
`;
export const ExpandButton = styled(ActionButton)`margin-top: 1.5rem;`;

export const QueueViewport = styled.div`
  position: relative;
  grid-column: 2;
  grid-row: 2;
  min-width: 0;
  height: 350px;
  /* Keep the carousel window horizontal while allowing the shadow to dissipate.
     The 24px left allowance stays inside the existing 40px text/card gutter. */
  overflow: visible;
  clip-path: inset(-32px 0 -64px -24px);
  @media (max-width: 900px) {
    display: block;
    align-self: stretch;
    width: 100%;
    height: 380px;
    overflow: visible;
    clip-path: inset(-32px 0 -64px 0);
  }
`;
export const QueueItem = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 230px;
  height: 350px;
  &[data-active="true"] { visibility: hidden; pointer-events: none; }
  &[data-moving="true"] { visibility: visible; }
  @media (max-width: 900px) {
    width: 250px;
    height: 380px;
    visibility: visible;
    pointer-events: auto;
  }
`;
export const Controls = styled.div`
  grid-column: 2;
  grid-row: 3;
  margin-top: 64px;
  align-self: start;
  display: flex;
  align-items: center;
  gap: 24px;
  min-width: 0;
  padding-right: calc(min(100vw, ${contentMaxWidth}) * .05078125);
  .arrows { display: flex; gap: 24px; }
  .position { font-size: 3rem; font-weight: 400; line-height: 1; font-variant-numeric: tabular-nums; }
  @media (max-width: 900px) {
    display: grid;
    align-self: center;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: auto auto;
    align-items: center;
    row-gap: 1.5rem;
    margin-top: 0;
    width: min(100%, 500px);
    padding-right: 0;
    .arrows { grid-column: 1 / -1; justify-self: center; gap: 1rem; }
    .position { font-size: 2.5rem; }
  }
`;
export const ArrowButton = styled.button`
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  width: 66px;
  height: 66px;
  padding: 0;
  border: 1px solid rgb(244 244 246 / 70%);
  border-radius: 50%;
  color: ${({ theme }) => theme.COLORS.WHITE};
  background: transparent;
  cursor: pointer;
  &:disabled { opacity: .4; cursor: default; }
  @media (hover: hover) and (pointer: fine) { &:not(:disabled):hover { border-color: ${({ theme }) => theme.COLORS.ACCENT_HOVER}; background: rgb(59 158 255 / 12%); } }
  @media (max-width: 900px) { width: 48px; height: 48px; }
`;
export const PositionBar = styled.span`
  position: relative;
  flex: 1;
  min-width: 24px;
  height: 3px;
  background: rgb(244 244 246 / 35%);
  > span { position: absolute; inset: 0; background: ${({ theme }) => theme.COLORS.ACCENT_HOVER}; transform-origin: left; }
`;
