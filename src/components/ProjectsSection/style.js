import styled from "styled-components";
import { projectArtSurface } from "../ProjectCard/style";

export const Section = styled.section`
  --scene-left: max(104px, 5.078125vw);
  --queue-left: 44.140625vw;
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
  img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: ${({ $sceneImage }) => $sceneImage?.fit || "cover"}; object-position: ${({ $sceneImage }) => $sceneImage?.position || "center"}; }
  &::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgb(8 15 24 / 98%) 0%, rgb(8 15 24 / 93%) 25%, rgb(8 15 24 / 73%) 40%, transparent 70%), linear-gradient(0deg, rgb(8 15 24 / 96%) 0%, transparent 38%); }
  [data-instant="true"] & { transition: none; }
  @media (prefers-reduced-motion: reduce) { transition: none; }
  @media (max-width: 900px) { &::after { background: linear-gradient(90deg, rgb(8 15 24 / 92%), rgb(8 15 24 / 84%)), linear-gradient(0deg, rgb(8 15 24 / 95%), transparent 65%); } }
  ${({ $sceneImage }) => $sceneImage ? `@media (max-width: 900px) { &::after { background: linear-gradient(0deg, rgb(0 0 0 / 82%), rgb(0 0 0 / 74%) 45%); } }` : ""}
`;
export const SectionContent = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, calc(var(--queue-left) - var(--scene-left) - 40px)) minmax(0, 1fr);
  grid-template-rows: 350px minmax(66px, auto);
  column-gap: 40px;
  row-gap: 64px;
  min-height: max(645px, 100svh);
  padding: 125px 0 40px var(--scene-left);
  @media (max-width: 900px) { display: flex; flex-direction: column; align-items: center; gap: 2rem; min-height: 100svh; padding: 6.5rem var(--scene-left) calc(96px + env(safe-area-inset-bottom)); }
`;
export const SectionHeading = styled.header`
  position: absolute;
  top: 60px;
  left: var(--scene-left);
  h2 { margin: 0; font-size: 1.125rem; font-weight: 500; line-height: 1.5; }
  @media (max-width: 900px) { top: 2.5rem; left: 0; width: 100%; padding-inline: var(--scene-left); text-align: center; }
`;
export const Summary = styled.div`
  &[hidden] { display: none; }
  grid-column: 1;
  grid-row: 1 / 3;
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
export const ExpandButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .65rem;
  max-width: 100%;
  min-height: 44px;
  margin-top: 1.5rem;
  padding: .8rem 1.2rem;
  border: 0;
  border-radius: 999px;
  background: ${({ theme }) => theme.COLORS.ACCENT};
  color: ${({ theme }) => theme.COLORS.TEXT_ON_ACCENT};
  font-weight: 500;
  line-height: 1.25;
  white-space: nowrap;
  > span { flex-shrink: 0; }
  cursor: pointer;
  transition: background-color 160ms cubic-bezier(.22, 1, .36, 1);
  &:hover { background: ${({ theme }) => theme.COLORS.ACCENT_HOVER}; }
  @media (max-width: 600px) { padding-inline: 1rem; font-size: .9375rem; }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;
export const QueueViewport = styled.div`
  position: relative;
  grid-column: 2;
  grid-row: 1;
  min-width: 0;
  height: 350px;
  /* Keep the carousel window horizontal while allowing the shadow to dissipate.
     The 24px left allowance stays inside the existing 40px text/card gutter. */
  overflow: visible;
  clip-path: inset(-32px 0 -64px -24px);
  @media (max-width: 900px) { display: none; }
`;
export const QueueItem = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 230px;
  height: 350px;
  &[data-active="true"] { visibility: hidden; pointer-events: none; }
  &[data-moving="true"] { visibility: visible; }
`;
export const Controls = styled.div`
  grid-column: 2;
  grid-row: 2;
  align-self: start;
  display: flex;
  align-items: center;
  gap: 24px;
  min-width: 0;
  padding-right: 5.078125vw;
  .arrows { display: flex; gap: 24px; }
  .position { font-size: 3rem; font-weight: 400; line-height: 1; font-variant-numeric: tabular-nums; }
  @media (max-width: 900px) { width: min(100%, 500px); padding-right: 0; gap: 1.25rem; .arrows { gap: 1rem; } .position { font-size: 2.5rem; } }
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
