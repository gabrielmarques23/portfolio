import styled, { css } from "styled-components";

export const projectArtSurface = css`
  background: ${({ $variant, $projectId }) => $projectId === "pronto-pra-vaga"
    ? "#85CE0D"
    : $projectId === "autostore"
      ? "#000000"
      : $variant === "orbit"
      ? "repeating-radial-gradient(ellipse at 60% 80%, #193b5c 0 14px, #101e2c 15px 30px)"
      : $variant === "nexo"
        ? "repeating-linear-gradient(135deg, #101e2c 0 30px, #193b5c 31px 60px)"
          : "radial-gradient(circle at 30% 10%, #3B9EFF, #193b5c 55%, #101e2c)"};
`;
export const CardContainer = styled.button`
  position: relative;
  display: block;
  width: 230px;
  height: 350px;
  padding: 0;
  border: 0;
  border-radius: 20px;
  overflow: clip;
  color: ${({ theme }) => theme.COLORS.TEXT_COLOR_01};
  background: ${({ theme }) => theme.COLORS.BACKGROUND_900};
  text-align: left;
  cursor: pointer;
  box-shadow: 0 14px 28px -16px rgb(0 0 0 / 50%);
  transition: box-shadow 200ms ease 15ms;
  &::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(0deg, rgb(8 15 24 / 96%) 0%, rgb(8 15 24 / 66%) 25%, transparent 62%); }
  > div { position: absolute; inset: 0; width: 100%; height: 100%; }
  &:focus-visible { outline: 2px solid ${({ theme }) => theme.COLORS.ACCENT}; outline-offset: 5px; }
  @media (hover: hover) and (pointer: fine) { &:hover { box-shadow: 0 18px 32px -16px rgb(0 0 0 / 60%); } }
  @media (max-width: 900px) { width: 250px; height: 380px; }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;
export const CardArt = styled.div`
  ${projectArtSurface}
  position: relative;
  display: grid;
  place-items: center;
  height: 170px;
  overflow: hidden;
  span { font: italic 400 110px 'Creato Display', system-ui, sans-serif; color: #d4ebff; }
  img { width: 100%; height: 100%; object-fit: cover; object-position: 25% center; }
  img.project-logo { width: 52%; height: 52%; object-fit: contain; object-position: center; }
  img.project-logo--autostore { width: 74%; height: auto; max-height: 32%; }
`;
export const CardCopy = styled.span`
  position: absolute;
  z-index: 1;
  left: 24px;
  right: 20px;
  bottom: 28px;
  display: grid;
  gap: .65rem;
  min-width: 0;
  small { font-size: .75rem; line-height: 1.5; }
  strong { font-size: 1.45rem; font-weight: 700; line-height: 1.15; text-transform: uppercase; overflow-wrap: anywhere; }
`;
