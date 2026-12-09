import PageIntro from "./components/page-intro";

export default function NotFound() {
  return <main className="inner-page"><PageIntro label="404" title="Page not found" introduction="Find your way back to Nexnid’s interiors and projects."
    action={{ href: "/", text: "Back to Home" }} /></main>;
}
