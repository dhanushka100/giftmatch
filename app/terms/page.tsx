import type { Metadata } from "next";
import { PolicyPage } from "../_components/policy-page";

export const metadata: Metadata = {
  title: "Terms of Service | Giftly",
  description: "Terms for using Giftly’s guides, Gift Finder, accounts and referral rewards.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms of Service"
      relatedTitle="Privacy Policy"
      relatedHref="/privacy"
    >
      <p>
        These terms apply when you use Giftly.site, including its gift guides,
        Gift Finder and referral features.
      </p>

      <section>
        <h2>Accounts and acceptable use</h2>
        <p>
          You can read public guides without an account and use the Gift Finder
          as a guest. A registered account is required to access the referral
          program. Use an email address you control, keep your sign-in details
          private and use only accounts you are authorized to access.
        </p>
        <p>
          Use Giftly lawfully. Do not send spam, impersonate other people, create
          fake accounts, manipulate referrals, attempt unauthorized access or
          interfere with the service.
        </p>
      </section>

      <section>
        <h2>Gift suggestions and retailer purchases</h2>
        <p>
          Giftly provides ideas and recommendations to help you choose a gift.
          Prices, stock, delivery estimates and product information can change.
          Check the retailer’s current listing, product suitability and purchase
          terms before ordering.
        </p>
        <p>
          Purchases take place with the retailer. The retailer’s terms apply to
          payment, delivery, returns and warranties. Some Giftly links are
          affiliate links, and Giftly may earn a commission on qualifying
          purchases.
        </p>
      </section>

      <section>
        <h2>Referral rewards</h2>
        <p>
          Share your Giftly referral link only with people who want to receive it. Do not use Pinterest to distribute Giftly referral links, send unsolicited messages, or post repetitive promotional links.
          Your account shows the referral count Giftly has recorded and the
          reward milestones available to claim. A milestone becomes eligible to
          claim once the required number of referrals is recorded for your
          account. Fake or automated sign-ups must not be used to reach a reward.
        </p>
      </section>

      <section>
        <h2>Site and terms updates</h2>
        <p>
          Giftly may update its guides, features and these terms. The date at the
          top of this page identifies the latest version. Any consumer rights
          that apply by law continue to apply.
        </p>
      </section>
    </PolicyPage>
  );
}
