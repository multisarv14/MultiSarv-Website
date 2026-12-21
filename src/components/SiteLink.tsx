import React from "react";
import { Link } from "react-router-dom";
import { isExternal, safeUrl } from "../hooks/useSiteContent";

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string };

// Link for admin-managed destinations: internal paths use the router, http(s)/mailto/tel
// open as normal links, and anything else (for example javascript:) renders as plain text.
export default function SiteLink({ to, children, ...rest }: Props) {
  const url = safeUrl(to);
  if (!url) return <span className={rest.className}>{children}</span>;
  if (isExternal(url)) {
    return <a href={url} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
  }
  if (/^(mailto:|tel:)/i.test(url)) return <a href={url} {...rest}>{children}</a>;
  return <Link to={url} {...rest}>{children}</Link>;
}
