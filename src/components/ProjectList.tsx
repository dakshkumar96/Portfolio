import { projects } from "@/content/site";
import { ArtGallery } from "./FromTheMuseum";
import { ExternalLink } from "./ExternalLink";
import { ProjectArt } from "./ProjectArt";

/**
 * Every project, in full, on the page itself: what it is, the evidence,
 * the stack and the links are always visible; the longer write up sits
 * behind a toggle. Each card carries its slug as an id, so the old
 * /work/<slug> addresses land on it.
 */
export function ProjectList() {
  return (
    <div className="project-list">
      {projects.map((project) => (
        <article key={project.slug} id={project.slug} className="project-card project-entry">
          <ProjectArt slug={project.slug} />
          <div className="project-meta">
            <p className="project-status">
              {project.status} · {project.year}
            </p>
            <h3>{project.title}</h3>
            <p>{project.oneLiner}</p>

            <ul className="project-highlights">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="tag-row">
              {project.stack.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>

            {project.live || project.repo ? (
              <div className="project-links">
                {project.live ? (
                  <ExternalLink className="btn btn-small" href={project.live}>
                    Live site ↗
                  </ExternalLink>
                ) : null}
                {project.repo ? (
                  <ExternalLink className="btn btn-small" href={project.repo}>
                    Code ↗
                  </ExternalLink>
                ) : null}
              </div>
            ) : null}

            <details className="project-more">
              <summary>How it works</summary>
              <p>{project.summary}</p>
            </details>

            {project.slug === "visual-work" ? (
              <details className="project-more">
                <summary>See the posters and thumbnails</summary>
                <ArtGallery />
              </details>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
