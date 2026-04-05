"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

const FEATURES = [
  {
    icon: "📡",
    title: "Real-Time Monitoring",
    description:
      "See every agent invocation, latency spike, and failure the moment it happens — across all providers and frameworks.",
  },
  {
    icon: "💸",
    title: "Cost Intelligence",
    description:
      "Break down token spend by agent, team, and workflow. Set budgets, get alerts, and stop surprise bills before they land.",
  },
  {
    icon: "🔍",
    title: "Full Audit Trail",
    description:
      "Every prompt, every tool call, every model response — stored, searchable, and exportable. Compliance-ready from day one.",
  },
  {
    icon: "⚡",
    title: "Performance Benchmarks",
    description:
      "Compare models head-to-head on your actual workloads. Know exactly which agent configuration delivers the best ROI.",
  },
  {
    icon: "🛡️",
    title: "Policy Enforcement",
    description:
      "Define guardrails once. AgentWatch enforces PII redaction, content filters, and rate limits across your entire fleet.",
  },
  {
    icon: "🔗",
    title: "Works with Everything",
    description:
      "OpenAI, Anthropic, Gemini, LangChain, CrewAI, AutoGen — one SDK, one dashboard, zero vendor lock-in.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Install the SDK",
    description:
      "Add one npm package to your existing agents. No rewrites, no new infrastructure. Works in minutes.",
  },
  {
    step: "02",
    title: "Connect your stack",
    description:
      "Link your LLM providers, vector stores, and orchestration frameworks via our integrations hub.",
  },
  {
    step: "03",
    title: "Set your policies",
    description:
      "Define cost budgets, compliance rules, and performance thresholds. AgentWatch handles the rest.",
  },
  {
    step: "04",
    title: "Ship with confidence",
    description:
      "Deploy knowing you have full visibility. Your team gets alerts, reports, and actionable insights automatically.",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "For individuals exploring AI agents.",
    features: [
      "Up to 3 agents",
      "7-day log retention",
      "Basic cost dashboard",
      "Community support",
    ],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$79",
    period: "per month",
    description: "For teams building production-grade agents.",
    features: [
      "Up to 25 agents",
      "90-day log retention",
      "Full audit trail",
      "Policy enforcement",
      "Slack & PagerDuty alerts",
      "Priority support",
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For organizations at scale.",
    features: [
      "Unlimited agents",
      "1-year+ retention",
      "SOC 2 Type II",
      "SSO / SAML",
      "Custom policies & roles",
      "Dedicated SLA",
    ],
    cta: "Talk to sales",
    highlighted: false,
  },
];

// Cost calculator data
const MODELS = [
  { name: "GPT-4o", inputPer1k: 0.005, outputPer1k: 0.015 },
  { name: "Claude 3.5 Sonnet", inputPer1k: 0.003, outputPer1k: 0.015 },
  { name: "Gemini 1.5 Pro", inputPer1k: 0.00125, outputPer1k: 0.005 },
  { name: "GPT-4o mini", inputPer1k: 0.00015, outputPer1k: 0.0006 },
];

export default function Home() {
  const [agentCount, setAgentCount] = useState(10);
  const [callsPerDay, setCallsPerDay] = useState(500);
  const [avgInputTokens, setAvgInputTokens] = useState(800);
  const [avgOutputTokens, setAvgOutputTokens] = useState(400);

  const calculateCost = (model: (typeof MODELS)[0]) => {
    const dailyCalls = agentCount * callsPerDay;
    const inputCost = (dailyCalls * avgInputTokens * model.inputPer1k) / 1000;
    const outputCost =
      (dailyCalls * avgOutputTokens * model.outputPer1k) / 1000;
    const daily = inputCost + outputCost;
    const monthly = daily * 30;
    return { daily, monthly };
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">A</span>
            </div>
            <span className="font-semibold text-slate-900">AgentWatch</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#pricing"
              className="hidden md:inline text-sm text-slate-600 hover:text-slate-900 transition-colors"
            >
              Sign in
            </a>
            <a
              href="#pricing"
              className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Get started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 text-xs font-medium px-3 py-1.5 rounded-full mb-8">
            <span className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-pulse" />
            Now monitoring 50,000+ agents across 1,200 teams
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.05]">
            Your agents are running.{" "}
            <span className="text-violet-600">Do you know what they&apos;re doing?</span>
          </h1>
          <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            AgentWatch gives engineering and ops teams full visibility into
            every AI agent — real-time performance, cost tracking, audit logs,
            and policy enforcement. In one dashboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#calculator"
              className="bg-violet-600 hover:bg-violet-700 text-white font-medium px-6 py-3 rounded-lg transition-colors text-sm"
            >
              Calculate your AI spend →
            </a>
            <a
              href="#features"
              className="border border-slate-200 hover:border-slate-300 text-slate-700 font-medium px-6 py-3 rounded-lg transition-colors text-sm"
            >
              See the dashboard
            </a>
          </div>
        </div>

        {/* Dashboard mockup */}
        <div className="max-w-5xl mx-auto mt-16 bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-xl">
          <div className="bg-white border-b border-slate-100 px-6 py-3 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-slate-200" />
            <div className="w-3 h-3 rounded-full bg-slate-200" />
            <div className="w-3 h-3 rounded-full bg-slate-200" />
            <div className="ml-4 text-xs text-slate-400">
              app.agentwatch.io/dashboard
            </div>
          </div>
          <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Active Agents", value: "47", trend: "+3", up: true },
              { label: "Calls Today", value: "84.2k", trend: "+12%", up: true },
              {
                label: "Avg Latency",
                value: "1.4s",
                trend: "-0.3s",
                up: true,
              },
              {
                label: "Daily Spend",
                value: "$312",
                trend: "+$18",
                up: false,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-xl p-4 border border-slate-100"
              >
                <div className="text-xs text-slate-500 mb-1">{stat.label}</div>
                <div className="text-2xl font-bold text-slate-900">
                  {stat.value}
                </div>
                <div
                  className={`text-xs mt-1 ${stat.up ? "text-emerald-600" : "text-amber-600"}`}
                >
                  {stat.trend} vs yesterday
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 pb-6">
            <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-50 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">
                  Recent Agent Activity
                </span>
                <span className="text-xs text-slate-400">Live</span>
              </div>
              <div className="divide-y divide-slate-50">
                {[
                  {
                    agent: "support-triage-v2",
                    action: "classify_ticket",
                    model: "gpt-4o",
                    tokens: "1.2k",
                    ms: 820,
                    status: "ok",
                  },
                  {
                    agent: "invoice-extractor",
                    action: "parse_pdf",
                    model: "claude-3.5",
                    tokens: "3.4k",
                    ms: 1340,
                    status: "ok",
                  },
                  {
                    agent: "deal-scorer",
                    action: "score_lead",
                    model: "gpt-4o-mini",
                    tokens: "0.8k",
                    ms: 210,
                    status: "ok",
                  },
                  {
                    agent: "doc-summarizer",
                    action: "summarize",
                    model: "gemini-1.5",
                    tokens: "8.1k",
                    ms: 2100,
                    status: "slow",
                  },
                ].map((row, i) => (
                  <div
                    key={i}
                    className="px-4 py-3 flex items-center gap-4 text-xs"
                  >
                    <div
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${row.status === "ok" ? "bg-emerald-400" : "bg-amber-400"}`}
                    />
                    <span className="font-mono text-slate-700 w-36 truncate">
                      {row.agent}
                    </span>
                    <span className="text-slate-400 hidden md:block w-28">
                      {row.action}
                    </span>
                    <span className="text-slate-500 hidden md:block w-24">
                      {row.model}
                    </span>
                    <span className="text-slate-400 hidden md:block">
                      {row.tokens} tok
                    </span>
                    <span className="text-slate-400 ml-auto">{row.ms}ms</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Everything you need to run agents in production
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Built for the teams deploying real AI agents — not toy demos.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-violet-100 hover:shadow-sm transition-all"
              >
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {f.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Set up in under 10 minutes
            </h2>
            <p className="text-lg text-slate-500">
              No infrastructure changes. No rewrites. Just add the SDK and go.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {STEPS.map((s, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-violet-50 rounded-xl flex items-center justify-center">
                  <span className="text-violet-600 font-bold text-sm">
                    {s.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">
                    {s.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Code snippet */}
          <div className="mt-12 bg-slate-900 rounded-2xl p-6 font-mono text-sm">
            <div className="text-slate-400 mb-1">
              # Install the AgentWatch SDK
            </div>
            <div className="text-white mb-4">npm install @agentwatch/sdk</div>
            <div className="text-slate-400 mb-1"># Wrap your agent</div>
            <div className="text-violet-300">
              import {"{"} watch {"}"} from &apos;@agentwatch/sdk&apos;
            </div>
            <div className="text-white">
              const agent = watch(yourExistingAgent, {"{"}
            </div>
            <div className="text-white pl-4">
              name: &apos;support-triage-v2&apos;,
            </div>
            <div className="text-white pl-4">
              team: &apos;customer-success&apos;,
            </div>
            <div className="text-white pl-4">budget: {"{"} daily: 50 {"}"}</div>
            <div className="text-white">{"}"});</div>
          </div>
        </div>
      </section>

      {/* Cost Calculator */}
      <section id="calculator" className="py-24 px-6 bg-violet-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Calculate your AI agent spend
            </h2>
            <p className="text-slate-500 text-lg">
              See exactly what your agents cost — and where AgentWatch pays for
              itself.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Number of agents
                </label>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={agentCount}
                  onChange={(e) => setAgentCount(Number(e.target.value))}
                  className="w-full accent-violet-600"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>1</span>
                  <span className="font-semibold text-violet-600 text-sm">
                    {agentCount} agents
                  </span>
                  <span>100</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Calls per agent per day
                </label>
                <input
                  type="range"
                  min="10"
                  max="5000"
                  step="10"
                  value={callsPerDay}
                  onChange={(e) => setCallsPerDay(Number(e.target.value))}
                  className="w-full accent-violet-600"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>10</span>
                  <span className="font-semibold text-violet-600 text-sm">
                    {callsPerDay.toLocaleString()} calls/day
                  </span>
                  <span>5,000</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Avg input tokens per call
                </label>
                <input
                  type="range"
                  min="100"
                  max="8000"
                  step="100"
                  value={avgInputTokens}
                  onChange={(e) => setAvgInputTokens(Number(e.target.value))}
                  className="w-full accent-violet-600"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>100</span>
                  <span className="font-semibold text-violet-600 text-sm">
                    {avgInputTokens.toLocaleString()} tokens
                  </span>
                  <span>8,000</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Avg output tokens per call
                </label>
                <input
                  type="range"
                  min="50"
                  max="4000"
                  step="50"
                  value={avgOutputTokens}
                  onChange={(e) => setAvgOutputTokens(Number(e.target.value))}
                  className="w-full accent-violet-600"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>50</span>
                  <span className="font-semibold text-violet-600 text-sm">
                    {avgOutputTokens.toLocaleString()} tokens
                  </span>
                  <span>4,000</span>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-8">
              <h3 className="text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wide">
                Estimated monthly spend by model
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {MODELS.map((m) => {
                  const { daily, monthly } = calculateCost(m);
                  return (
                    <div
                      key={m.name}
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-xl"
                    >
                      <div>
                        <div className="font-medium text-slate-800 text-sm">
                          {m.name}
                        </div>
                        <div className="text-xs text-slate-400">
                          ${daily.toFixed(2)}/day
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-slate-900">
                          ${monthly.toLocaleString("en", { maximumFractionDigits: 0 })}
                        </div>
                        <div className="text-xs text-slate-400">per month</div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-slate-400 mt-4 text-center">
                AgentWatch typically helps teams reduce AI spend by 15–30% through
                model optimization recommendations and waste detection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-slate-500">
              Start free. Scale as your agent fleet grows.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 border ${
                  plan.highlighted
                    ? "bg-violet-600 border-violet-600 text-white shadow-xl shadow-violet-200"
                    : "bg-white border-slate-200"
                }`}
              >
                <div
                  className={`text-sm font-semibold mb-1 ${plan.highlighted ? "text-violet-200" : "text-slate-500"}`}
                >
                  {plan.name}
                </div>
                <div className="mb-1">
                  <span
                    className={`text-4xl font-bold ${plan.highlighted ? "text-white" : "text-slate-900"}`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ml-2 ${plan.highlighted ? "text-violet-200" : "text-slate-400"}`}
                  >
                    {plan.period}
                  </span>
                </div>
                <p
                  className={`text-sm mb-6 ${plan.highlighted ? "text-violet-100" : "text-slate-500"}`}
                >
                  {plan.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className={`flex items-center gap-2 text-sm ${plan.highlighted ? "text-violet-100" : "text-slate-600"}`}
                    >
                      <span
                        className={`text-base ${plan.highlighted ? "text-white" : "text-violet-500"}`}
                      >
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className={`block text-center text-sm font-medium py-3 rounded-lg transition-colors ${
                    plan.highlighted
                      ? "bg-white text-violet-600 hover:bg-violet-50"
                      : "bg-slate-900 hover:bg-slate-800 text-white"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-slate-900">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Your agents are live.{" "}
            <span className="text-violet-400">Is your visibility?</span>
          </h2>
          <p className="text-slate-400 text-lg mb-10">
            Join 1,200+ teams who ship AI agents with confidence. Start free,
            no credit card required.
          </p>
          <a
            href="#"
            className="inline-block bg-violet-600 hover:bg-violet-500 text-white font-medium px-8 py-4 rounded-xl transition-colors text-sm"
          >
            Start monitoring for free →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-violet-600 rounded-md flex items-center justify-center">
              <span className="text-white text-xs font-bold">A</span>
            </div>
            <span className="text-slate-300 text-sm font-medium">
              AgentWatch
            </span>
          </div>
          <div className="text-slate-500 text-xs">
            © 2026 AgentWatch. Built by RichF Labs.
          </div>
          <div className="flex gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-slate-300 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-slate-300 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-slate-300 transition-colors">
              Status
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
