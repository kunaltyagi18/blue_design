import { process } from "../content";

export default function ProcessTimeline() {
  return (
    <ol className="process-timeline" role="list">
      {process.map(([title, description]) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>
      ))}
    </ol>
  );
}
