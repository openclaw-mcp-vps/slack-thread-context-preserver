export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For engineering teams &amp; PMs on Slack
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Save Slack thread context<br />
          <span className="text-[#58a6ff]">before it gets buried</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-10">
          ThreadVault monitors your Slack channels and automatically saves important threads to a searchable knowledge base — so critical decisions and context are never lost.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start saving threads — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card required to try.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-3">🔖</div>
            <h3 className="font-semibold text-white mb-1">Auto-capture</h3>
            <p className="text-sm text-[#8b949e]">Mark threads with a reaction or keyword and ThreadVault saves them instantly.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-3">🔍</div>
            <h3 className="font-semibold text-white mb-1">Full-text search</h3>
            <p className="text-sm text-[#8b949e]">Find any saved thread in seconds with powerful search across all your channels.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-3">🤖</div>
            <h3 className="font-semibold text-white mb-1">AI categorization</h3>
            <p className="text-sm text-[#8b949e]">Threads are automatically tagged and categorized so your knowledge base stays organized.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-medium mb-2 uppercase tracking-wide">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Connect unlimited Slack workspaces",
              "Monitor up to 20 channels",
              "Unlimited thread saves",
              "AI-powered categorization & tagging",
              "Full-text search across all threads",
              "Export to Notion or Markdown",
              "Email digest of saved threads"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does ThreadVault know which threads to save?</h3>
            <p className="text-sm text-[#8b949e]">You configure rules — react with a specific emoji (like 📌), use a keyword, or set it to auto-save threads above a reply threshold. ThreadVault watches your chosen channels and saves matching threads automatically.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is my Slack data secure?</h3>
            <p className="text-sm text-[#8b949e]">Yes. ThreadVault uses Slack's official OAuth and only requests read access to the channels you specify. Your data is encrypted at rest and never shared with third parties.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I export my saved threads?</h3>
            <p className="text-sm text-[#8b949e]">Absolutely. You can export any thread or your entire knowledge base as Markdown or push it directly to a Notion database — keeping your docs wherever your team works.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-sm text-[#8b949e]">
        © {new Date().getFullYear()} ThreadVault. All rights reserved.
      </footer>
    </main>
  );
}
