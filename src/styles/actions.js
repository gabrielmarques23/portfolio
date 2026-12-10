import styled, { css } from "styled-components";

// Shared geometry for labeled actions; icon-only controls retain their own shape.
export const actionSizing = css`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .65rem;
  max-width: 100%;
  min-height: 46px;
  padding: .75rem 1.2rem;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.25;
  text-align: center;
`;

export const ActionButton = styled.button`
  ${actionSizing}
  border: 0;
  border-radius: 999px;
  background: ${({ theme }) => theme.COLORS.ACCENT};
  color: ${({ theme }) => theme.COLORS.TEXT_ON_ACCENT};
  white-space: normal;
  > span { flex-shrink: 0; }
  cursor: pointer;
  transition: background-color 160ms cubic-bezier(.22, 1, .36, 1);
  &:hover { background: ${({ theme }) => theme.COLORS.ACCENT_HOVER}; }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;
