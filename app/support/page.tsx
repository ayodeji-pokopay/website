import type { Metadata } from "next";
import Link from "next/link";
import {
  Mail, LayoutDashboard, ShieldAlert, Wifi, Receipt, Landmark, KeyRound, Scale, UserX,
} from "lucide-react";
import { PageShell, FeatureRow, BottomCTA } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Get help with Pokopay: terminals, transactions, settlements, account access and disputes. Contact our support team and we'll come back within one working day.",
};

export default function Support() {
  return (
    <PageShell
      eyebrow="Support"
      title="We're here to help."
      lede="Help for merchants, cashiers and partners using Pokopay terminals, the dashboard and the mobile app. We reply to every request within one working day."
    >
      {/* Contact channels */}
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <ChannelCard
          icon={<LayoutDashboard className="h-3.5 w-3.5" />}
          label="In-app support"
          body={
            <>
              Signed-in merchants get the fastest answer from{" "}
              <a href="https://dashboard.pokopayng.com" className="text-[color:var(--color-brand)] hover:underline">
                the dashboard
              </a>. Your account and terminal details are attached automatically.
            </>
          }
        />
        <ChannelCard
          icon={<Mail className="h-3.5 w-3.5" />}
          label="Email"
          body={
            <>
              <a href="mailto:hello@pokopayng.com?subject=Support%20request" className="text-[color:var(--color-brand)] hover:underline">
                hello@pokopayng.com
              </a>
              <br />
              For anything, including if you can&apos;t sign in.
            </>
          }
        />
        <ChannelCard
          icon={<ShieldAlert className="h-3.5 w-3.5" />}
          label="Security & privacy"
          body={
            <>
              <a href="mailto:privacy@pokopayng.com" className="text-[color:var(--color-brand)] hover:underline">
                privacy@pokopayng.com
              </a>
              <br />
              Suspected fraud, data requests or a lost device.
            </>
          }
        />
      </div>

      {/* What to include */}
      <div className="mt-16 rounded-2xl border border-[color:var(--color-line)] p-6 sm:p-8">
        <h2 className="font-serif text-2xl tracking-tight">Help us help you faster</h2>
        <p className="mt-2 text-sm text-[color:var(--color-ink-soft)] max-w-2xl">
          When you write in about a specific transaction or terminal, please include:
        </p>
        <ul className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-[color:var(--color-ink-soft)] list-disc pl-5">
          <li>Your business name and Merchant ID (MID)</li>
          <li>The Terminal ID (TID) or serial number</li>
          <li>Date, time and amount of the transaction</li>
          <li>The RRN or reference from the receipt</li>
          <li>The response message shown on the terminal or app</li>
          <li>The last 4 digits of the card, if relevant</li>
        </ul>
        <p className="mt-4 text-sm font-medium">
          Never send a full card number, PIN, password or one-time code. Pokopay staff will never ask for them.
        </p>
      </div>

      {/* Common topics */}
      <h2 className="mt-20 font-serif text-3xl tracking-tight">Common questions</h2>
      <div className="grid gap-12 md:grid-cols-2 mt-8">
        <FeatureRow
          icon={<Wifi className="h-5 w-5" />}
          title="My terminal won't connect or process cards"
          copy="Check the SIM or Wi-Fi signal, restart the terminal, and confirm the date and time are correct. If it still fails, send us the TID and the error message shown on screen."
        />
        <FeatureRow
          icon={<Receipt className="h-5 w-5" />}
          title="A customer was debited but the transaction failed"
          copy="Failed transactions are normally reversed to the cardholder automatically by their bank. If the customer is still debited, send us the RRN, amount and time and we'll trace it with the acquirer."
        />
        <FeatureRow
          icon={<Landmark className="h-5 w-5" />}
          title="My settlement hasn't arrived"
          copy="Check the settlement report in the dashboard for the expected date and amount. Bank holidays and weekends can shift payouts. If it's overdue, email us your MID and the settlement date."
        />
        <FeatureRow
          icon={<KeyRound className="h-5 w-5" />}
          title="I can't sign in"
          copy="Use 'Forgot password' on the sign-in screen. Staff accounts are managed by your business owner or manager, so ask them to re-send your invite or reset your role. Still locked out? Email us from your registered address."
        />
        <FeatureRow
          icon={<Scale className="h-5 w-5" />}
          title="I received a dispute or chargeback"
          copy="Respond before the deadline in the notice. Keep the signed receipt, the order details and any proof of delivery. Our team can help you put the evidence together."
        />
        <FeatureRow
          icon={<UserX className="h-5 w-5" />}
          title="How do I delete my account or data?"
          copy={
            <>
              Email <a href="mailto:privacy@pokopayng.com" className="text-[color:var(--color-brand)] hover:underline">privacy@pokopayng.com</a>{" "}
              from your registered address. We&apos;ll verify your identity and delete your account. Records we must keep by law, such as transaction history, are retained only as long as required. See our{" "}
              <Link href="/legal/privacy" className="text-[color:var(--color-brand)] hover:underline">privacy policy</Link>.
            </>
          }
        />
      </div>

      <BottomCTA
        title="Didn't find your answer? Send us a note."
        primary={{ href: "/contact", label: "Contact support" }}
        secondary={{ href: "/legal/privacy", label: "Privacy policy" }}
      />
    </PageShell>
  );
}

function ChannelCard({ icon, label, body }: { icon: React.ReactNode; label: string; body: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-[color:var(--color-surface)] border border-[color:var(--color-line)] p-5">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[color:var(--color-brand)] font-semibold">
        {icon} {label}
      </div>
      <p className="mt-2 text-sm text-[color:var(--color-ink-soft)]">{body}</p>
    </div>
  );
}
