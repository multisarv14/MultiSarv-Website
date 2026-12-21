// DRAFT legal text for /privacy and /terms. Shown until a page is published from core
// (Firestore legalPages/{privacy|terms}). NOT LEGAL ADVICE: the owner's CA/lawyer must
// review and approve both texts before launch (see W22). Keep the name "MultiSarv" only.
export type LegalSlug = "privacy" | "terms";

export interface LegalDoc {
  title: string;
  contentHtml: string;
  lastUpdated: string;
  isDraft: boolean;
}

const CONTACT = "contact@multisarv.com";

const PRIVACY_HTML = `
<p>This Privacy Policy explains how MultiSarv ("we", "us") handles personal data collected through multisarv.com. It is written in the spirit of India's Digital Personal Data Protection Act, 2023.</p>

<h2>1. What we collect</h2>
<p>We collect only what you choose to send us or what your browser shares when you visit:</p>
<ul>
<li><strong>Name</strong> and <strong>email address</strong>, when you use the contact form.</li>
<li><strong>Phone number</strong>, if you give it to us in a message or by email.</li>
<li><strong>Message</strong>: whatever you write to us.</li>
<li><strong>Analytics data</strong>: pages visited, device and browser type and approximate location, collected only if you accept analytics cookies.</li>
</ul>

<h2>2. Why we collect it</h2>
<ul>
<li>To read and reply to your enquiry.</li>
<li>To understand how the website is used, and to improve it (analytics, only with your consent).</li>
<li>To keep the website secure and to meet legal obligations.</li>
</ul>
<p>We do not sell your personal data.</p>

<h2>3. Consent</h2>
<p>We process the details you submit through our forms on the basis of your consent. You can withdraw consent at any time (see section 7). Analytics cookies are used only after you accept them.</p>

<h2>4. How long we keep it</h2>
<p>We keep your personal data only for as long as needed for the purpose it was collected for, or as the law requires. After that it is deleted or made anonymous.</p>

<h2>5. Who handles your data</h2>
<p>We use Google Firebase (hosting, database and sign-in) and, if you consent, Google Analytics to run the website. These providers process data on our behalf. We share personal data with others only where the law requires it.</p>

<h2>6. Security</h2>
<p>Form messages are stored in access-controlled systems and are visible only to authorised MultiSarv staff. No online system is completely secure, but we take reasonable steps to protect your data.</p>

<h2>7. Your rights</h2>
<p>You may ask us to:</p>
<ul>
<li>give you access to the personal data we hold about you;</li>
<li>correct data that is wrong or incomplete;</li>
<li>delete your data;</li>
<li>withdraw your consent;</li>
<li>nominate another person to exercise these rights on your behalf if you are unable to.</li>
</ul>
<p>Write to us at the address in section 9 and we will respond within a reasonable time.</p>

<h2>8. Children</h2>
<p>This website is not meant for children. Please do not send us personal data of anyone under 18.</p>

<h2>9. Contact and grievances</h2>
<p>For any privacy question, request or complaint, email <a href="mailto:${CONTACT}">${CONTACT}</a> or write to the office address shown in the website footer. If you are not satisfied with our reply, you may approach the Data Protection Board of India as provided by law.</p>

<h2>10. Changes</h2>
<p>We may update this policy. The "Last updated" date at the top shows the latest version.</p>
`;

const TERMS_HTML = `
<p>These Terms of Use apply to your use of multisarv.com, operated by MultiSarv. By using the website you agree to them. If you do not agree, please do not use the website.</p>

<h2>1. About the website</h2>
<p>The website gives general information about MultiSarv and lets you contact us. Nothing on it is an offer or a binding quotation.</p>

<h2>2. Using the website</h2>
<p>You agree to:</p>
<ul>
<li>give accurate information when you contact us;</li>
<li>use the website lawfully;</li>
<li>not attempt to gain unauthorised access, disrupt the website, or introduce malware;</li>
<li>not copy or scrape the website in a way that harms it or breaks the law.</li>
</ul>

<h2>3. Intellectual property</h2>
<p>The content, design, logo and name of MultiSarv belong to MultiSarv unless stated otherwise. You may not reuse them without written permission.</p>

<h2>4. Your messages</h2>
<p>Information you send us is handled as described in our <a href="/privacy">Privacy Policy</a>.</p>

<h2>5. Third-party links and services</h2>
<p>The website may link to or rely on third-party services. We are not responsible for their content or availability.</p>

<h2>6. Disclaimer</h2>
<p>The website is provided "as is". We try to keep it accurate and available but do not promise that it will be error-free or uninterrupted.</p>

<h2>7. Limitation of liability</h2>
<p>To the extent allowed by law, MultiSarv is not liable for indirect or consequential loss arising from use of the website.</p>

<h2>8. Changes</h2>
<p>We may change these terms or the website at any time. The "Last updated" date shows the latest version.</p>

<h2>9. Governing law</h2>
<p>These terms are governed by the laws of India. Courts at Pune, Maharashtra have jurisdiction, subject to applicable law.</p>

<h2>10. Contact</h2>
<p>Questions about these terms: <a href="mailto:${CONTACT}">${CONTACT}</a>.</p>
`;

export const DEFAULT_LEGAL: Record<LegalSlug, LegalDoc> = {
  privacy: { title: "Privacy Policy", contentHtml: PRIVACY_HTML, lastUpdated: "21 December 2026", isDraft: true },
  terms: { title: "Terms of Use", contentHtml: TERMS_HTML, lastUpdated: "21 December 2026", isDraft: true },
};
