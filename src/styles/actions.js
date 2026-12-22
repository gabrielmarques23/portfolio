import styled, { css } from "styled-components";

// Labeled actions share dimensions. Icon-only controls keep their own shape.
export const actionSizing = css`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .65rem;
  max-width: 100%;
  min-height: 46px;
  padding: .75rem 1.2rem;
  border-radius: 999px;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.25;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 160ms ease, border-color 160ms ease;
  &:focus-visible { outline: 2px solid ${({ theme }) => theme.COLORS.BORDER_FOCUS}; outline-offset: 3px; }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;

export const primaryAction = css`
  ${actionSizing}
  border: 1px solid transparent;
  background: ${({ theme }) => theme.COLORS.ACCENT};
  color: ${({ theme }) => theme.COLORS.TEXT_ON_ACCENT};
  &:hover { background: ${({ theme }) => theme.COLORS.ACCENT_HOVER}; }
`;

export const secondaryAction = css`
  ${actionSizing}
  border: 1px solid ${({ theme }) => theme.COLORS.BORDER_LIGHT};
  background: var(--action-surface, #142334);
  color: var(--action-ink, #f4f4f6);
  border-color: var(--action-border, rgba(255,255,255,.12));
  &:hover { background: var(--action-hover, #20364b); border-color: var(--action-hover-border, #62788d); }
`;

export const ActionButton = styled.button`
  ${primaryAction}
`;
