import type { Metadata } from "next";
import Link from "next/link";
import documents from "@/content/mind-palace/legal.json";
import styles from "../legal.module.scss";

export const metadata: Metadata = {
  title: { absolute: "Mind Palace — Support" },
  description: "Help with Mind Palace notes, reminders, Premium access, purchases and privacy requests.",
  alternates: { canonical: "/mind-palace/support" },
};

export default function Page() {
  return (
    <article className={styles.document}>
      <header>
        <p className={styles.brand}>Mind Palace</p>
        <h1>How can we help?</h1>
        <p>For help with notes, reminders, Premium access or AI Boost, contact {documents.publisher.name}.</p>
        <p><a href={"mailto:" + documents.publisher.supportEmail}>{documents.publisher.supportEmail}</a></p>
      </header>
      <nav className={styles.navigation} aria-label="Mind Palace information">
        <Link href="/mind-palace/privacy">Privacy Policy</Link>
        <Link href="/mind-palace/terms">Terms of Use</Link>
        <Link href="/mind-palace/support" aria-current="page">Support</Link>
      </nav>
      <section>
        <h2>When contacting support</h2>
        <p>Include your app version, iOS version, what happened and the steps that led to it. For purchase or access issues, include the support code shown in Settings → Subscription.</p>
        <p>Do not send passwords, verification codes or private note content. If you send a screenshot, hide personal information first.</p>
      </section>
      <section>
        <h2>Notes and reminders</h2>
        <p>Notes are stored on your device. If something appears missing, contact support before deleting the app. For reminder issues, check that Mind Palace notifications and Live Activities are allowed in iPhone Settings.</p>
      </section>
      <section>
        <h2>Premium and purchases</h2>
        <p>Use Restore purchases in the app to recover eligible Premium access. Manage or cancel your subscription in your Apple Account subscription settings. If a purchased AI Boost has not appeared, contact support with your support code.</p>
      </section>
      <section>
        <h2>Privacy requests</h2>
        <p>For access to or deletion of server-side data, email the same support address with your support code. See the <Link href="/mind-palace/privacy">Privacy Policy</Link> for details about data processing and your choices.</p>
      </section>
    </article>
  );
}
