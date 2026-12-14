import Link from "next/link";
import { StarLogo } from "./StarLogo";

/* Every link is a section of the one page; the star in the middle opens the 3D museum. */
const left = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
];
const right = [
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="top-nav">
      <nav aria-label="Sections">
        {left.map((link) => (
          <Link key={link.href} href={link.href} className="nav-link">
            {link.label}
          </Link>
        ))}
        <Link href="/museum" className="nav-logo" aria-label="Enter the 3D museum" title="Enter the 3D museum">
          <StarLogo />
        </Link>
        {right.map((link) => (
          <Link key={link.href} href={link.href} className="nav-link">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
