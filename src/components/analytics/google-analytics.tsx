import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-8FHW1T6F9F";

export function GoogleAnalytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}', {
            linker: {
              domains: [
                'mogador-aqua-fun.hotelrunner.com',
                'grand-mogador-sea-view-spa-1.hotelrunner.com',
                'grand-mogador-menara.hotelrunner.com',
                'grand-mogador-agdal.hotelrunner.com',
                'mogador-menzah.hotelrunner.com'
              ]
            },
            send_page_view: true
          });
        `}
      </Script>
    </>
  );
}
