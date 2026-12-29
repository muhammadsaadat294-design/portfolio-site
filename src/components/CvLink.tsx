import { cvFilename, cvPath } from "@/data/portfolio";
import { Icon } from "./Icon";

export function CvLink({ view = false }: { view?: boolean }) {
  if (view) {
    return (
      <a className="button primary" href={cvPath} target="_blank" rel="noopener noreferrer">
        View CV <Icon name="external" />
        <span className="sr-only"> (PDF, opens in a new tab)</span>
      </a>
    );
  }

  return (
    <a className="button secondary" href={cvPath} download={cvFilename}>
      Download CV <Icon name="download" />
      <span className="sr-only"> (PDF)</span>
    </a>
  );
}
