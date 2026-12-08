import Link from "next/link";
import documents from "@/content/mind-palace/legal.json";
import styles from "./legal.module.scss";

export default function LegalDocument({ name }: { name: "privacy" | "terms" }) {
  const document = documents[name];

  return (
    <article className={styles.document}>
      <header>
        <p className={styles.brand}>Mind Palace</p>
        <h1>{document.title}</h1>
        <p>Updated {documents.updated}</p>
        <p>
          Publisher: {documents.publisher.name}<br />
          <a href={`mailto:${documents.publisher.supportEmail}`}>
            {documents.publisher.supportEmail}
          </a>
        </p>
      </header>
      <nav className={styles.navigation} aria-label="Mind Palace legal documents">
        <Link href="/mind-palace/privacy" aria-current={name === "privacy" ? "page" : undefined}>
          Privacy Policy
        </Link>
        <Link href="/mind-palace/terms" aria-current={name === "terms" ? "page" : undefined}>
          Terms of Use
        </Link>
        <Link href="/mind-palace/support">Support</Link>
      </nav>
      {document.sections.map(section => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.body}</p>
        </section>
      ))}
      {name === "terms" && (
        <p><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
          Apple Standard EULA
        </a></p>
      )}
    </article>
  );
}
