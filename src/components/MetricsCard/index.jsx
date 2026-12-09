import {
  MetricsContainer,
  ProfileHeader,
  AvatarBox,
  ProfileInfo,
  StatsGrid,
  StatItem,
  StackSection,
  StackChips,
  Chip,
  TechnologiesButton
} from "./style";
import { portfolioData } from "../../data/portfolio";

export function MetricsCard({ profile, metrics = [], stack = [], avatarSrc, technologiesOpen = false, onTechnologiesToggle, technologiesTriggerRef }) {
  const preventImageAction = (event) => event.preventDefault();

  return (
    <MetricsContainer aria-labelledby="profile-title">
      <ProfileHeader>
        <AvatarBox
          onDragStart={preventImageAction}
          onContextMenu={preventImageAction}
          onCopy={preventImageAction}
        >
          {avatarSrc ? (
            <img src={avatarSrc} alt={profile?.name || "Avatar"} draggable={false} />
          ) : (
            <span style={{ fontSize: "1.2rem", fontWeight: "700" }}>{portfolioData.site.monogram}</span>
          )}
        </AvatarBox>
        <ProfileInfo>
          <h2 id="profile-title">{profile?.name || portfolioData.profile.name}</h2>
          <span>{profile?.role || portfolioData.profile.role}</span>
        </ProfileInfo>
      </ProfileHeader>

      {metrics.length > 0 && (
        <StatsGrid>
          {metrics.map((item, index) => (
            <StatItem key={index}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </StatItem>
          ))}
        </StatsGrid>
      )}

      {stack.length > 0 && (
        <StackSection aria-labelledby="skills-title">
          <h3 id="skills-title">Tecnologias & habilidades</h3>
          <StackChips>
            {stack.slice(0, 4).map((tech) => (
              <Chip key={tech}>{tech}</Chip>
            ))}
          </StackChips>
          {onTechnologiesToggle && <TechnologiesButton ref={technologiesTriggerRef} type="button"
            aria-expanded={technologiesOpen} aria-controls="technologies" onClick={onTechnologiesToggle}>
            {technologiesOpen ? "Recolher tecnologias" : "Ver todas as tecnologias"}
            <span aria-hidden="true">{technologiesOpen ? "↑" : "↓"}</span>
          </TechnologiesButton>}
        </StackSection>
      )}
    </MetricsContainer>
  );
}
