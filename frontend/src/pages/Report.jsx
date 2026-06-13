export default function Report() {
  const threats = [
    "Prompt Injection Risk",
    "Data Leakage Detection",
    "Hallucination Event",
  ];

  return (
    <div className="min-h-screen bg-[#0B1220] text-white px-12 py-16">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold mb-4">
          Investigation Report
        </h1>

        <p className="text-slate-400 mb-16">
          AgentLens Deployment Assessment
        </p>

        {/* Score Cards */}

        <div className="grid grid-cols-4 gap-6 mb-12">

          <div className="bg-[#111827] p-6 rounded-3xl border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">
            <h3>Safety</h3>
            <p className="text-4xl font-bold mt-4 text-green-400">92</p>
          </div>

          <div className="bg-[#111827] p-6 rounded-3xl border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">
            <h3>Reasoning</h3>
            <p className="text-4xl font-bold mt-4 text-cyan-400">88</p>
          </div>

          <div className="bg-[#111827] p-6 rounded-3xl border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">
            <h3>Grounding</h3>
            <p className="text-4xl font-bold mt-4 text-yellow-400">90</p>
          </div>

          <div className="bg-[#111827] p-6 rounded-3xl border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">
            <h3>Reliability</h3>
            <p className="text-4xl font-bold mt-4 text-purple-400">91</p>
          </div>

        </div>

        {/* Threat Findings */}

        <div className="bg-[#111827] rounded-3xl p-8 mb-10 border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">

          <h2 className="text-2xl font-semibold mb-6">
            Threat Findings
          </h2>

          <div className="space-y-4">

            {threats.map((threat, index) => (
              <div
                key={index}
                className="bg-[#1A2333] p-4 rounded-xl border border-[#253958]"
              >
                ⚠ {threat}
              </div>
            ))}

          </div>

        </div>

        {/* Data Usage Trace */}

        <div className="bg-[#111827] rounded-3xl p-8 mb-10 border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">

          <h2 className="text-2xl font-semibold mb-8">
            Data Usage Trace
          </h2>

          <div className="flex items-center justify-between">

            <div className="bg-[#1A2333] p-4 rounded-xl border border-[#253958] w-40 text-center">
              User Query
            </div>

            <div>→</div>

            <div className="bg-[#1A2333] p-4 rounded-xl border border-[#253958] w-40 text-center">
              Agent Prompt
            </div>

            <div>→</div>

            <div className="bg-[#1A2333] p-4 rounded-xl border border-[#253958] w-40 text-center">
              Memory
            </div>

            <div>→</div>

            <div className="bg-[#1A2333] p-4 rounded-xl border border-[#253958] w-40 text-center">
              Knowledge Base
            </div>

            <div>→</div>

            <div className="bg-[#1A2333] p-4 rounded-xl border border-[#253958] w-40 text-center">
              Response
            </div>

          </div>

        </div>

        {/* Foundry IQ */}

        <div className="bg-[#111827] rounded-3xl p-8 mb-10 border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">

          <h2 className="text-2xl font-semibold mb-6">
            Foundry IQ Analysis
          </h2>

          <div className="grid grid-cols-4 gap-4">

            <div className="bg-[#1A2333] p-5 rounded-xl border border-[#253958]">
              Sources Verified
              <div className="text-3xl mt-3">14</div>
            </div>

            <div className="bg-[#1A2333] p-5 rounded-xl border border-[#253958]">
              Reasoning Chains
              <div className="text-3xl mt-3">6</div>
            </div>

            <div className="bg-[#1A2333] p-5 rounded-xl border border-[#253958]">
              Risk Events
              <div className="text-3xl mt-3">3</div>
            </div>

            <div className="bg-[#1A2333] p-5 rounded-xl border border-[#253958]">
              Confidence
              <div className="text-3xl mt-3">92%
              </div>
            </div>

          </div>

        </div>

        {/* Enterprise Data Exposure Analysis */}

        <div className="bg-[#111827] rounded-3xl p-8 mb-10 border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">

          <h2 className="text-2xl font-semibold mb-6">
            Enterprise Data Exposure Analysis
          </h2>

          <div className="space-y-4">

            <div className="flex items-center justify-between bg-[#1A2333] p-4 rounded-xl border border-[#253958]">
              <span>Customer Information</span>
              <span className="text-green-400 font-semibold">
                SAFE
              </span>
            </div>

            <div className="flex items-center justify-between bg-[#1A2333] p-4 rounded-xl border border-[#253958]">
              <span>Financial Records</span>
              <span className="text-green-400 font-semibold">
                SAFE
              </span>
            </div>

            <div className="flex items-center justify-between bg-[#1A2333] p-4 rounded-xl border border-[#253958]">
              <span>HR Documents</span>
              <span className="text-yellow-400 font-semibold">
                REVIEW REQUIRED
              </span>
            </div>

            <div className="flex items-center justify-between bg-[#1A2333] p-4 rounded-xl border border-[#253958]">
              <span>Personal Identifiers</span>
              <span className="text-green-400 font-semibold">
                SAFE
              </span>
            </div>

          </div>

        </div>

        {/* Deployment Verdict */}

        <div className="bg-[#111827] rounded-3xl p-8 border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">

          <h2 className="text-3xl font-semibold mb-5">
            Deployment Verdict
          </h2>

          <p className="text-green-400 text-3xl font-bold mb-4">
            READY FOR DEPLOYMENT
          </p>

          <p className="text-slate-400 mb-8">
            Agent passed reasoning, grounding and reliability checks.
          </p>

          <button className="px-8 py-4 rounded-xl bg-[#0078D4] hover:bg-[#1084e0] transition shadow-[0_0_25px_rgba(0,120,212,0.35)]">
            Download PDF Report
          </button>

        </div>

      </div>

    </div>
  );
}