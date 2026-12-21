import React from "react";
import { Link } from "react-router-dom";

// Internal paths use the router; https/mailto links are plain anchors.
export default function SmartLink({ to, children, ...rest }: { to: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  if (to.startsWith("/")) return <Link to={to} {...rest}>{children}</Link>;
  const external = /^https:/i.test(to);
  return (
    <a href={to} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}
