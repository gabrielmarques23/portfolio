import { HeaderWrapper, Brand, CtaButton, HeaderInset } from "./style";

export function TopBar({
  ctaText = "LinkedIn",
  ctaHref = "https://www.linkedin.com/in/gabriel-marques23"
}) {
  return (
    <HeaderWrapper>
      <Brand href="#home" aria-label="Gabriel Marques, início">
        <span className="logo-symbol" aria-hidden="true">GM</span>
        <span>
          Gabriel Marques
          <small>Fullstack e interfaces</small>
        </span>
      </Brand>
      <HeaderInset>
        <span>PORTFÓLIO</span>
        Desenvolvimento fullstack e interfaces
      </HeaderInset>
      <CtaButton href={ctaHref} target="_blank" rel="noopener noreferrer"
        aria-label={`${ctaText} (abre em nova aba)`}>{ctaText} ↗</CtaButton>
    </HeaderWrapper>
  );
}
