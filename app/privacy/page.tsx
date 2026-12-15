import type { Metadata } from "next";
import { PolicyPage } from "../_components/policy-page";

export const metadata: Metadata = {
  title: "Privacy Policy | Giftly",
  description: "How Giftly handles account information, referrals, analytics and advertising data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      updated="2026-12-15"
      relatedTitle="Terms of Service"
      relatedHref="/terms"
    >
      <p>
        This policy explains how Giftly handles information when you browse
        Giftly.site, use the Gift Finder, or take part in the referral program.
      </p>

      <section>
        <h2>Accounts, guest sessions and gift suggestions</h2>
        <p>
          Giftly uses Supabase to manage authentication and store service data.
          If you register, Supabase processes your email address and password to
          create and secure your account. Your email address is also used for
          verification and password resets. If you use Continue as Guest,
          Supabase creates a guest user ID and session without asking for an
          email address or password. Public gift guides are available without
          signing in.
        </p>
        <p>
          If you choose Google sign-in, Google and Supabase process the basic
          account information needed to authenticate you, such as your email
          address, account identifier, name and profile information provided by
          Google. Giftly does not receive your Google password or request access
          to Gmail or Google Drive. See{" "}
          <a href="https://policies.google.com/privacy">Google’s Privacy Policy</a>.
        </p>
        <p>
          Giftly uses the gift preferences you select, such as the recipient’s
          age range, interests, occasion and budget, to help find and rank gift
          suggestions.
        </p>
      </section>

      <section>
        <h2>Referrals and browser storage</h2>
        <p>
          Giftly uses referral codes to attribute sign-ups. It records referral
          counts and reward claims to track participation. Your browser’s local
          storage can hold a referral code until it is associated with a
          registered account. Supabase also uses local storage to keep you
          signed in.
        </p>
      </section>

      <section>
        <h2>Hosting and analytics</h2>
        <p>
          Vercel hosts Giftly and processes web requests to deliver the site.
          Giftly uses Vercel Web Analytics to understand visits and how people
          find the site. Analytics can include page views, referring sites,
          browser and device information, and approximate location.{" "}
          <a href="https://vercel.com/docs/analytics/privacy-policy">
            How Vercel Web Analytics handles data
          </a>
        </p>
      </section>

      <section>
        <h2>Advertising and external sites</h2>
        <p>
          If Giftly enables Google AdSense, your browser may share information
          such as the page URL, IP address and browser or device identifiers with
          Google and its advertising partners. These providers may place or read
          cookies or use web beacons and similar technologies to serve ads,
          measure their performance, prevent fraud and, where permitted based on
          your settings and choices, personalize ads.
        </p>
        <p>
          See{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            how Google uses data from partner sites
          </a>{" "}
          and manage Google ad personalization in{" "}
          <a href="https://myadcenter.google.com/">My Ad Center</a>.
        </p>
        <p>
          When you follow a link to a retailer or another external site, that
          site applies its own privacy policy. Retailers and affiliate networks
          may use tracking to attribute a visit or purchase to Giftly.
        </p>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>
          You can sign out and manage cookies or clear site data in your browser.
          Clearing site data can sign you out, remove a pending referral code or
          end access to a guest session. If Giftly displays advertising consent
          controls, you can use them to manage your advertising choices.
        </p>
      </section>
    </PolicyPage>
  );
}
