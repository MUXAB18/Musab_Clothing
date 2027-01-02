"use client";
import { useState } from "react";
import { to, productPath } from "@/config/businesses";

const VIEWS = ["front", "left", "back", "right"];

/** Four pictures of one style, from /public/styles/<slug>-<view>.webp. */
export default function StylePhotos({ id, slug, name }: { id: string; slug: string; name: string }) {
  const [view, setView] = useState("front");
  return (
    <div className="st-photos">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {/* a plain link: ProductStage picks the style up from the address and shows it large */}
      <a className="st-big" href={`${to("clothing", productPath(id))}#show-${slug}.${view}`} aria-label={`Show ${name} large`}>
        <img src={`/styles/${slug}-${view}.webp`} alt={`${name} design preview, ${view} view`} width={1000} height={1100} loading="lazy" />
      </a>
      <div role="group" aria-label={`${name} views`}>
        {VIEWS.map((v) => <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>{v[0].toUpperCase() + v.slice(1)}</button>)}
      </div>
      <small>Design preview</small>
    </div>
  );
}
