import type { Metadata } from "next";
import { scriptFont, serifFont } from "@/lib/fonts";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : 'https://thiepcuoi.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Thiệp Cưới Mai Phương & Quốc Đại",
  description: "Thiệp cưới trực tuyến - Khúc Mai Phương & Vũ Quốc Đại - Chủ Nhật 10.01.2027",
  openGraph: {
    title: "Thiệp Cưới Mai Phương & Quốc Đại",
    description: "Thiệp cưới trực tuyến - Khúc Mai Phương & Vũ Quốc Đại - Chủ Nhật 10.01.2027",
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: "/images/og-mai-phuong-quoc-dai.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Thiệp Cưới Mai Phương & Quốc Đại",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thiệp Cưới Mai Phương & Quốc Đại",
    description: "Thiệp cưới trực tuyến - Khúc Mai Phương & Vũ Quốc Đại - Chủ Nhật 10.01.2027",
    images: ["/images/og-mai-phuong-quoc-dai.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${scriptFont.variable} ${serifFont.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Imperial+Script&family=Luxurious+Script&family=Pinyon+Script&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window === 'undefined') return;

                // Force manual scroll restoration & scroll to top immediately on page load / reload
                try {
                  if ('scrollRestoration' in history) {
                    history.scrollRestoration = 'manual';
                  }
                  window.scrollTo(0, 0);
                  if (document.documentElement) document.documentElement.scrollTop = 0;
                  if (document.body) document.body.scrollTop = 0;
                } catch (e) {}

                window.addEventListener('beforeunload', function() {
                  try {
                    window.scrollTo(0, 0);
                  } catch (e) {}
                });

                // Suppress browser extension hydration mismatch errors (e.g. Bitdefender bis_skin_checked)
                const origError = console.error;
                console.error = function(...args) {
                  for (let i = 0; i < args.length; i++) {
                    const arg = args[i];
                    if (typeof arg === 'string' && (arg.indexOf('bis_skin_checked') !== -1 || arg.indexOf('bis_frame_id') !== -1 || arg.indexOf('bis_register') !== -1)) {
                      return;
                    }
                  }
                  origError.apply(console, args);
                };

                // Observer to strip extension attributes
                if (typeof MutationObserver !== 'undefined') {
                  const observer = new MutationObserver(function(mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                      var m = mutations[i];
                      if (m.type === 'attributes' && m.attributeName && m.attributeName.indexOf('bis_') === 0) {
                        m.target.removeAttribute(m.attributeName);
                      }
                    }
                  });
                  if (document.documentElement) {
                    observer.observe(document.documentElement, { attributes: true, subtree: true });
                  }
                }
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-[#FEDBE7] text-[#9D2B4C]">
        {children}
      </body>
    </html>
  );
}
