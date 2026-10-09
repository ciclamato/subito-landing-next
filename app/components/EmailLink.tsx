"use client";

import { useEffect, useState } from "react";

interface EmailLinkProps {
  address: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Mail link whose address never appears as plain text in the server HTML.
 * Proxies such as Cloudflare rewrite plain addresses ("email obfuscation"),
 * which breaks React hydration; this also keeps simple scrapers away.
 */
export default function EmailLink({ address, className, children }: EmailLinkProps) {
  const [href, setHref] = useState<string>();
  const [user, domain] = address.split("@");

  useEffect(() => setHref(`mailto:${address}`), [address]);

  return (
    <a href={href} className={className}>
      <span>
        {user}
        <span>@</span>
        {domain}
      </span>
      {children}
    </a>
  );
}
