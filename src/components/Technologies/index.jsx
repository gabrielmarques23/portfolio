import { useEffect, useRef } from "react";
import { TechnologiesSection } from "./style";

export function Technologies({ stack = [], open = false, animateEntry = false, onClose }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    sectionRef.current.focus({ preventScroll: true });
    sectionRef.current.scrollIntoView({ behavior: "instant", block: "nearest" });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!animateEntry || reducedMotion.matches) return;
    const animation = sectionRef.current.animate([
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "none" },
    ], { duration: 300, easing: "cubic-bezier(.22, 1, .36, 1)" });
    const finish = () => { if (reducedMotion.matches) animation.finish(); };
    reducedMotion.addEventListener("change", finish);
    return () => {
      animation.cancel();
      reducedMotion.removeEventListener("change", finish);
    };
  }, [open, animateEntry]);

  return (
    <TechnologiesSection ref={sectionRef} id="technologies" hidden={!open} tabIndex={-1}
      aria-labelledby="technologies-heading" onKeyDown={(event) => {
        if (event.key === "Escape") { event.preventDefault(); onClose?.(); }
      }}>
      <header>
        <div><h3 id="technologies-heading">Tecnologias e habilidades</h3>
          <p>Ferramentas que uso nos estudos e projetos pessoais.</p></div>
        <button type="button" onClick={onClose}>Recolher <span aria-hidden="true">↑</span></button>
      </header>
      <ul>{stack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
    </TechnologiesSection>
  );
}
