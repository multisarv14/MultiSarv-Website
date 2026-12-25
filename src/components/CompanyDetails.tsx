import React from "react";
import { ADDRESS_LINES } from "../seo";

// Legal company details, shown in the footer and on the Contact page. The text is
// fixed on purpose (not read from siteSettings). Both places have a dark background.
export default function CompanyDetails() {
  return (
    <address className="not-italic text-sm text-slate-300 leading-relaxed space-y-2 break-words">
      <p className="font-semibold text-white">MultiSarv Technologies Private Limited</p>
      <p>CIN: U62099PN2026PTC264131</p>
      <p>Registered Office: S. No. 41/2, Flat No. 202, Jagatguru Heights, Dehu, Haveli, Pune 412109, Maharashtra</p>
      <p>Office: {ADDRESS_LINES.join(", ")}</p>
      <p>Phone: <a href="tel:+919545870970" className="hover:text-cyan-400 underline whitespace-nowrap">+91 95458 70970</a></p>
      <p>Email: <a href="mailto:contact@multisarv.com" className="hover:text-cyan-400 underline">contact@multisarv.com</a></p>
      <p>Grievance Contact: Mukesh Bhandarge</p>
    </address>
  );
}
