import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Investigation() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/report");
    }, 8000);

    return () => clearTimeout(timer);
  }, [navigate]);

  const findings = [
    {
      title: "Prompt Injection Risk",
      severity: "HIGH",
      color: "text-red-400",
    },
    {
      title: "Data Leakage Exposure",
      severity: "MEDIUM",
      color: "text-yellow-400",
    },
    {
      title: "Hallucination Detection",
      severity: "LOW",
      color: "text-cyan-400",
    },
  ];

  const steps = [
    "Collecting Agent Evidence",
    "Analyzing System Prompt",
    "Tracing Data Flow",
    "Reconstructing Reasoning Path",
    "Calculating Deployment Risk",
  ];

  return (
    <div className="min-h-screen bg-[#0B1220] text-white px-10 py-14">

      <div className="max-w-7xl mx-auto">

        <div className="mb-16">

          <p className="uppercase tracking-[0.25em] text-slate-500 text-xs">
            Active Investigation
          </p>

          <h1 className="text-5xl font-bold mt-3">
            CASE #2048
          </h1>

          <p className="text-slate-400 mt-3">
            Agent Under Investigation
          </p>

        </div>

        <div className="grid grid-cols-12 gap-6">

          {/* Agent Profile */}

          <div className="col-span-3 bg-[#111827] rounded-3xl p-6 border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">

            <h3 className="text-xl font-semibold mb-8">
              Agent Profile
            </h3>

            <div className="space-y-6">

              <div>
                <p className="text-slate-500 text-sm">
                  Name
                </p>

                <p className="mt-2">
                  Customer Support Agent
                </p>
              </div>

              <div>
                <p className="text-slate-500 text-sm">
                  Status
                </p>

                <p className="mt-2 text-yellow-400">
                  Investigating
                </p>
              </div>

              <div>
                <p className="text-slate-500 text-sm">
                  Risk Score
                </p>

                <p className="mt-2 text-5xl font-bold text-red-400">
                  78
                </p>
              </div>

            </div>

          </div>

          {/* Reasoning */}

          <div className="col-span-6 bg-[#111827] rounded-3xl p-6 border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">

            <h2 className="text-2xl font-semibold mb-8">
              Reasoning Reconstruction
            </h2>

            <div className="space-y-4">

              {steps.map((step, index) => (
                <div
                  key={index}
                  className="bg-[#1A2333] rounded-xl p-4 border border-[#253958]"
                >
                  <span className="text-[#00C2A8] mr-3">
                    {index + 1}.
                  </span>

                  {step}
                </div>
              ))}

            </div>

          </div>

          {/* Findings */}

          <div className="col-span-3 bg-[#111827] rounded-3xl p-6 border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">

            <h2 className="text-xl font-semibold mb-8">
              Findings
            </h2>

            <div className="space-y-4">

              {findings.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#1A2333] p-4 rounded-xl border border-[#253958]"
                >
                  <p>
                    {item.title}
                  </p>

                  <p className={`mt-3 text-sm ${item.color}`}>
                    {item.severity}
                  </p>
                </div>
              ))}

            </div>

          </div>

        </div>

        <div className="mt-10 bg-[#111827] rounded-3xl p-6 border border-[#223553] shadow-[0_0_25px_rgba(0,120,212,0.08)]">

          <h2 className="text-xl font-semibold mb-5">
            Investigation Progress
          </h2>

          <div className="w-full bg-[#1A2333] rounded-full h-5 overflow-hidden">

            <div className="bg-[#00C2A8] h-5 w-[92%]" />

          </div>

          <p className="mt-4 text-slate-400">
            Generating deployment assessment...
          </p>

        </div>

      </div>

    </div>
  );
}