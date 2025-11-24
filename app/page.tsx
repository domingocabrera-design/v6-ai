"use client";

import React, { useState } from "react";

const features = [
  {
    title: "AI car finder",
    desc: "Paste any Copart / IAA lot and V6 analyzes title status, damage, market value and risk in seconds.",
  },
  {
    title: "Bidding concierge",
    desc: "Tell V6 your budget. We calculate smart max bids and handle the live auction for you.",
  },
  {
    title: "Shipping & paperwork",
    desc: "We coordinate transport, export docs and dealer paperwork through Empire Luxury Sales LLC.",
  },
];

const plans = [
  {
    name: "Starter",
    badge: "Best for new flippers",
    price: "$699 / month",
    detail: "Up to 3 cars per month",
  },
  {
    name: "Pro",
    badge: "Most popular",
    price: "$1,000 / month",
    detail: "Up to 5 cars per month",
    highlight: true,
  },
  {
    name: "Elite",
    badge: "For high volume buyers",
    price: "$1,500 / month",
    detail: "Up to 10 cars per month",
  },
];

export default function V6Landing() {
  const [leadName, setLeadName] = useState("");
  const [leadWhatsapp, setLeadWhatsapp] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadLink, setLeadLink] = useState("");
  const [leadBudget, setLeadBudget] = useState("");
  const [leadPlan, setLeadPlan] = useState("Pro");

  const handleLeadSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = `New V6 Lead – ${leadPlan} – ${leadName || "No name"}`;
    const body = `
New V6 AI lead:

Name: ${leadName || "-"}
WhatsApp: ${leadWhatsapp || "-"}
Email: ${leadEmail || "-"}
Preferred plan: ${leadPlan}
Budget: ${leadBudget || "-"}
Auction link: ${leadLink || "-"}

Source: v6-ai website (lead form)
`;

    const mailto = `mailto:empireluxurysales@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    if (typeof window !== "undefined") {
      window.location.href = mailto;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      {/* Top gradient glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-64 bg-gradient-to-b from-amber-500/20 via-transparent to-transparent blur-3xl" />

      {/* Nav */}
      <header className="relative z-10 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 shadow-lg shadow-amber-500/40">
              <span className="text-lg font-black tracking-tight text-slate-950">
                V6
              </span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-[0.18em] text-amber-400">
                AI BROKER
              </div>
              <div className="text-xs text-slate-400">
                Powered by Empire Luxury Sales
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#how" className="hover:text-amber-400">
              How it works
            </a>
            <a href="#lead" className="hover:text-amber-400">
              Get started
            </a>
            <a href="#pricing" className="hover:text-amber-400">
              Pricing
            </a>
            <a href="#dealers" className="hover:text-amber-400">
              For dealers
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden rounded-full border border-slate-700 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-slate-200 hover:border-amber-400 hover:text-amber-300 md:inline-flex">
              Log in
            </button>
            <a
              href="#lead"
              className="rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-lg shadow-amber-500/40"
            >
              Get early access
            </a>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-4 py-10 md:py-16">
        {/* Hero */}
        <section className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-amber-300">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live AI for Copart & IAA buyers
            </div>

            <h1 className="mt-5 text-balance text-3xl font-black tracking-tight text-slate-50 sm:text-4xl md:text-5xl">
              Let{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                V6 AI
              </span>{" "}
              find, bid & ship your next flip.
            </h1>

            <p className="mt-4 max-w-xl text-sm text-slate-300 sm:text-base">
              Paste a lot link, set your budget, and V6 runs the numbers like a
              pro broker. We analyze risk, suggest max bids, and coordinate
              shipping—so you can focus on selling.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#lead"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-xl shadow-amber-500/40"
              >
                Start with a lot link
              </a>
              <button className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200 hover:border-amber-400 hover:text-amber-300">
                Watch how it works
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-2.5 py-1 font-medium uppercase tracking-[0.18em] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                NJ dealer powered
              </span>
              <span>• Unlimited AI lot analysis in all plans</span>
            </div>
          </div>

          {/* Hero card – AI lot analyzer */}
          <div className="relative">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-amber-500/60 via-amber-400/20 to-transparent opacity-60 blur-xl" />

            <div className="relative overflow-hidden rounded-3xl border border-amber-100/10 bg-slate-900/90 p-5 shadow-[0_0_60px_rgba(0,0,0,0.7)]">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 text-[10px] font-semibold text-amber-300">
                    V6
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                      LOT ANALYZER
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Drop a Copart / IAA link
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-slate-800 px-2 py-1 text-[10px] font-medium text-emerald-300">
                  Online
                </span>
              </div>

              <div className="mt-4 space-y-3 text-xs">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-300">
                    Auction lot URL
                  </label>
                  <div className="flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-[11px] text-slate-400">
                    <span className="truncate">
                      https://www.copart.com/lot/58046565
                    </span>
                    <button className="ml-auto rounded-xl bg-amber-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-950">
                      Analyze
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-200">
                      Deal summary
                    </span>
                    <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                      Good flip
                    </span>
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-300">
                    <li>
                      • ARV (after repair value):{" "}
                      <span className="font-semibold text-amber-300">
                        $13,500
                      </span>
                    </li>
                    <li>
                      • Recommended max bid:{" "}
                      <span className="font-semibold text-amber-300">
                        $5,800
                      </span>{" "}
                      (incl. fees)
                    </li>
                    <li>
                      • Estimated profit:{" "}
                      <span className="font-semibold text-emerald-300">
                        $2,700
                      </span>{" "}
                      after transport & repairs.
                    </li>
                  </ul>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[11px]">
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-2">
                    <div className="text-slate-400">Risk</div>
                    <div className="mt-1 text-sm font-semibold text-emerald-300">
                      Low
                    </div>
                    <div className="mt-0.5 text-[10px] text-slate-500">
                      Clean title history
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-2">
                    <div className="text-slate-400">Transport</div>
                    <div className="mt-1 text-sm font-semibold text-amber-300">
                      $430
                    </div>
                    <div className="mt-0.5 text-[10px] text-slate-500">
                      PA → NJ 2-3 days
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-2">
                    <div className="text-slate-400">Demand</div>
                    <div className="mt-1 text-sm font-semibold text-amber-300">
                      High
                    </div>
                    <div className="mt-0.5 text-[10px] text-slate-500">
                      Civic / Corolla tier
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lead form section */}
        <section
          id="lead"
          className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-950/70 p-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
        >
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
              Send your first lot to V6.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Drop a Copart or IAA link, your budget and WhatsApp. We&apos;ll
              reply with AI analysis, max bid suggestions and transport
              estimate. No pressure, no spam.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
              <li>• Ideal for 3–10 cars per month buyers</li>
              <li>• We run numbers like a pro broker using Empire systems</li>
              <li>• You decide if you want to subscribe after you see the value</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-amber-500/40 bg-slate-950/80 p-4 text-xs">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">
              Lead form
            </div>
            <form className="mt-3 space-y-3" onSubmit={handleLeadSubmit}>
              <div>
                <label className="mb-1 block text-[11px] text-slate-300">
                  Name
                </label>
                <input
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 outline-none focus:border-amber-400"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="John Doe"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-[11px] text-slate-300">
                    WhatsApp
                  </label>
                  <input
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 outline-none focus:border-amber-400"
                    value={leadWhatsapp}
                    onChange={(e) => setLeadWhatsapp(e.target.value)}
                    placeholder="+1 856 555 0000"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-slate-300">
                    Email (optional)
                  </label>
                  <input
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 outline-none focus:border-amber-400"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-slate-300">
                  Copart / IAA lot URL
                </label>
                <input
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 outline-none focus:border-amber-400"
                  value={leadLink}
                  onChange={(e) => setLeadLink(e.target.value)}
                  placeholder="https://www.copart.com/lot/58046565"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-[11px] text-slate-300">
                    Budget for this car
                  </label>
                  <input
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 outline-none focus:border-amber-400"
                    value={leadBudget}
                    onChange={(e) => setLeadBudget(e.target.value)}
                    placeholder="$6,000 max all-in"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-slate-300">
                    Plan you&apos;re thinking
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 outline-none focus:border-amber-400"
                    value={leadPlan}
                    onChange={(e) => setLeadPlan(e.target.value)}
                  >
                    <option>Starter</option>
                    <option>Pro</option>
                    <option>Elite</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="mt-1 w-full rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-lg shadow-amber-500/40"
              >
                Send to V6
              </button>
              <p className="pt-1 text-[10px] text-slate-400">
                This will open your email app with all the info filled in and
                send it to empireluxurysales@gmail.com.
              </p>
            </form>
          </div>
        </section>

        {/* Features */}
        <section id="how" className="space-y-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
                Built for real flippers, not just programmers.
              </h2>
              <p className="mt-1 max-w-xl text-sm text-slate-300">
                From first-time buyers to pro dealers, V6 removes the guesswork.
                Every plan includes AI lot analysis, live auction support and
                transport coordination.
              </p>
            </div>
            <p className="text-xs text-slate-400">
              Empire Luxury Sales LLC • NJ Dealer based in Bridgeton, NJ
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-3xl border border-slate-800 bg-slate-950/60 p-4 shadow-[0_18px_45px_rgba(0,0,0,0.7)]"
              >
                <h3 className="text-sm font-semibold text-amber-300">
                  {f.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="space-y-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
                Simple subscription plans.
              </h2>
              <p className="mt-1 max-w-xl text-sm text-slate-300">
                Plans are per buyer, per month. Need more volume? After your
                plan, it&apos;s just{" "}
                <span className="font-semibold text-amber-300">$150</span> per
                extra car.
              </p>
            </div>
            <p className="text-xs text-slate-400">
              No long-term contracts. Cancel anytime.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-3xl border bg-slate-950/70 p-4 shadow-[0_18px_45px_rgba(0,0,0,0.75)] ${
                  plan.highlight
                    ? "border-amber-400/80 ring-2 ring-amber-500/60"
                    : "border-slate-800"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 right-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-950">
                    Best value
                  </div>
                )}
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  {plan.name}
                </div>
                <div className="mt-2 text-[11px] font-medium text-amber-300">
                  {plan.badge}
                </div>
                <div className="mt-3 text-lg font-bold text-slate-50">
                  {plan.price}
                </div>
                <div className="text-xs text-slate-300">{plan.detail}</div>
                <ul className="mt-3 space-y-1 text-[11px] text-slate-300">
                  <li>• Unlimited AI lot analysis</li>
                  <li>• Live bidding support</li>
                  <li>• Auction fees & transport estimates</li>
                  <li>• WhatsApp & text updates</li>
                </ul>
                <a
                  href="#lead"
                  className="mt-4 block w-full rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 px-3 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-950"
                >
                  Choose {plan.name}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Dealer CTA */}
        <section
          id="dealers"
          className="mt-4 rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-5"
        >
          <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center">
            <div>
              <h2 className="text-lg font-semibold text-slate-50">
                Are you a dealer or exporter?
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Plug V6 into your pipeline. Use our NJ dealer license or bring
                your own. White-label portals and volume pricing available.
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                <li>• Custom portals for your clients</li>
                <li>• API hooks for your CRM or WhatsApp bots</li>
                <li>• Dedicated account manager</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-amber-500/30 bg-slate-950/80 p-4 text-xs text-slate-200">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">
                Dealer Partner Form
              </div>
              <div className="mt-3 space-y-2">
                <div>
                  <label className="mb-1 block text-[11px] text-slate-400">
                    Dealer / Company name
                  </label>
                  <div className="rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-400">
                    Empire Luxury Sales LLC
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block text-[11px] text-slate-400">
                      Contact
                    </label>
                    <div className="rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-400">
                      Domingo Cabrera
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-slate-400">
                      WhatsApp
                    </label>
                    <div className="rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-400">
                      +1 (xxx) xxx-xxxx
                    </div>
                  </div>
                </div>
                <button className="mt-3 w-full rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-950">
                  Apply for dealer access
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900/80 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-[10px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} V6 AI Broker · Empire Luxury Sales LLC
            · Bridgeton, NJ
          </div>
          <div className="flex flex-wrap gap-4">
            <button className="underline-offset-2 hover:underline">
              Terms
            </button>
            <button className="underline-offset-2 hover:underline">
              Privacy
            </button>
            <button className="underline-offset-2 hover:underline">
              Support
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
