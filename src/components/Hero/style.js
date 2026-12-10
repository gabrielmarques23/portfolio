import styled from "styled-components";

export const HeroSection = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-height: 0;
  height: calc(100svh - var(--topbar-height, 100px));
  padding: clamp(1rem, 2.5svh, 2rem) 5rem 0;
  width: 100%;
  overflow: clip;
  isolation: isolate;
  > :not([data-hero-backdrop]) { position: relative; z-index: 1; }
  @media (max-width: 1100px) { padding-inline: 4rem; }
  @media (max-width: 900px) {
    justify-content: flex-start;
    padding: 1rem 1rem 6rem;
  }
  @media (max-height: 600px), (prefers-reduced-motion: reduce) {
    height: auto;
    min-height: calc(100svh - var(--topbar-height, 100px));
    padding-block: 3rem;
  }
  @media (min-width: 901px) and (prefers-reduced-motion: reduce) { padding-bottom: 24rem; }
  @media (max-width: 360px) and (prefers-reduced-motion: reduce) { padding-top: 1rem; padding-bottom: 6rem; }

`;

export const HeroBackdrop = styled.div`
  position: absolute;
  inset: -10%;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(ellipse at 50% 75%, rgb(59 158 255 / 23%), transparent 65%);
`;

export const BadgeMotion = styled.div`flex-shrink: 0;`;

export const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.25);
  font-size: .875rem;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: #34d399;
  margin-bottom: clamp(1.25rem, 1.8vh, 1.5rem);
  backdrop-filter: blur(8px);
  @media (max-width: 600px) { margin-bottom: 1rem; }
  @media (max-width: 360px) { font-size: .75rem; line-height: 1.4; }
  @media (min-width: 901px) and (min-height: 780px) { margin-bottom: .75rem; }
`;

export const StatusDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 10px #10b981;
`;

export const TitleEntrance = styled.div`
  max-width: 100%;
  flex-shrink: 0;
`;

export const PortraitEntrance = styled.div`
  width: 100%;
  height: 100%;
  > div { width: 100%; height: 100%; position: relative; bottom: 10rem; }
  @media (min-width: 901px) and (min-height: 780px) { > div { bottom: 17rem; } }
`;

export const HybridTitle = styled.h1`
  max-width: 100%;
  margin: 0 0 1.5rem;
  line-height: 1.05;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  @media (max-width: 600px) { margin-bottom: 1rem; }
  @media (min-width: 901px) and (prefers-reduced-motion: no-preference) { margin-bottom: 1rem; }
  @media (min-width: 901px) and (min-height: 780px) { margin-bottom: 0; }
`;

export const TitleLineSans = styled.span`
  font-family: ${({ theme }) => theme.FONTS?.sans || "'Creato Display', system-ui, sans-serif"};
  font-size: clamp(1.25rem, 2.6vw, 2.3rem);
  max-width: 100%;
  text-wrap: balance;
  line-height: 1.2;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.COLORS.WHITE};
  background: linear-gradient(180deg, #ffffff 30%, rgba(255, 255, 255, 0.75) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  @media (max-width: 360px) { font-size: 1rem; }
`;

export const TitleLineSerif = styled.span`
  font-family: ${({ theme }) => theme.FONTS?.serif || "'Bochan Serif', Georgia, serif"};
  font-style: normal;
  font-weight: 400;
  font-size: clamp(5rem, 10.5vw, min(9rem, 15svh));
  line-height: 0.95;
  letter-spacing: -0.035em;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.COLORS.ACCENT_GRADIENT_START} 0%,
    ${({ theme }) => theme.COLORS.ACCENT} 45%,
    ${({ theme }) => theme.COLORS.ACCENT_GRADIENT_END} 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  padding: .1em .2em;
  @media (min-width: 601px) and (max-width: 900px) { line-height: .975; }
  @media (max-width: 600px) { font-size: clamp(2.5rem, 13.5vw, 5.0625rem); }
