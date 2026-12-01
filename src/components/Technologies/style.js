import styled from "styled-components";
import { glassEffect } from "../../styles/glass";

export const TechnologiesSection = styled.section`
  ${glassEffect}
  --glass-radius: 28px;
  grid-column: 1 / -1;
  min-width: 0;
  padding: clamp(1.25rem, 3vw, 2rem);
  background: rgb(20 35 52 / 4%);
  color: #142334;
  &::after { border-color: rgb(20 35 52 / 15%); }
  &:focus-visible { outline-color: #075985; }
  header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 1rem; margin-bottom: 1.5rem; }
  h3 { margin: 0; font-size: clamp(1.4rem, 2.5vw, 1.8rem); }
  p { margin: .5rem 0 0; color: #475569; }
  button { display: inline-flex; align-items: center; gap: .5rem; min-height: 44px; padding: .5rem .75rem; border: 1px solid rgb(20 35 52 / 18%); border-radius: 999px; color: #475569; background: transparent; cursor: pointer; }
  button:hover { color: #142334; border-color: rgb(20 35 52 / 40%); }
  button:focus-visible { outline-color: #075985; }
  ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr)); list-style: none; padding: 0; margin: 0; gap: .75rem 1.5rem; }
  li { min-width: 0; padding-block: .65rem; border-top: 1px solid rgb(20 35 52 / 12%); overflow-wrap: anywhere; }
`;
