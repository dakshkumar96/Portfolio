import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { CommandPill } from "@/components/CommandPill";
import { CurveTitle } from "@/components/CurveTitle";
import { ExperienceList } from "@/components/ExperienceList";
import { ExternalLink } from "@/components/ExternalLink";
import { MuseumObjects, MuseumPhotos } from "@/components/FromTheMuseum";
import { ProjectList } from "@/components/ProjectList";
import { GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon } from "@/components/SocialIcons";
import {
  about,
  achievements,
  certifications,
  contact,
  education,
  facts,
  site,
  skills,
} from "@/content/site";

/*
  The whole portfolio on one page, in the order a recruiter reads it:
  who he is and how to reach him, then the work, the roles, the skills,
  the story, and contact. The 3D museum is a choice, one button away;
  nothing on this page loads it.
*/
export default function Home() {
  const [storyOpen, storyRest] = [about.whoIAm.slice(0, 2), about.whoIAm.slice(2)];

  return (
    <>
      <section id="top" className="hero-section">
        <h1 className="sr-only">{site.headline}</h1>
        <CurveTitle text={site.name} />
        <Avatar />
        <p className="hero-subtitle">{site.role}</p>
        <CommandPill />
        <p className="bio">{site.bio}</p>
        <p className="looking-for">{about.lookingFor}</p>
        <div className="hero-actions">
          <Link href="/museum" className="btn btn-primary">
            Enter the 3D museum →
          </Link>
          <a className="btn" href={`mailto:${site.email}`}>
            Email me
          </a>
          <ExternalLink className="btn" href={site.linkedin}>
            LinkedIn
          </ExternalLink>
          <ExternalLink className="btn" href={site.github}>
            GitHub
          </ExternalLink>
        </div>
      </section>

      <section id="projects">
        <div className="section-head">
          <h2>Projects</h2>
          <p className="section-kicker">Live sites and code, wherever they are public</p>
        </div>
        <ProjectList />
      </section>

      <section id="experience">
        <div className="section-head">
          <h2>Experience</h2>
        </div>
        <ExperienceList />
      </section>

      <section id="skills">
        <div className="section-head">
          <h2>Skills</h2>
        </div>
        <div className="skill-grid">
          {skills.map((group) => (
            <div key={group.title} className="skill-col">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="education">
        <div className="section-head">
          <h2>Education</h2>
        </div>
        <div className="experience-list">
          {education.map((entry) => (
            <article key={entry.title} className="experience-item">
              <div className="experience-content">
                <div className="experience-head">
                  <div>
                    <h3>{entry.title}</h3>
                    <p className="experience-role">
                      {entry.place}
                      <span> · {entry.dates}</span>
                    </p>
                    {entry.note ? <p className="experience-location">{entry.note}</p> : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <h3 className="subhead">Achievements and certifications</h3>
        <ul className="facts-list">
          {achievements.map((item) => (
            <li key={item}>{item}</li>
          ))}
          {certifications.map((cert) => (
            <li key={cert.name}>
              {cert.name}, issued {cert.issued}
            </li>
          ))}
        </ul>
      </section>

      <section id="about">
        <div className="section-head">
          <h2>About me</h2>
        </div>
        <div className="about-copy">
          {storyOpen.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <details className="project-more about-more">
          <summary>Read the rest</summary>
          <div className="about-copy">
            {storyRest.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </details>

        <h3 className="subhead">A few facts</h3>
        <ul className="facts-list">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>

        <h3 className="subhead">In photos</h3>
        <MuseumPhotos />

        <h3 className="subhead">Things I&apos;m into</h3>
        <MuseumObjects />
      </section>

      <section id="contact" className="page-hero contact-section">
        <div className="section-head">
          <h2>Contact</h2>
        </div>
        <p className="contact-copy">{contact.blurb}</p>
        <p className="contact-email">
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <div className="social-row">
          <a className="social-btn" href={`mailto:${site.email}`} aria-label="Email">
            <MailIcon />
          </a>
          <ExternalLink className="social-btn" href={site.linkedin} aria-label="LinkedIn">
            <LinkedInIcon />
          </ExternalLink>
          <ExternalLink className="social-btn" href={site.github} aria-label="GitHub">
            <GitHubIcon />
          </ExternalLink>
          <ExternalLink className="social-btn" href={site.instagram} aria-label="Instagram">
            <InstagramIcon />
          </ExternalLink>
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/museum">Enter the 3D museum →</Link>
        <Link href="/credits">3D model credits</Link>
      </footer>
    </>
  );
}
