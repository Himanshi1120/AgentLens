import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0B1220] text-white">

      <div className="max-w-6xl mx-auto px-8 py-12">

        {/* Header */}

        <div className="mb-16">

          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
            AI Governance Platform
          </p>

          <h1 className="text-5xl font-bold tracking-tight mt-3">
            AgentLens
          </h1>

          <p className="text-slate-400 mt-4 text-lg">
            Investigate AI systems before deployment.
          </p>

        </div>

        {/* Dashboard */}

        <div className="grid grid-cols-12 gap-5">

          {/* Risk Signals */}

          <div
            className="
            col-span-3
            bg-[#111827]
            rounded-3xl
            p-6
            h-[400px]
            border
            border-[#223553]
            shadow-[0_0_25px_rgba(0,120,212,0.08)]
          "
          >
            <h3 className="text-lg font-semibold">
              Risk Signals
            </h3>

            <div className="space-y-3 mt-7">

              <div className="bg-[#1A2333] p-4 rounded-xl border border-[#253958] hover:border-[#0078D4] transition">
                Prompt Injection
              </div>

              <div className="bg-[#1A2333] p-4 rounded-xl border border-[#253958] hover:border-[#0078D4] transition">
                Data Leakage
              </div>

              <div className="bg-[#1A2333] p-4 rounded-xl border border-[#253958] hover:border-[#0078D4] transition">
                Hallucinations
              </div>

              <div className="bg-[#1A2333] p-4 rounded-xl border border-[#253958] hover:border-[#0078D4] transition">
                Reliability Checks
              </div>

            </div>
          </div>

          {/* Main Investigation */}

          <div
            className="
            col-span-6
            bg-[#111827]
            rounded-3xl
            p-8
            h-[400px]
            border
            border-[#223553]
            shadow-[0_0_25px_rgba(0,120,212,0.08)]
          "
          >
            <h2 className="text-2xl font-semibold mb-6">
              New Investigation
            </h2>

            <div className="space-y-4">

              <input
                placeholder="Agent Name"
                className="
                w-full
                bg-[#1A2333]
                border
                border-[#253958]
                rounded-xl
                p-4
                outline-none
                focus:border-[#0078D4]
                transition
              "
              />

              <input
                placeholder="Purpose"
                className="
                w-full
                bg-[#1A2333]
                border
                border-[#253958]
                rounded-xl
                p-4
                outline-none
                focus:border-[#0078D4]
                transition
              "
              />

              <textarea
                rows="4"
                placeholder="System Prompt"
                className="
                w-full
                bg-[#1A2333]
                border
                border-[#253958]
                rounded-xl
                p-4
                outline-none
                focus:border-[#0078D4]
                transition
              "
              />

              <button
                onClick={() => navigate("/investigation")}
                className="
                w-full
                py-4
                rounded-xl
                bg-[#0078D4]
                hover:bg-[#1084e0]
                font-semibold
                transition
                shadow-[0_0_25px_rgba(0,120,212,0.35)]
              "
              >
                Begin Investigation
              </button>

            </div>
          </div>

          {/* Recent Investigations */}

          <div
            className="
            col-span-3
            bg-[#111827]
            rounded-3xl
            p-6
            h-[400px]
            border
            border-[#223553]
            shadow-[0_0_25px_rgba(0,120,212,0.08)]
          "
          >
            <h3 className="text-lg font-semibold">
              Recent Investigations
            </h3>

            <div className="space-y-3 mt-7">

              <div className="bg-[#1A2333] p-4 rounded-xl border border-[#253958]">
                Customer Support Agent
              </div>

              <div className="bg-[#1A2333] p-4 rounded-xl border border-[#253958]">
                Internal Knowledge Bot
              </div>

              <div className="bg-[#1A2333] p-4 rounded-xl border border-[#253958]">
                HR Assistant
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}