import "./Certifications.css";

const certifications = [
  {
    title: "AWS Academy Graduate - Cloud Foundations - Training Badge",
    issuer: "Amazon Web Services Training and Certification (AWS Academy)",
    url: "https://www.credly.com/badges/81857439-323d-48d0-9d99-c68d2d31e45c",
  },
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    url: "https://www.coursera.org/account/accomplishments/professional-cert/GCQNFCK33GN6",
  },
  {
    title: "Claude 101",
    issuer: "Anthropic",
    url: "https://verify.skilljar.com/c/tmxact3hkayn",
  },
  {
    title: "Claude Code 101",
    issuer: "Anthropic",
    url: "https://verify.skilljar.com/c/jjj5uwemsftu",
  },
];

export default function Certifications() {
  return (
    <section
      className="certifications-section"
      id="certifications"
      aria-labelledby="certifications-heading"
    >
      <h2 id="certifications-heading">certifications</h2>

      <ul className="certifications-list" role="list">
        {certifications.map(({ title, issuer, url }) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
            <p className="certification-issuer">{issuer}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
