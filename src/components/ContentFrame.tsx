"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";

/**
 * The museum ("/museum") owns the whole viewport.
 *
 * It gets a full-bleed <main> and none of the site chrome. A navigation
 * bar floating over a 3D scene breaks the illusion of standing somewhere,
 * because it is the one element that is unmistakably a web page. The way
 * out of the hall is the "Skip 3D" link the scene itself carries, which
 * leads back to the one-page site where the nav lives.
 */
export function ContentFrame({ children }: { children: ReactNode }) {
  const isMuseum = usePathname() === "/museum";

  return (
    <>
      {isMuseum ? null : <Nav />}
      <main className={isMuseum ? "museum-main" : "content-area"}>{children}</main>
    </>
  );
}
