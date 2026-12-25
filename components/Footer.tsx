"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { footerNav } from "@/content/site";
import { pageDefaults } from "@/lib/content/defaults";
import { EditableText } from "./editor/EditableText";
import { Logo } from "./Logo";

export function Footer({ fields = pageDefaults }: { fields?: Record<string, string> }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <footer className="bg-near-black text-ivory">
      <div className="site-wrap-wide grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo inverted />
          <EditableText as="p" className="mt-5 max-w-sm text-stone" field="site.tagline" fallback={fields["site.tagline"]} />
          <EditableText
            as="p"
            className="mt-2 text-sm tracking-[0.16em] uppercase text-bronze"
            field="site.supporting"
            fallback={fields["site.supporting"]}
          />
        </div>
        <div>
          <p className="label">Navigate</p>
          <ul className="mt-4 space-y-2">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-stone hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label">Laboratory</p>
          <EditableText as="p" className="mt-4 text-stone" field="site.footerNote" fallback={fields["site.footerNote"]} />
          <Link href="/contact" className="btn btn-line mt-5 text-ivory">
            Connect With Project Olmec →
          </Link>
        </div>
      </div>
      <div className="site-wrap-wide flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-stone md:flex-row md:items-center md:justify-between">
        <EditableText as="p" field="site.copyright" fallback={fields["site.copyright"]} />
        <div className="flex gap-5">
          <Link href="/privacy" className="hover:text-ivory">
            Privacy policy
          </Link>
          <Link href="/terms" className="hover:text-ivory">
            Terms of use
          </Link>
          <Link href="/credits" className="hover:text-ivory">
            Image credits
          </Link>
        </div>
      </div>
    </footer>
  );
}
