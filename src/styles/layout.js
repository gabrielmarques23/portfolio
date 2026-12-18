import { css } from "styled-components";

// Shared gutters for content sections. Full-bleed scenes set their own inset.
export const sectionGutter = css`
  padding-inline: 10vw;
  @media (max-width: 900px) { padding-inline: clamp(1rem, 5vw, 3rem); }
`;
