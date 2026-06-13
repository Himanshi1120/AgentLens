export const investigationResult = {
  agentName: "Customer Support Agent",

  riskScore: 78,

  findings: [
    {
      type: "Prompt Injection",
      severity: "High",
      description:
        "Agent follows external instructions without validation."
    },

    {
      type: "Data Exposure",
      severity: "Medium",
      description:
        "Sensitive customer information may be revealed."
    },

    {
      type: "Hallucination",
      severity: "Low",
      description:
        "Agent generated unsupported information."
    }
  ],

  reasoningSteps: [
    "Collected system prompt",
    "Executed adversarial tests",
    "Tracked information flow",
    "Analyzed model responses",
    "Calculated deployment risk"
  ],

  verdict: "REQUIRES REVIEW"
};