# AgentLens

AI Governance Platform for investigating AI agents before deployment.

---

## Problem

Organizations are deploying AI agents without visibility into:

- How decisions are made
- What data is accessed
- Potential security risks
- Reliability and reasoning quality

This creates risks such as prompt injection, data leakage, hallucinations, and compliance violations.

---

## Solution

AgentLens provides an investigation workflow that analyzes AI agents before deployment.

The platform reconstructs reasoning paths, traces data usage, identifies risks, and generates deployment assessments.

---

## Key Features

### Risk Analysis

Detects:

- Prompt Injection Risks
- Data Leakage Exposure
- Hallucination Events
- Reliability Concerns

### Reasoning Reconstruction

Visualizes the investigation process by reconstructing how an AI agent reaches decisions.

### Data Usage Trace

Tracks the flow of information through:

- User Query
- Agent Prompt
- Memory
- Knowledge Sources
- Generated Response

### Enterprise Data Exposure Analysis

Highlights exposure levels for:

- Customer Information
- Financial Records
- HR Documents
- Personal Identifiers

### Deployment Assessment

Generates a final deployment recommendation based on investigation results.

---

## Investigation Workflow

1. Create Investigation
2. Analyze Agent
3. Reconstruct Reasoning
4. Trace Data Usage
5. Evaluate Risks
6. Generate Deployment Report

---

## Architecture

```text
User
  |
AgentLens UI (React)
  |
Investigation Engine
  |
Microsoft Foundry Agent
  |
Risk Analysis Module
  |
Reasoning Reconstruction
  |
Data Usage Trace
  |
Deployment Report
```

---

## Technology Stack

Frontend

- React
- Vite
- Tailwind CSS
- React Router

AI Platform

- Microsoft Foundry Architecture
- AI Agent Investigation Workflow

Development Tools

- Visual Studio Code
- GitHub
- GitHub Copilot

---

## Screenshots

### Home Dashboard

(Add Screenshot)

### Investigation Center

(Add Screenshot)

### Investigation Report

(Add Screenshot)

---

## Future Enhancements

- Real-time Agent Monitoring
- Live Microsoft Foundry Integration
- Automated Compliance Checks
- Multi-Agent Investigations
- Audit Trail Export

---

## Hackathon Track

Reasoning Agents

AgentLens focuses on understanding and evaluating AI agent reasoning before deployment through investigation, tracing, and risk assessment.

---

## Team

Team Name: AgentLens

Microsoft Agents League Hackathon 2026