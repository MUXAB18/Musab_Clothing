"use client";
import { useEffect, useRef, useState } from "react";
import GarmentImage, { ANGLES, type Garment } from "@/components/GarmentImage";
import { PALETTE } from "@/content/products";
import { styles } from "@/content/styles";

const SIDES = ["front", "left", "back", "right"];

const nameOf = (hex: string) => PALETTE.find((c) => c.hex === hex)?.name ?? hex.toUpperCase();

function Swatches({ list, value, onPick, label }: { list: string[]; value: string; onPick: (c: string) => void; label: string }) {
  return (
    <div className="cs-sw">
      <p>{label}: <b>{nameOf(value)}</b></p>
      <div role="radiogroup" aria-label={label}>
        {list.map((c) => <button key={c} type="button" role="radio" aria-checked={value === c} aria-label={nameOf(c)} title={nameOf(c)} style={{ background: c }} onClick={() => onPick(c)} />)}
      </div>
    </div>
  );
}

/** One garment to turn and colour: drag it sideways or use the buttons. */
export default function ProductStage({ garment: p }: { garment: Garment }) {
  const [view, setView] = useState(0);
  const [color, setColor] = useState(p.colors?.[0]);
  const [trim, setTrim] = useState(p.trimColors?.[0]);
  const from = useRef<number | null>(null);
  const turns = !p.photo && !p.drawn;

  // a style picked from the range below: its own four pictures take over the stage
  const [style, setStyle] = useState<{ slug: string; name: string; side: string }>();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const show = () => {
      const [, slug, side] = location.hash.match(/^#show-([a-z0-9-]+)\.(front|left|back|right)$/) ?? [];
      const found = styles[p.id]?.find((x) => x.photos === slug);
      if (!found) return;
      setStyle({ slug, name: found.name, side });
      history.replaceState(history.state, "", location.pathname + location.search); // so the same picture can be clicked again
      box.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    };
    show();
    addEventListener("hashchange", show);
    return () => removeEventListener("hashchange", show);
  }, [p.id]);

  const move = (e: React.PointerEvent) => {
    if (from.current === null) return;
    const moved = e.clientX - from.current;
    if (Math.abs(moved) < 56) return;
    from.current = e.clientX;
    setView((v) => (v + (moved < 0 ? 1 : ANGLES.length - 1)) % ANGLES.length);
  };
  const stop = () => { from.current = null; };

  if (style) return (
    <div className="cs-show" ref={box}>
      <div className="cs-stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cs-photo" src={`/styles/${style.slug}-${style.side}.webp`} alt={`${style.name} ${p.name.toLowerCase()} design preview, ${style.side} view`} />
      </div>
      <div className="cs-thumbs" role="radiogroup" aria-label="View">
        {SIDES.map((v) => (
          <button key={v} type="button" role="radio" aria-checked={style.side === v} onClick={() => setStyle({ ...style, side: v })}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <i aria-hidden="true"><img className="cs-photo" src={`/styles/${style.slug}-${v}.webp`} alt="" /></i>
            {v[0].toUpperCase() + v.slice(1)}
          </button>
        ))}
      </div>
      <p className="cs-fixed"><b>{style.name}</b>, design preview. <button type="button" className="cs-reset" onClick={() => setStyle(undefined)}>Back to {p.name.toLowerCase()}</button></p>
    </div>
  );

  return (
    <div className="cs-show" ref={box}>
      <div className={`cs-stage ${turns ? "turns" : ""}`} role="img" aria-label={`Custom ${p.name.toLowerCase()}${color ? ` in ${nameOf(color).toLowerCase()}` : ""}, ${turns ? `${ANGLES[view].label.toLowerCase()} view` : "photo"}`}
        onPointerDown={(e) => { if (turns) from.current = e.clientX; }} onPointerMove={move} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}>
        <span className="cs-floor" />
        {(turns ? ANGLES : ANGLES.slice(0, 1)).map((a, i) => (
          <span key={a.label} className={`cs-view ${i === view ? "on" : ""}`}><span className={a.flip ? "gi-flip" : undefined}><GarmentImage p={p} view={a.view} color={color} trim={trim} priority={i === 0} /></span></span>
        ))}
      </div>
      {turns && (
        <div className="cs-thumbs" role="radiogroup" aria-label="View">
          {ANGLES.map((a, i) => (
            <button key={a.label} type="button" role="radio" aria-checked={view === i} onClick={() => setView(i)}>
              <i aria-hidden="true"><span className={a.flip ? "gi-flip" : undefined}><GarmentImage p={p} view={a.view} color={color} trim={trim} /></span></i>
              {a.label}
            </button>
          ))}
        </div>
      )}
      {p.colors && !p.photo && (
        <div className="cs-colours">
          <Swatches list={p.colors} value={color!} onPick={setColor} label="Colour" />
          {p.trimColors && <Swatches list={p.trimColors} value={trim!} onPick={setTrim} label="Trim" />}
          <small>Screen previews. We dye to your reference.</small>
        </div>
      )}
      {p.fixed && !p.photo && <p className="cs-fixed">{p.fixed} Other colours on request.</p>}
    </div>
  );
}
