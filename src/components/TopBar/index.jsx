import { HeaderWrapper, Brand, CtaButton, HeaderInset } from "./style";

export function TopBar({ profile, site }) {
  return (
    <HeaderWrapper>
      <Brand href="#home" aria-label={`${profile.name}, início`}>
        <span className="logo-symbol" aria-hidden="true">{site.monogram}</span>
        <span>
          {profile.name}
          <small>{site.brandSubtitle}</small>
        </span>
      </Brand>
      <HeaderInset>
        <span>{site.headerLabel}</span>
        {site.professionalLabel}
      </HeaderInset>
      <CtaButton href={site.headerCta.href} target="_blank" rel="noopener noreferrer"
        aria-label={`${site.headerCta.label} (abre em nova aba)`}>{site.headerCta.label} ↗</CtaButton>
    </HeaderWrapper>
  );
}
