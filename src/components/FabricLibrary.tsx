"use client";
import { useState } from "react";
import { to } from "@/config/businesses";
import { library } from "@/content/fabrics";

const FIBRES = ["All", "Cotton", "Polyester", "Blends", "Stretch"];
const WEIGHTS = [{ label: "Any weight", lo: 0, hi: 999 }, { label: "Light, up to 180", lo: 0, hi: 180 }, { label: "Medium, 181 to 270", lo: 181, hi: 270 }, { label: "Heavy, over 270", lo: 271, hi: 999 }];

/** Every cloth we offer, filtered by fibre and weight. */
export default function FabricLibrary() {
  const [fibre, setFibre] = useState("All");
  const [w, setW] = useState(0);
  const { lo, hi } = WEIGHTS[w];
  const shown = library.filter((f) => (fibre === "All" || f.fibre === fibre) && f.gsm.some((g) => g >= lo && g <= hi));
  return (
    <>
      <div className="fl-filters">
        <div role="group" aria-label="Fibre">{FIBRES.map((x) => <button key={x} type="button" aria-pressed={fibre === x} onClick={() => setFibre(x)}>{x}</button>)}</div>
        <div role="group" aria-label="Weight in gsm">{WEIGHTS.map((x, i) => <button key={x.label} type="button" aria-pressed={w === i} onClick={() => setW(i)}>{x.label}</button>)}</div>
        <p role="status">{shown.length} fabrics</p>
      </div>
      {shown.length === 0 && <p>No fabric matches both filters. Choose another weight.</p>}
      <ul className="fl-grid">
        {shown.map((f) => (
          <li key={f.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/fabrics/photo/${f.id}.webp`} alt={`Close-up of ${f.name.toLowerCase()}`} width={1024} height={1024} loading="lazy" />
            <div className="fl-text">
              <h3>{f.name}</h3>
              <p>{f.feel}</p>
              <dl>
                <div><dt>Made of</dt><dd>{f.content}</dd></div>
                <div><dt>Used for</dt><dd>{f.use}</dd></div>
              </dl>
              <ul className="fl-gsm" aria-label="Weight options in gsm">{f.gsm.map((g) => <li key={g} className={w && g >= lo && g <= hi ? "on" : ""}>{g} gsm</li>)}</ul>
              <a href={`${to("clothing", "/quote")}?fabric=${encodeURIComponent(f.name)}`}>Ask for a swatch</a>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
