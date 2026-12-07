
import { FiArrowUpRight } from "react-icons/fi";
import { site } from "../../content";
import { assetUrl } from "../../utils";
export function SiteFooter() { return <footer className="site-footer container"><div><a href={site.companyUrl} aria-label="Le site de Nicolas Decressac"><img src={assetUrl(site.logo)} alt="Nicolas Decressac" width="100" height="48" /></a><p>{site.footer}</p></div><nav aria-label="Liens de pied de page"><a href={site.companyUrl}>Découvrir Nicolas Decressac<FiArrowUpRight aria-hidden="true" /></a><a href={site.contactUrl}>Nous contacter<FiArrowUpRight aria-hidden="true" /></a><a href="https://ndecressac.fr/mentions-legales">Mentions légales</a></nav><small>© {new Date().getFullYear()} Nicolas Decressac · Sites de démonstration</small></footer>; }
