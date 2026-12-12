"use client";

import Script from "next/script";

export default function TawkChat() {
  const propertyId =
    process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID || "6b1d9136c5444043ead1385f";
  const widgetId = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID || "1k9lnuffa";

  return (
    <Script
      id="tawk-to-chat"
      strategy="afterInteractive"
      src={`https://embed.tawk.to/${propertyId}/${widgetId}`}
      crossOrigin="anonymous"
    />
  );
}