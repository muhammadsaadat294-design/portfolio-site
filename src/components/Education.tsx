import { education } from "@/data/portfolio";
import { Icon } from "./Icon";

export function Education() {
  return (
    <aside aria-labelledby="education">
      <span className="tile"><Icon name="cap" size={32} /></span>
      <div>
        <h2 id="education">Education</h2>
        <p className="degree">{education.degree}</p>
        <p>{education.university}</p>
      </div>
      <div className="years">
        <time>{education.start}</time> – <time>{education.graduation}</time>
      </div>
    </aside>
  );
}