`;

export const SubtitleMotion = styled.div`width: 100%; min-width: 0;`;

export const Subtitle = styled.p`
  max-width: min(100%, 50ch);
  text-wrap: pretty;
  margin: 0 auto;
  font-size: 1.125rem;
  line-height: 1.75;
  color: ${({ theme }) => theme.COLORS.TEXT_COLOR_02};
  font-weight: 400;
  letter-spacing: -0.01em;
  @media (max-width: 600px) { font-size: 1.0625rem; }
  @media (max-width: 360px) { font-size: 1rem; line-height: 1.5; }
`;

export const PortraitMotion = styled.div`
  && { position: absolute; }
  /* The inner portrait uses bottom: 10rem in this staging box, not the viewport.
     Compensate its reference here so the centered face clears the headline. */
  bottom: calc(-4rem - min(108px, 10.4svh) - 10rem);
  width: min(590px, 56.6svh);
  height: min(708px, 68.4svh);
  transform-origin: center bottom;
  > div { width: 100%; height: 100%; }
  @media (min-height: 601px) and (max-height: 740px) { bottom: calc(-5rem - 8.6svh - 10rem); height: 56.6svh; width: 47.2svh; }
  @media (max-width: 900px) { display: none; }
  @media (max-height: 600px) { display: none; }
  @media (prefers-reduced-motion: reduce) { bottom: -18.75rem; height: 30.75rem; width: 26rem; }
  @media (min-width: 901px) and (min-height: 780px) {
    /* Offset only five of the extra seven rem: the visible portrait rises 32px. */
    bottom: calc(-4rem - min(108px, 10.4svh) - 15rem);
    @media (prefers-reduced-motion: reduce) { bottom: -23.75rem; }
  }
`;


export const ShowcaseBand = styled.div`
  && { position: absolute; z-index: 0; }
  left: 0;
  right: 0;
  bottom: 15svh;
  height: clamp(210px, 29svh, 270px);
  pointer-events: none;
  perspective: 1400px;
  -webkit-mask-image: linear-gradient(90deg, transparent, black 8%, black 33%, transparent 44%, transparent 56%, black 67%, black 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, black 8%, black 33%, transparent 44%, transparent 56%, black 67%, black 92%, transparent);
  @media (max-width: 900px) {
    && { position: relative; }
    bottom: auto;
    width: calc(100% + 2rem);
    height: clamp(165px, 28svh, 230px);
    margin-top: 1.5rem;
    flex-shrink: 0;
    -webkit-mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
    mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
  }
  @media (max-width: 360px) { height: 150px; margin-top: 1rem; }
  @media (max-height: 740px) and (min-width: 901px) { bottom: 0; height: 195px; }
  @media (max-height: 600px), (prefers-reduced-motion: reduce) {
    && { position: relative; }
    bottom: auto;
    width: calc(100% + 2rem);
    flex-shrink: 0;
    margin-top: 2rem;
  }
  @media (max-width: 360px) and (prefers-reduced-motion: reduce) { margin-top: 1rem; }
  @media (min-width: 901px) and (prefers-reduced-motion: reduce) {
    && { position: absolute; }
    bottom: 6rem;
    width: 100%;
    margin-top: 0;
  }
`;

export const ShowcaseTrack = styled.div`
  display: flex;
  justify-content: center;
  gap: clamp(1rem, 2vw, 2rem);
  width: max-content;
  min-width: 100%;
  height: 100%;
  position: relative;
  left: 50%;
  transform: translateX(-50%);
  perspective: 1200px;
  &[data-orbit="true"] {
    width: 100%;
    min-width: 0;
    left: 0;
    transform: none;
    > figure { position: absolute; left: 50%; top: 50%; margin: 0; }
  }
  > figure:nth-child(odd) { transform: rotate(-2deg); }
  > figure:nth-child(even) { transform: rotate(2deg); }
