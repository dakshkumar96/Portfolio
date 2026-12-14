import type { NextConfig } from "next";

/*
  The site used to be four pages plus a page per project and per job.
  It is one page now, so every old address lands on its section of it:
  links already shared on LinkedIn or in a CV keep working.
*/
const toSection = (source: string, section: string) => ({
  source,
  destination: `/#${section}`,
  permanent: false,
});

const nextConfig: NextConfig = {
  /* the round "N" badge Next draws over the corner of the page in development */
  devIndicators: false,
  async redirects() {
    return [
      { source: "/profile", destination: "/", permanent: false },
      { source: "/resume", destination: "/", permanent: false },
      toSection("/about", "about"),
      toSection("/contact", "contact"),
      toSection("/dev", "projects"),
      toSection("/design", "projects"),
      toSection("/blogs", "projects"),
      { source: "/work/:slug", destination: "/#:slug", permanent: false },
      { source: "/experience/:slug", destination: "/#:slug", permanent: false },
    ];
  },
};

export default nextConfig;
