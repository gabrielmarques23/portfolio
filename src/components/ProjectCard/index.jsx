import { CardContainer, CardArt, CardCopy } from "./style";

export function ProjectCard({ project, onSelect }) {
  return <CardContainer type="button" onClick={onSelect} aria-label={`Selecionar projeto ${project.title}`}>
    <CardArt $variant={project.art} $projectId={project.id} aria-hidden="true">
      {project.id === "pronto-pra-vaga" ? <img className="project-logo" src="/images/pronto-pra-vaga/logo.png" alt="" loading="lazy" decoding="async" /> : project.id === "autostore" ? <img className="project-logo project-logo--autostore" src="/images/autostore/logo.png" alt="" loading="lazy" decoding="async" /> : project.image ? <img src={project.image} alt="" loading="lazy" decoding="async" /> : <span>{project.title.slice(0, 1)}</span>}
    </CardArt>
    <CardCopy>
      <small>{project.demonstration ? "Conceito fictício" : project.category}</small>
      <strong>{project.title}</strong>
    </CardCopy>
  </CardContainer>;
}
