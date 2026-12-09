import { faqs } from "../content";
import { Heading } from "./ui";

export default function FaqList({ featured = false }: { featured?: boolean }) {
  return (
    <section className="studio-section studio-pale" id="faqs" aria-label="Frequently Asked Questions" tabIndex={-1}>
      <div className="studio-shell faq-shell">
        {featured && <Heading label="FAQs">Frequently Asked <em>Questions</em></Heading>}
        <div className="faq-list">
          {(featured ? faqs.slice(2, 7) : faqs).map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}

