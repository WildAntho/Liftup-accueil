"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { scrollToFeatureOnSamePage } from "./featureNav";

/** Lien vers une section de la page Fonctionnalités, qui défile aussi depuis cette page. */
export function FeatureLink({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <Link href={`/fonctionnalites#${id}`} onClick={(e) => scrollToFeatureOnSamePage(e, id)} className={className}>
      {children}
    </Link>
  );
}
