import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SafeRouteBD - Safer Routes for Dhaka",
  description: "Find safer commuting routes in Dhaka with real-time hazard awareness and community feedback.",
  generator: "Anowar Hossen",
 
}



export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* ① hydrate er agey extension-injected attrs clean */}
        <Script id="sanitize-html-attrs" strategy="beforeInteractive">
          {`
            (function () {
              try {
                var html = document.documentElement;
                var BAD_ATTRS = ["webrcx","data-new-gr-c-s-check-loaded","data-new-gr-c-s-loaded"];
                BAD_ATTRS.forEach(function(a){ if(html.hasAttribute(a)) html.removeAttribute(a); });
              } catch (_) {}
            })();
          `}
        </Script>

        {/* ② dev console silent (HMR, Vercel analytics, etc.) */}
        <Script id="silence-dev-logs" strategy="beforeInteractive">
          {`
            (function(){
              if (typeof window === 'undefined') return;
              var patterns = [/\\[HMR\\]/i, /Vercel Web Analytics/i];
              function wrap(orig){
                return function(){
                  try{
                    var msg = Array.from(arguments).map(String).join(' ');
                    if (patterns.some(function(p){ return p.test(msg); })) return;
                  } catch(e){}
                  return orig.apply(this, arguments);
                }
              }
              if (process && process.env && process.env.NODE_ENV !== 'production') {
                console.log = wrap(console.log);
                console.info = wrap(console.info);
                console.debug = wrap(console.debug);
              }
            })();
          `}
        </Script>
      </head>

      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}

        {/* ③ analytics: prod-only to avoid dev debug noise */}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
