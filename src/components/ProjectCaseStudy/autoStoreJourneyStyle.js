import styled from "styled-components";

export const EditorialJourney = styled.div`
  min-width: 0;
  &[data-editorial-motion="true"] {
    display: grid;
    grid-template-columns: minmax(0, 1.9fr) minmax(15rem, .85fr);
    align-items: start;
    gap: clamp(2rem, 4vw, 5rem);
  }
`;

export const EditorialStage = styled.div`
  display: none;
  [data-editorial-motion="true"] & {
    position: sticky;
    top: max(1.5rem, calc((100svh - min(66svh, 640px)) / 2));
    display: block;
    overflow: hidden;
    isolation: isolate;
    padding: clamp(.75rem, 1.5vw, 1.5rem);
    border: 1px solid rgb(151 186 214 / 20%);
    border-radius: 24px;
    background: #0c141e;
    box-shadow: 0 20px 50px rgb(0 0 0 / 20%);
  }
  .editorial-stage-heading {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin: 0 0 1rem;
    color: var(--case-ink);
    font-size: .875rem;
  }
  .editorial-stage-heading span:last-child { color: var(--case-muted); font-size: .75rem; }
`;

export const EditorialBackdrop = styled.div`
  position: absolute;
  z-index: -1;
  inset: -24px;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 85% 15%, rgb(40 115 174 / 25%), transparent 54%),
    linear-gradient(145deg, #14263a, #0a111b 65%);
`;

export const EditorialWindow = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 8.5;
  max-height: min(62svh, 560px);
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 12%);
  border-radius: 12px;
  background: #090909;
`;

export const EditorialScene = styled.div`
  position: absolute;
  inset: 0;
  background: #090909;
  pointer-events: none;
  &:not(:first-child) { transform: translate3d(100%, 0, 0); }
  .editorial-overview {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .editorial-detail {
    position: absolute;
    right: 3%;
    bottom: 5%;
    width: 43%;
    height: auto;
    border: 1px solid rgb(255 255 255 / 20%);
    border-radius: 10px;
    box-shadow: 0 12px 30px rgb(0 0 0 / 40%);
  }
  &[data-layout="detail"] .editorial-overview { width: 55%; object-position: center; }
  &[data-layout="detail"] .editorial-detail { width: 40%; bottom: 14%; }
`;

export const EditorialCaption = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
  color: var(--case-muted);
  font-size: .75rem;
`;

export const EditorialProgress = styled.span`
  position: relative;
  flex: 1;
  height: 2px;
  overflow: hidden;
  background: rgb(255 255 255 / 16%);
  > span {
    position: absolute;
    inset: 0;
    background: var(--case-accent);
    transform-origin: left;
  }
`;

export const EditorialSteps = styled.div`min-width: 0;`;

export const EditorialStep = styled.article`
  padding: 2rem 0 3rem;
  & + & { border-top: 1px solid rgb(255 255 255 / 12%); }
  .editorial-label { color: var(--case-accent); font-size: .875rem; }
  .editorial-label span { color: var(--case-muted); font-variant-numeric: tabular-nums; }
  h3 { margin: .75rem 0 1rem; font-size: clamp(1.5rem, 2.5vw, 2.5rem); line-height: 1.2; letter-spacing: -.025em; }
  p { margin: 0; color: var(--case-muted); font-size: 1rem; line-height: 1.6; }
  [data-editorial-motion="true"] & {
    min-height: ${({ $emphasis }) => $emphasis ? "84svh" : "68svh"};
    display: flex;
    flex-direction: column;
    justify-content: center;
    border-top: 0;
    padding-block: 2rem;
    .editorial-label { color: var(--case-muted); }
    &[data-active="true"] .editorial-label { color: var(--case-accent); }
  }
`;

export const EditorialFigure = styled.figure`
  margin: 1.5rem 0 0;
  img { display: block; width: 100%; height: auto; border-radius: 10px; }
  .figure-detail { width: min(100%, 48rem); margin: .75rem auto 0; }
  figcaption { margin-top: .75rem; color: var(--case-muted); font-size: .8rem; }
  [data-editorial-motion="true"] & {
    /* Keep the original image descriptions in the reading order on desktop. */
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
`;