`;

export const ShowcaseScreen = styled.figure`
  --screen-accent: ${({ $tone }) => ({ blue: "#72b9e8", sand: "#d9c9a8", mint: "#8bc9b7", violet: "#b9a7e8" }[$tone])};
  flex: 0 0 auto;
  width: clamp(260px, 26vw, 355px);
  height: clamp(160px, 22svh, 215px);
  margin: 4px 0 0;
  overflow: hidden;
  border: 1px solid rgb(195 219 241 / 22%);
  border-radius: 9px;
  background: #10202f;
  box-shadow: 0 12px 25px rgb(0 0 0 / 20%);
  text-align: left;
  .screen-chrome { height: 16px; display: flex; align-items: center; gap: 3px; padding: 0 7px; background: #1c2c3b; }
  .screen-chrome i { width: 3px; height: 3px; border-radius: 50%; background: #8295a5; }
  .screen-chrome span { width: 35%; height: 4px; margin: auto; border-radius: 2px; background: rgb(195 219 241 / 12%); }
  .screen-ui { height: calc(100% - 45px); display: flex; gap: 10px; padding: 11px; }
  .ui-sidebar { width: 16%; display: flex; flex-direction: column; gap: 8px; border-right: 1px solid rgb(255 255 255 / 8%); padding-right: 8px; }
  .ui-sidebar b { height: 10px; width: 12px; background: var(--screen-accent); border-radius: 3px; margin-bottom: 5px; }
  .ui-sidebar i { height: 3px; width: 85%; border-radius: 3px; background: #536879; }
  .ui-main { flex: 1; min-width: 0; }
  .ui-heading { display: flex; flex-direction: column; gap: 6px; margin-bottom: 11px; }
  .ui-heading b { width: 48%; height: 7px; background: #dce9f1; }
  .ui-heading i { width: 32%; height: 3px; background: #6c8395; }
  .ui-content { height: calc(100% - 24px); display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }
  .ui-feature { grid-column: 1 / -1; min-height: 30px; display: flex; gap: 9px; align-items: flex-end; padding: 10px 12px 0; background: #1e3548; border-radius: 4px; }
  .ui-feature span { flex: 1; height: 60%; background: var(--screen-accent); opacity: .8; border-radius: 2px 2px 0 0; }
  .ui-feature span:nth-child(2n) { height: 85%; opacity: .45; }
  .ui-feature span:nth-child(3) { height: 45%; }
  .ui-tile { border-radius: 4px; background: #1e3548; border-top: 3px solid var(--screen-accent); }
  ${({ $layout }) => $layout === "editorial" && `
    .ui-sidebar { display: none; }
    .ui-content { grid-template-columns: 1.4fr 1fr; }
    .ui-feature { grid-column: auto; grid-row: span 2; background: linear-gradient(135deg, var(--screen-accent), #28445a); }
    .ui-feature span { display: none; }
    .ui-tile { border: 0; }
    .ui-tile:last-child { display: none; }
  `}
  ${({ $layout }) => $layout === "commerce" && `
    .ui-sidebar { display: none; }
    .ui-content { grid-template-columns: repeat(3, 1fr); }
    .ui-feature { display: none; }
    .ui-tile { border: 0; background: radial-gradient(ellipse at 50% 38%, var(--screen-accent) 0 22%, transparent 23%), #203c4b; }
  `}
  figcaption { height: 29px; padding: 0 9px; display: flex; align-items: center; justify-content: space-between; gap: 5px; font-size: 10px; color: #dce9f1; }
  figcaption small { font-size: 8px; color: #9eb2c2; }
  > img { display: block; width: 100%; height: calc(100% - 45px); object-fit: cover; }
  @media (max-width: 900px) { width: clamp(260px, 62vw, 340px); height: calc(100% - 16px); }
  @media (max-width: 360px) { width: 250px; }
`;
