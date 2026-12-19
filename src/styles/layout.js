import { css } from "styled-components";

export const contentMaxWidth = "1600px";

// Center inner layouts while leaving section surfaces full width.
export const contentFrame = css`
  width: 100%;
  max-width: ${contentMaxWidth};
  margin-inline: auto;
`;

// Shared gutters for content sections. Full-bleed scenes set their own inset.
export const sectionGutter = css`
  padding-inline: max(10%, calc((100% - ${contentMaxWidth}) / 2 + 160px));
  @media (max-width: 900px) { padding-inline: clamp(1rem, 5vw, 3rem); }
`;
