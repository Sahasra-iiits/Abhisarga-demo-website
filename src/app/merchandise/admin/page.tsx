"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ClipboardList,
  Lock,
  Settings,
  ShoppingBag,
  Vote,
} from "lucide-react";
import { DEFAULT_STORE_CONFIG, PROCESS_STATUS_LABELS } from "@/data/merchStudio";

type AdminTab = "submissions" | "voting" | "winner" | "orders" | "config";

const TABS: { id: AdminTab; label: string; icon: typeof ClipboardList }[] = [
  { id: "submissions", label: "Design Submissions", icon: ClipboardList },
  { id: "voting", label: "Voting Management", icon: Vote },
  { id: "winner", label: "Winning Design", icon: Award },
  { id: "orders", label: "Order Management", icon: ShoppingBag },
  { id: "config", label: "Store Config", icon: Settings },
];

/**
 * Organiser Merch Admin Dashboard (UI Architecture — Auth-Protected Stub).
 * Backend role-based authentication (e.g., Firebase Admin / NextAuth college SSO)
 * must be enabled before granting access to real submissions, votes, or orders.
 */
export default function MerchAdminPage() {
  const [tab, setTab] = useState<AdminTab>("submissions");

  return (
    <div className="min-h-screen bg-cinema-dark pt-28 pb-24 text-cream">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-gold/25 pb-6 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/merchandise"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold uppercase hover:text-gold-bright"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Merch Studio
            </Link>
            <h1 className="mt-2 font-display text-3xl gold-text-gradient sm:text-4xl">
              ORGANISER ADMIN STUDIO
            </h1>
            <p className="mt-1 text-xs text-cream/70">
              Current configured status:{" "}
              <span className="font-bold text-gold-bright">
                {PROCESS_STATUS_LABELS[DEFAULT_STORE_CONFIG.currentStatus]}
              </span>
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-burgundy/60 px-4 py-2 text-[11px] font-bold tracking-wider text-champagne uppercase">
            <Lock className="h-3.5 w-3.5 text-gold-bright" />
            Role-Gated Backend Required
          </div>
        </div>

        {/* Auth Notice */}
        <div className="mt-6 rounded-sm border border-dashed border-gold/50 bg-[#1e0b10] p-4 text-xs leading-relaxed text-champagne/90">
          <strong className="text-gold-bright">Security Notice:</strong> This dashboard
          displays the complete organiser workflow layout. All destructive actions
          (shortlisting, opening/closing voting, publishing the winner, updating order
          payment status, and exporting CSVs) must remain locked behind server-side
          role-based authentication once Firebase / college SSO is connected.
        </div>

        {/* Admin Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2.5 text-xs font-bold tracking-wider uppercase transition ${
                  active
                    ? "border-gold-bright bg-gold text-charcoal"
                    : "border-gold/30 bg-[#1a1012] text-champagne hover:border-gold"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        <div className="mt-6 rounded-sm border border-gold/35 bg-[#150c0e] p-6 sm:p-8">
          {tab === "submissions" && (
            <div>
              <h2 className="font-serif text-2xl font-bold text-gold-bright">
                Submission Review &amp; Shortlist Queue
              </h2>
              <p className="mt-2 text-sm text-cream/75">
                Review student uploads pulled from Google Drive / secure storage, add
                private organiser notes, and move status between{" "}
                <code className="text-champagne">Submitted</code>,{" "}
                <code className="text-champagne">Under Review</code>,{" "}
                <code className="text-champagne">Shortlisted</code>,{" "}
                <code className="text-champagne">Not Selected</code>, and{" "}
                <code className="text-champagne">Withdrawn</code>.
              </p>
              <div className="mt-6 rounded-sm border border-gold/20 bg-black/30 p-8 text-center text-xs text-cream/60">
                No real submissions connected yet. Configure{" "}
                <code>GOOGLE_DRIVE_FOLDER_ID</code> and database credentials to populate
                this queue.
              </div>
            </div>
          )}

          {tab === "voting" && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-gold-bright">
                College-Wide Voting Controls
              </h2>
              <ul className="grid gap-3 text-xs text-cream/80 sm:grid-cols-2">
                {[
                  "Open / Close Voting Window",
                  "One verified college email = 1 vote (DB unique constraint)",
                  "Toggle Live Vote Counts vs. Hidden Until Close",
                  "Audit-logged tie-breaking & freeze controls",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-sm border border-gold/25 bg-black/30 px-4 py-3"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === "winner" && (
            <div>
              <h2 className="font-serif text-2xl font-bold text-gold-bright">
                Official Winning Design Publisher
              </h2>
              <p className="mt-2 text-sm text-cream/75">
                Winners are never auto-published by a timer. Once verified by the
                organising team, upload final front/back T-shirt and hoodie mockups
                and flip the stage to <strong>WINNING DESIGN ANNOUNCED</strong>.
              </p>
            </div>
          )}

          {tab === "orders" && (
            <div>
              <h2 className="font-serif text-2xl font-bold text-gold-bright">
                Orders, Fulfilment &amp; CSV Export
              </h2>
              <p className="mt-2 text-sm text-cream/75">
                Search by order ID, filter by product/size, track production totals,
                and export confirmed paid orders to CSV once the official payment
                gateway webhook is active.
              </p>
            </div>
          )}

          {tab === "config" && (
            <div className="grid gap-4 text-xs sm:grid-cols-2">
              {[
                { label: "Google Drive Storage", val: DEFAULT_STORE_CONFIG.googleDriveConfigured ? "Connected" : "Pending Credentials" },
                { label: "Payment Gateway", val: DEFAULT_STORE_CONFIG.paymentGatewayConfigured ? "Connected" : "Pending Integration" },
                { label: "T-Shirt Price", val: DEFAULT_STORE_CONFIG.tshirtPriceInr ? `₹${DEFAULT_STORE_CONFIG.tshirtPriceInr}` : "TBA (Not Invented)" },
                { label: "Hoodie Price", val: DEFAULT_STORE_CONFIG.hoodiePriceInr ? `₹${DEFAULT_STORE_CONFIG.hoodiePriceInr}` : "TBA (Not Invented)" },
                { label: "Submission Deadline", val: DEFAULT_STORE_CONFIG.submissionDeadline ?? "TBA" },
                { label: "Voting Window", val: DEFAULT_STORE_CONFIG.votingWindow ?? "TBA" },
              ].map((row) => (
                <div key={row.label} className="flex justify-between rounded-sm border border-gold/25 bg-black/30 px-4 py-3">
                  <span className="text-cream/70">{row.label}</span>
                  <span className="font-bold text-gold-bright">{row.val}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
