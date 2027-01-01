import Link from "next/link";
import StylePhotos from "./StylePhotos";
import { styles } from "@/content/styles";

/** The styles of one garment, each a quote link that names it. */
export default function StyleRange({ id }: { id: string }) {
  return (
    <ul className="st-grid">
      {(styles[id] ?? []).map((x) => (
        <li key={x.name} className={x.photos ? "has-photos" : undefined}>
          {x.photos && <StylePhotos id={id} slug={x.photos} name={x.name} />}
          <Link href={`/quote?product=${encodeURIComponent(x.name)}`}>
            <b>{x.name}</b>
            <span>{x.note}</span>
            <small>Get a quote →</small>
          </Link>
        </li>
      ))}
    </ul>
  );
}
