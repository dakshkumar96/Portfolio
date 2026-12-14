"use client";

import { useState } from "react";
import { experience, experienceGroups, type Experience } from "@/content/site";
import { CompanyLogo } from "./CompanyLogo";

/**
 * Every role, grouped the way a technical recruiter reads: engineering
 * and research first, with its details already open, then leadership,
 * then everything else. Each role carries its slug as an id, so the old
 * /experience/<slug> addresses land on it.
 */
export function ExperienceList() {
  return (
    <div className="experience-groups">
      {experienceGroups.map((group) => {
        const jobs = experience.filter((job) => job.group === group.id);
        if (jobs.length === 0) return null;
        return (
          <div key={group.id} className="experience-group">
            <h3 className="group-title">{group.title}</h3>
            <div className="experience-list">
              {jobs.map((job) => (
                <ExperienceItem key={job.slug} job={job} startOpen={group.id === "engineering"} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ExperienceItem({ job, startOpen }: { job: Experience; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen);
  const hasBullets = job.bullets.length > 0;

  return (
    <article id={job.slug} className="experience-item">
      <div className="experience-content">
        <div className="experience-head">
          <CompanyLogo name={job.org} />
          <div>
            <h4>{job.org}</h4>
            <p className="experience-role">
              {job.role}
              <span> · {job.dates}</span>
            </p>
            {job.location ? <p className="experience-location">{job.location}</p> : null}
          </div>
        </div>

        {hasBullets ? (
          <div className={`experience-details${open ? " open" : ""}`}>
            <button
              type="button"
              className="experience-summary"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
            >
              <span className={`summary-icon${open ? " open" : ""}`} aria-hidden>
                ►
              </span>
              My Work
            </button>
            <div className="experience-dropdown">
              <ul>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
