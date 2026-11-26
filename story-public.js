/**
 * Intelligent Cloud Economics Control Plane — Public Product Story & Capabilities Controller
 * Pure Static Vanilla ES6 JS · Zero Build Step · Cross-Tab Light/Dark Theme Sync
 */

(() => {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);
  const RM =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  const SESSION_THEME_KEY = "icecp-session-theme";
  const THEME_SYNC_KEY = "icecp-theme-broadcast";

  const fmtRich = (str) =>
    String(str || "")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, '<code class="mono">$1</code>');

  const triggerPanelSwap = (el) => {
    if (!el || RM) return;
    el.classList.remove("panel-swap");
    void el.offsetWidth;
    el.classList.add("panel-swap");
  };

  /* ========================================================================
     0. Public IP-Safe Product Data Model
     ======================================================================== */
  let aiMode = "byok";
  let studioMode = "guided";
  let activeLensId = "full";
  let hoveredDayIdx = null;
  const visibleCurves = { base: true, plumb: true, apex: true, combined: true, budget: true };
  let activeScenarioIdx = 0;
  let simStep = 0;
  let simPlaying = false;
  let simTimer = null;
  let activeSpecialistId = "plumb";
  let activeCapFilter = "all";

  const PUBLIC_FLOW = [
    {
      step: "01",
      mode: "Zero-Secret Read",
      tone: "indigo",
      title: "Connect & Normalize",
      desc: "Read-only federated onboarding uniting cloud billing, active commitments, utilization, and Kubernetes controllers."
    },
    {
      step: "02",
      mode: "Dual-Speed Watch",
      tone: "teal",
      title: "Detect Drift",
      desc: "Catches sub-15-minute runaway provisioning spikes alongside day-of-week adjusted billing anomalies."
    },
    {
      step: "03",
      mode: "Deduplicated Math",
      tone: "violet",
      title: "Simulate & Optimize",
      desc: "Coordinates workload sizing before commitment optimization so the same dollar is never counted twice."
    },
    {
      step: "04",
      mode: "Unconditional Veto",
      tone: "emerald",
      title: "Verify Production Safety",
      desc: "Independent SRE gate checks peak memory, latency error budgets, health signals, and autoscaler stability."
    },
    {
      step: "05",
      mode: "A0–A4 Governance",
      tone: "indigo",
      title: "Govern Approval",
      desc: "Enforces separation-of-duties sign-off, freeze windows, pre-deploy PR checks, and earned policy automation."
    },
    {
      step: "06",
      mode: "Closed-Loop Proof",
      tone: "coral",
      title: "GitOps & Reconcile Invoice",
      desc: "Opens paired forward + rollback Pull Requests in customer CI and reconciles net savings on closed monthly bills."
    }
  ];

  const PUBLIC_GAPS = [
    {
      tag: "GAP 01 · RELIABILITY BLINDNESS",
      title: "Low Average CPU ≠ Safe to Downsize",
      desc: "A virtual machine or pod averaging 12% CPU may hit 94% working-set memory during checkout peaks or run under a tight latency SLO. CPU-only advisories create outage risk that SRE teams rightly reject."
    },
    {
      tag: "GAP 02 · PHANTOM SAVINGS MATH",
      title: "List-Price Projections ≠ Realized Cash",
      desc: "Multiplying hourly retail price differences by 730 hours ignores enterprise negotiated rates, non-24/7 duty cycles, and instance-locked Reservations that become stranded cash when resized."
    },
    {
      tag: "GAP 03 · SILOED DOUBLE-COUNTING",
      title: "Independent Tools Lock In Cloud Waste",
      desc: "Buying 1-year or 3-year commitment plans before downsizing oversized workloads locks in waste for years and reports inflated, overlapping savings to Finance."
    },
    {
      tag: "GAP 04 · UNSAFE EXECUTION",
      title: "Direct Cloud Write Bots Break GitOps",
      desc: "Granting third-party tools cloud write credentials bypasses peer review and creates Infrastructure-as-Code drift. Teams need reversible Pull Requests inside their own CI pipelines."
    }
  ];

  const EVOLUTION_STAGES = [
    {
      badge: "Generation 1 · Legacy",
      tone: "default",
      title: "Passive Spend Dashboards",
      desc: "Showed where last month's budget went, but dumped hundreds of unverified CSV downsizing tickets onto engineering backlogs with zero production safety proof."
    },
    {
      badge: "Generation 2 · Naive AI Wrappers",
      tone: "default",
      title: "Unconstrained Chatbots & Auto-Scripts",
      desc: "Generated fluent text summaries, but suffered from currency drift, lacked memory and autoscaler awareness, and could never be trusted near production infrastructure."
    },
    {
      badge: "Generation 3 · Our Architecture",
      tone: "target",
      title: "Reliability-Constrained Control Plane",
      desc: "Unites an auditable financial ledger and dependency context engine with pluggable Cloud/Local AI, exact fixed-point optimization, an unconditional SRE safety veto, and reversible GitOps."
    }
  ];

  const AI_MODES = {
    byok: {
      title: "Bring Your Own Cloud AI Key (Tenant-Isolated)",
      badge: "OpenAI · Azure OpenAI · Claude · Gemini",
      desc: "Connect your organization's existing commercial AI endpoints in Settings—supporting OpenAI, flexible Azure OpenAI deployments, Anthropic Claude, and Google Gemini with masked key storage, live connection latency testing, and per-turn Input/Output token cost tracking."
    },
    local: {
      title: "100% Private Self-Hosted Local Models ($0 External Token Fee)",
      badge: "Qwen · DeepSeek · Llama (Ollama / vLLM)",
      desc: "Run completely air-gapped or local OpenAI-compatible endpoints—including Qwen, DeepSeek, and Llama—with optional keyless local networking, automatic reasoning-trace cleanup, and a transparent $0.00 Local Compute badge."
    },
    managed: {
      title: "Platform-Managed Default + Deterministic Offline Continuity",
      badge: "Zero-Config Start · Always-On Core",
      desc: "Start immediately with environment-managed defaults. Even if an external AI provider is unconfigured or unreachable, 100% of anomaly detection, workload sizing, commitment optimization, forecasting, and SRE safety vetoes continue operating deterministically."
    }
  };

  const AUTONOMY_LEVELS = [
    {
      code: "A0",
      name: "Observe & Explain",
      badge: "Read-Only Default",
      desc: "Conversational spend Q&A, inventory discovery, and read-only incident triage briefs with zero infrastructure changes."
    },
    {
      code: "A1",
      name: "Recommend & Prove",
      badge: "Safety-Qualified",
      desc: "Generates deterministic cost, commitment, and hardware headroom evidence packages vetted by the SRE safety gate."
    },
    {
      code: "A2",
      name: "Prepare GitOps Draft",
      badge: "PR Staged",
      desc: "Prepares paired forward + rollback Infrastructure-as-Code Pull Request artifacts ready for engineering inspection."
    },
    {
      code: "A3",
      name: "Human-Approved GitOps",
      badge: "Separation of Duties",
      desc: "Requires explicit peer sign-off (blocking self-approval) before merging into customer-controlled CI/CD pipelines."
    },
    {
      code: "A4",
      name: "Earned Policy Automation",
      badge: "Track-Record Gated",
      desc: "Unlocked only for low-risk reversible non-production actions after sustained zero-rollback execution—and auto-demotes on any regression."
    }
  ];

  const LENSES = [
    {
      id: "full",
      label: "Unified 5-Specialist View",
      title: "Single-Run Deduplicated Synthesis",
      body: "Launching multiple specialists produces one unified report. Workload Sizing removes $2,400/mo of compute and storage waste first, so Commitment Optimization sizes coverage strictly on the leaner $17,600/mo baseline—eliminating $480/mo of double-counted overlap.",
      items: [
        { name: "Deduplicated Combined Target", badge: "-$3,720 / mo → $16,280 bill", cls: "implemented" },
        { name: "Overlapping Savings Removed", badge: "$480 / mo ($0 Double-Counted)", cls: "implemented" },
        { name: "Safety-Blocked Workloads", badge: "Excluded ($0 Overstated)", cls: "implemented" }
      ]
    },
    {
      id: "exec",
      label: "Executive Summary",
      title: "CFO & VP Engineering Decision Brief",
      body: "Presents side-by-side Amortized vs. Cash invoice impact, 90-day seasonal forecast confidence bands, ownership attribution coverage, and active approval governance posture.",
      items: [
        { name: "90-Day Baseline Projection", badge: "$20,000 / mo (Confidence $19.3k–$20.7k)", cls: "in_progress" },
        { name: "Optimized Target Run-Rate", badge: "$16,280 / mo ($2,720 under budget)", cls: "implemented" },
        { name: "Unit Economics Health", badge: "$0.041 / checkout (-9.2% healthier)", cls: "implemented" }
      ]
    },
    {
      id: "sizing",
      label: "Workload Sizing",
      title: "Plumb — Multi-Resource & Kubernetes Sizing",
      body: "Evaluates virtual machines, scale sets, disks, snapshots, idle assets, and Kubernetes workloads—enforcing peak memory buffers and Horizontal Pod Autoscaler loop protection.",
      items: [
        { name: "Safe Sizing Qualified", badge: "-$2,400 / mo across compute & storage", cls: "implemented" },
        { name: "Kubernetes HPA Co-Adjusted", badge: "Replica oscillation prevented", cls: "implemented" },
        { name: "Memory-Stressed Checkout Tier", badge: "Blocked by SRE Safety Veto", cls: "implemented" }
      ]
    },
    {
      id: "commit",
      label: "Commitment Strategy",
      title: "Apex — Post-Sizing Commitment Portfolio",
      body: "Optimizes 1-year and 3-year Savings Plans and Reservations strictly on residual usage after workload sizing—stress-testing -10%, -20%, and -30% demand drops.",
      items: [
        { name: "Incremental Post-Sizing Yield", badge: "-$1,320 / mo net incremental", cls: "implemented" },
        { name: "Quarterly Expiry Concentration", badge: "Capped <= 35% per quarter", cls: "implemented" },
        { name: "Procurement Governance", badge: "Mandatory A3 Human Sign-Off", cls: "implemented" }
      ]
    },
    {
      id: "allocation",
      label: "Ownership & Unit Cost",
      title: "Charta — Deterministic Ownership & Invoice Close",
      body: "Assigns 100% of usage, shared platform overhead, taxes, and unused commitment fees through an auditable 5-layer ownership waterfall reconciled to closed monthly bills.",
      items: [
        { name: "Attributed Spend Coverage", badge: "94.2% verified · 5.8% surfaced", cls: "implemented" },
        { name: "Monthly Invoice Reconciliation", badge: "$0.00 cent-exact close lock", cls: "implemented" },
        { name: "Tag Governance Pull Requests", badge: "Staged for missing cost-center tags", cls: "implemented" }
      ]
    }
  ];

  const SCENARIOS = [
    {
      code: "Scenario 01",
      shortTitle: "Production Memory & Latency Protection",
      badge: "Safety Veto",
      badgeTone: "implemented",
      resourceLabel: "prod-checkout-vm04 · Workload Sizing + SRE Safety Gate",
      summary: "See why a virtual machine with 9% average CPU is automatically blocked from downsizing when peak memory and service latency SLO budgets are stressed.",
      steps: [
        {
          step: 1,
          title: "Low Average CPU Triggers Candidate Evaluation",
          status: "implemented",
          component: "Discovery & Workload Sizing Specialist (Plumb)",
          desc: "A legacy cost dashboard flags `prod-checkout-vm04` for an immediate 50% downsize because its 30-day average CPU sits at just **9.4%**. Instead of issuing a blind ticket, the control plane inspects full multi-dimensional resource envelopes.",
          data: {
            workload: "prod-checkout-vm04 (Tier-1 Payment Checkout)",
            average_cpu_30d: "9.4% (Looks idle in legacy tools)",
            peak_p99_memory_14d: "93.8% during evening checkout surges",
            naive_tool_recommendation: "Cut instance size by 50% (High outage risk!)"
          }
        },
        {
          step: 2,
          title: "Independent SRE Safety Gate Vetoes Unsafe Change",
          status: "implemented",
          component: "Independent Production Safety & SLO Gate",
          desc: "The independent SRE safety gate evaluates operational health probes and service SLO budgets—detecting **2 recent memory pressure events** and only **7.5% remaining latency error budget** (below the 10% safety floor).",
          data: {
            memory_headroom_check: "FAILED (93.8% peak leaves zero safe downsize margin)",
            remaining_slo_error_budget: "7.5% (< 10.0% minimum safety threshold)",
            safety_verdict: "BLOCKED — Unconditional SRE Veto",
            approval_buttons_state: "Physically disabled in UI & API"
          }
        },
        {
          step: 3,
          title: "Outage Prevented & Zero Inflated Savings Booked",
          status: "implemented",
          component: "Independent SRE Safety Gate + Value Funnel",
          desc: "Zero false savings are booked (`$0.00`), engineering queues stay clean of unsafe noise, and the safety rationale highlights the evening checkout memory bottleneck so SREs never waste time reviewing a dangerous downsize.",
          data: {
            booked_savings: "$0.00 (Zero inflated projections)",
            reliability_outcome: "Production OOM outage prevented before review",
            safety_audit_note: "Flagged evening checkout memory pressure & tight SLO budget"
          }
        }
      ]
    },
    {
      code: "Scenario 02",
      shortTitle: "Commitment Stranding Prevention",
      badge: "Cash Honesty",
      badgeTone: "implemented",
      resourceLabel: "analytics-worker-pool · Pricing & Commitment Specialists",
      summary: "See how the platform prevents illusory 'paper savings' when downsizing an instance covered by an instance-locked Reserved Instance would strand pre-paid capacity.",
      steps: [
        {
          step: 1,
          title: "Technically Safe Downsize Identified",
          status: "implemented",
          component: "Workload Sizing + SRE Safety Gate",
          desc: "`analytics-worker-pool` shows low CPU (14%), low memory (31%), and 99.98% healthy SLO budgets. Technically, downsizing from 16 vCPUs to 8 vCPUs is **100% safe for production**.",
          data: {
            workload: "analytics-worker-pool (4 instances)",
            safety_verdict: "SAFE (Ample CPU, RAM & IOPS headroom)",
            apparent_list_price_delta: "$1,120/mo gross reduction"
          }
        },
        {
          step: 2,
          title: "Active Commitment Inventory Detects Stranding Risk",
          status: "implemented",
          component: "Enterprise Rate & Commitment Engine + Apex",
          desc: "Before claiming `$1,120/mo` in savings, the financial engine checks active commitments—discovering an **instance-locked 1-year Reservation** with no other matching workloads in the account to absorb the freed capacity.",
          data: {
            active_commitment: "Instance-Locked 1Y Reservation (8 months remaining)",
            matching_absorption_workloads: 0,
            amortized_accounting_delta: "$940/mo",
            true_net_cash_invoice_savings: "$0.00/mo until Reservation exchange or expiry"
          }
        },
        {
          step: 3,
          title: "Coordinated Exchange & Renewal Plan Issued",
          status: "implemented",
          component: "Apex + Charta Financial Governance",
          desc: "Instead of misleading Finance with phantom cash savings, the report transparently displays **both Amortized and Net Cash ($0.00) impact** and pairs the resize with an eligible Reservation exchange / renewal plan.",
          data: {
            disclosed_amortized_impact: "$940/mo",
            disclosed_net_cash_impact: "$0.00/mo (Stranded commitment disclosed upfront)",
            recommended_path: "Pair resize with flexible Savings Plan / RI exchange"
          }
        }
      ]
    },
    {
      code: "Scenario 03",
      shortTitle: "Coordinated 5-Specialist Drift Investigation",
      badge: "Multi-Agent",
      badgeTone: "implemented",
      resourceLabel: "prod-search-cluster · Watcher → Charta + Plumb + Apex + Augur",
      summary: "See how a single unscheduled manual cloud scale-up automatically triggers a coordinated, loop-safe investigation across all relevant specialists.",
      steps: [
        {
          step: 1,
          title: "Sub-15-Minute Drift & Burn Spike Detected",
          status: "implemented",
          component: "Watcher — Dual-Speed Drift & Anomaly Specialist",
          desc: "An urgent hotfix manually doubles `prod-search-cluster` capacity outside Terraform, adding **+$290/day** in run-rate burn. **Watcher** catches the structural change within 15 minutes and opens a single correlated investigation.",
          data: {
            detected_change: "Manual capacity scale-up outside GitOps (ClickOps drift)",
            provisional_burn_increase: "+$290/day (+$8,700/mo projected)",
            recursion_protection: "Single-hop investigation bundle (Zero alert storms)"
          }
        },
        {
          step: 2,
          title: "Specialists Collaborate in Strict Dependency Order",
          status: "implemented",
          component: "Charta → Plumb → Apex → Augur",
          desc: "**Charta** attributes the cluster to Search Platform, **Plumb** verifies post-hotfix P95 utilization can step back down safely by $5,400/mo, **Apex** holds off over-buying commitments on temporary spike usage, and **Augur** updates the 90-day budget trajectory.",
          data: {
            cost_owner_attributed: "Search Platform · Cost Center CC-410",
            safe_gitops_remediation: "Reconcile drift & rightsize (-$5,400/mo)",
            commitment_guardrail: "Prevented locking temporary spike into 1Y commitment",
            forecast_impact: "Restores quarterly spend $1,100 below budget ceiling"
          }
        },
        {
          step: 3,
          title: "One Actionable Card Delivered to Engineering",
          status: "implemented",
          component: "Multi-Lens Report & Chat Notification Hub",
          desc: "Instead of 5 disconnected alerts across Slack and email, the Search Platform team receives **one unified decision card** with a ready-to-review GitOps Pull Request and paired rollback plan.",
          data: {
            notifications_sent: "1 unified card (Slack / Teams / Google Chat)",
            gitops_delivery: "Paired Forward + Rollback Terraform PR staged (A3)",
            double_counted_dollars: "$0.00"
          }
        }
      ]
    },
    {
      code: "Scenario 04",
      shortTitle: "Kubernetes Autoscaler Loop Protection",
      badge: "Kubernetes Guard",
      badgeTone: "implemented",
      resourceLabel: "aks-prod / order-api · Plumb + SRE Safety Gate",
      summary: "See how the platform prevents replica scale-out oscillation and out-of-memory kills when optimizing Kubernetes pods governed by an Horizontal Pod Autoscaler (HPA).",
      steps: [
        {
          step: 1,
          title: "The Classic Kubernetes Rightsizing Trap",
          status: "implemented",
          component: "Kubernetes Workload & Controller Discovery",
          desc: "`order-api` runs 6 replicas (`CPU request = 2000m`, P95 usage `520m`) governed by an **Horizontal Pod Autoscaler targeting 50% CPU utilization**. If a naive tool cuts CPU requests alone to `600m`, utilization jumps to 87%—tricking the HPA into scaling out to **11 pods**!",
          data: {
            deployment: "aks-prod / namespace: commerce / order-api (6 replicas)",
            current_requests: "CPU: 2000m · Memory: 4096Mi · HPA Target: 50%",
            observed_14d_usage: "P95 CPU: 520m · P99 Working-Set Memory: 2400Mi",
            naive_cpu_cut_outcome: "600m request -> 87% util -> HPA scales 6 to 11 pods!"
          }
        },
        {
          step: 2,
          title: "Co-Adjusted CPU & HPA Manifest Prevents Oscillation",
          status: "implemented",
          component: "Plumb — Kubernetes Controller-Aware Optimizer",
          desc: "**Plumb** detects the active HPA controller, blocks the naive request-only cut, clamps `CPU request` safely to `900m`, and emits a coordinated manifest Pull Request co-adjusting the HPA target to `65%` while preserving `minReplicas: 6`.",
          data: {
            autoscaler_loop_guard: "ACTIVE — Blocked request-only cut",
            clamped_cpu_request: "900m (Projected P95 utilization = 57.8% < 65% target)",
            co_adjusted_hpa_spec: "HPA target 50% -> 65% · minReplicas: 6 preserved",
            delivery_artifact: "Paired Helm / Kustomize Forward + Rollback PR"
          }
        },
        {
          step: 3,
          title: "Incompressible Working-Set Memory Buffer Verified",
          status: "implemented",
          component: "Independent SRE Safety Gate",
          desc: "Because container memory is incompressible, the optimizer enforces a strict **peak working-set + 25% buffer** (`3072Mi`) and confirms **zero OOMKilled pod events** over 14 days—delivering `$418.50/mo` in net cluster savings with zero pod churn.",
          data: {
            enforced_memory_floor: "3072Mi (>= P99 working-set + 25% safety buffer)",
            pod_oomkill_history_14d: "0 OOMKilled · 0 CrashLoopBackOff -> SAFE",
            verified_cluster_savings: "$418.50/mo with zero replica oscillation"
          }
        }
      ]
    }
  ];

  const PUBLIC_ROADMAP = [
    {
      status: "implemented",
      badge: "Implemented",
      cls: "col-implemented",
      title: "Live in the Platform Today",
      subtitle: "End-to-end closed-loop core verified across deterministic financial & safety scenarios.",
      items: [
        {
          head: "Core Control Plane & Floating Island Workspace",
          body: "Dual-Mode Control Studio, Multi-Lens Composite Reports, Conversational Co-Pilot drawer, Policy Simulator, and Live 3-Light System Health Pod."
        },
        {
          head: "7 Core Coordinated FinOps Specialists",
          body: "Scribe, Nexus, Watcher, Plumb, Augur, Apex, and Charta collaborating in one unified run with zero double-counted dollars."
        },
        {
          head: "Production Safety Veto & Fail-Closed Guards",
          body: "Independent SRE safety gate checking memory headroom, SLO error budgets, health signals, and missing-telemetry confidence caps."
        },
        {
          head: "Pre-Deploy IaC Cost Gate & Protected IDE Bridge",
          body: "Shift-left Pull Request cost/tag evaluation from synced rate catalogs plus read-only OAuth-protected IDE/MCP context with confused-deputy protection."
        },
        {
          head: "Graduated A0–A4 Autonomy & Reversible GitOps",
          body: "Separation-of-duties approvals, track-record-earned A4 policy automation, paired forward + rollback Customer-CI PRs, and sub-5s emergency stop."
        },
        {
          head: "Full Microsoft Azure Wedge & Kubernetes HPA Guard",
          body: "End-to-end Azure discovery, enterprise billing/commitment reconciliation, VM/Scale-Set/Storage sizing, and Kubernetes HPA loop & OOM protection."
        },
        {
          head: "Universal Multi-Model & $0 Local LLM Support",
          body: "Seamless switching between Platform-Managed AI, BYOK (OpenAI, Azure, Claude, Gemini), and $0 local models (Qwen, DeepSeek, Llama) with Input/Output token cost metering."
        },
        {
          head: "Multi-Channel Notification & Approval Hub",
          body: "Masked self-service delivery and signed interactive callbacks across Slack, Microsoft Teams, Google Chat, Email digests, and custom webhooks."
        }
      ]
    },
    {
      status: "in_progress",
      badge: "In Progress",
      cls: "col-progress",
      title: "Active Expansion & Hardening",
      subtitle: "Extending live normalized health probes into full multi-cloud billing & large-scale simulation.",
      items: [
        {
          head: "Multi-Cloud Billing & Optimization Pipelines",
          body: "Expanding beyond live normalized health probes and capability scorecards into full native billing export ingestion and SKU catalogs across AWS, Google Cloud, and Oracle Cloud."
        },
        {
          head: "Data Warehouse & Lakehouse Cost Connectors",
          body: "Extending compute/query optimization and unit-cost attribution connectors across Snowflake, Databricks, and BigQuery workloads."
        },
        {
          head: "Agent Fine-Tuning & Multi-Model Stress Testing",
          body: "Benchmarking narrative precision, latency, and token efficiency across commercial frontier models and quantized self-hosted Qwen / DeepSeek / Llama deployments."
        },
        {
          head: "Enterprise-Scale Fleet & Chaos Simulation",
          body: "High-cardinality multi-account stress testing across tens of thousands of ephemeral containers, spot fleets, and multi-currency billing hierarchies."
        }
      ]
    },
    {
      status: "future",
      badge: "Future Scope",
      cls: "col-future",
      title: "Enterprise Ecosystem Horizon",
      subtitle: "Planned SRE incident triage expansion, deployment packaging, and ITSM workflows.",
      items: [
        {
          head: "Autonomous SRE Incident Triage Specialist (Triage)",
          body: "Dedicated read-only incident triage facility correlating live APM traces, deployment blast-radius lineage, SLO burn alerts, and on-call handoff briefs during active production incidents."
        },
        {
          head: "Turnkey Customer-Cloud Deployment Engine",
          body: "Guided self-hosted packaging to deploy the entire control plane directly inside a customer's own cloud boundary with tailored availability and budget tiers."
        },
        {
          head: "Bi-Directional Enterprise ITSM Integrations",
          body: "Native two-way synchronization with Jira, ServiceNow Change Management, and PagerDuty live incident freeze calendars alongside GitOps workflows."
        }
      ]
    }
  ];

  const SPECIALISTS = [
    {
      id: "plumb",
      name: "Plumb",
      role: "Workload & Kubernetes Sizing Specialist",
      autonomy: "A1–A4 Governed",
      mission: "Identifies safe compute, scale-set, storage, idle-asset, and Kubernetes container optimizations without risking memory exhaustion, IOPS throttling, or autoscaler oscillation.",
      signals: [
        "Peak & P95 CPU, working-set memory, disk IOPS/throughput, and network burst profiles",
        "Parent controller relationships (Virtual Machine Scale Sets & Kubernetes Horizontal Pod Autoscalers)",
        "Active commitment coverage and observed workload duty-cycle hours"
      ],
      boundary: "Cannot bypass the independent SRE Safety Gate; automatically caps confidence and blocks memory-reducing changes whenever guest or container memory metrics are unavailable.",
      example: `Target: aks-prod / commerce / order-api (6 pods)
Finding: CPU over-provisioned (2000m req vs 520m P95), governed by HPA @ 50%
Guardrail: Blocked naive CPU-only cut (would scale pods 6 -> 11); enforced P99+25% RAM floor
Action: Co-adjusted CPU (900m) + HPA (65%) via paired Helm Forward & Rollback PR (-$418.50/mo)`
    },
    {
      id: "apex",
      name: "Apex",
      role: "Commitment Portfolio Strategist",
      autonomy: "A1–A3 Human Sign-Off",
      mission: "Designs optimal 1-year and 3-year Savings Plan and Reservation portfolios strictly on lean, post-rightsizing baseline usage so organizations never lock in cloud waste.",
      signals: [
        "Hourly eligible compute usage floors after subtracting pending Plumb sizing reductions",
        "Existing commitment inventory, utilization, stranding risk, and quarterly expiry ladders",
        "Enterprise discount schedules and -10% / -20% / -30% demand-drop stress scenarios"
      ],
      boundary: "Permanently requires A3 human financial sign-off (never auto-purchased under A4) and caps quarterly commitment expiry concentration at <= 35%.",
      example: `Portfolio Scope: Production Compute Baseline ($17,600/mo post-sizing floor)
Deduplication: Subtracted $2,400/mo of pending Plumb rightsizes first ($480/mo overlap avoided)
Stress Test: Positive net yield verified even under -20% demand contraction
Action: Staged 1Y Compute Savings Plan recommendation (-$1,320/mo incremental net)`
    },
    {
      id: "augur",
      name: "Augur",
      role: "Collaborative 4-Curve Forecaster",
      autonomy: "A0–A1 Advisory",
      mission: "Projects 90-day and annual cloud spend across four synchronized trajectories—Baseline, Sizing Applied, Commitments Applied, and Deduplicated Combined Target—with confidence bands.",
      signals: [
        "Finalized historical spend series (quarantining incomplete trailing 24–48h billing lag)",
        "Seasonal business cycles, holiday event annotations, and active team budgets",
        "Approved and staged Plumb + Apex optimization contracts"
      ],
      boundary: "Advisory planning role; never interpolates unfinalized billing spikes into long-term trendlines and always reports rolling backtest accuracy.",
      example: `Horizon: 90-Day Q3 Cloud Budget ($19,000/mo ceiling)
Curve 1 (Baseline P50): $20,000/mo (Projected +$1,000 budget breach by Day 48)
Curve 4 (Combined Post-Sizing + Commitments): $16,280/mo ($2,720/mo safely below budget)`
    },
    {
      id: "charta",
      name: "Charta",
      role: "Ownership, Allocation & Unit Economics Specialist",
      autonomy: "A0–A2 Ledger & Tag PRs",
      mission: "Delivers CFO-grade cost ownership, shared-platform cost splitting, cent-exact monthly invoice reconciliation, and business unit economics ($ per order, API call, or active user).",
      signals: [
        "Verified resource tags, service ownership catalogs, and organizational hierarchy rules",
        "Shared Kubernetes/platform overhead, taxes, credits, support fees, and unused commitments",
        "Closed monthly cloud invoices and business volume telemetry"
      ],
      boundary: "Locks closed monthly periods against silent retroactive edits (booking late cloud credits as transparent open-period restatements) and emits GitOps PRs for missing tags.",
      example: `Monthly Close: $100% cent-exact reconciliation ($0.00 variance to finalized invoice)
Attribution: 94.2% mapped via 5-layer waterfall · 5.8% isolated in explicit Unallocated pool
Unit Metric: $0.041 per checkout (-9.2% unit-cost improvement despite +18% traffic growth)`
    },
    {
      id: "watcher",
      name: "Watcher",
      role: "Dual-Speed Drift & Anomaly Specialist",
      autonomy: "A0–A1 + Bundle Dispatch",
      mission: "Combines sub-15-minute infrastructure provisioning watchdogs with day-of-week-aware statistical billing anomaly detection—automatically coordinating multi-specialist investigations.",
      signals: [
        "Near-real-time cloud activity and autoscale events priced against enterprise rate cards",
        "Seasonally adjusted daily spend baselines (ignoring normal Monday ramps or commitment purchases)",
        "Infrastructure-as-Code drift between live cloud state and Git repositories"
      ],
      boundary: "Enforces strict cooldowns and single-hop investigation limits so an anomaly never triggers recursive alert storms—and suppresses false alerts during partial data syncs.",
      example: `Alert: Unscheduled manual scale-up on prod-search-cluster (+$290/day burn rate)
Latency: Detected in 11 minutes (24–36 hours ahead of standard daily billing exports)
Coordination: Dispatched unified Charta + Plumb + Apex + Augur investigation bundle`
    },
    {
      id: "nexus",
      name: "Nexus",
      role: "Discovery, Telemetry & Billing Normalization Worker",
      autonomy: "A0 Deterministic Worker",
      mission: "Continuously discovers cloud and Kubernetes inventory, compacts high-frequency utilization metrics without losing peak tail spikes, and normalizes multi-source billing exports.",
      signals: [
        "Read-only cloud inventory, parent scale controllers, and tag lineage",
        "Multi-dimensional CPU, memory, disk, and pod working-set time series",
        "Enterprise billing exports, negotiated rate catalogs, and commitment ledgers"
      ],
      boundary: "Operates via zero-secret read-only federation with 0 LLM calls during routine ingestion—preserving peak P95/P99 fidelity and explicitly flagging missing telemetry.",
      example: `Sync Scope: Production Azure Subscriptions + AKS Clusters
Telemetry: Compacted 14-day high-resolution metrics while preserving exact P95/P99 peaks
Data Hygiene: Quarantined trailing 24h unfinalized billing rows as Provisional`
    },
    {
      id: "scribe",
      name: "Scribe",
      role: "Conversational FinOps & Reliability Co-Pilot",
      autonomy: "A0 Observe Only",
      mission: "Answers executive, FinOps, and engineering questions in seconds with cited tables, cost-basis disclosures, and deep-links—powered by your choice of Cloud or $0 Local LLM.",
      signals: [
        "Tenant-isolated spend ledgers, utilization summaries, and active recommendations",
        "Service dependency context and historical SRE approval/rejection notes",
        "Active page context inside the interactive workspace"
      ],
      boundary: "Strictly read-only (A0); physically blocked from mutating cloud resources or inventing unverified numbers, with automatic deterministic answers even if external AI is offline.",
      example: `Question: "Why was downsizing blocked on prod-checkout-vm04 and what is our cash exposure?"
Answer: Cited table showing 93.8% peak memory + 7.5% SLO budget (Blocked by SRE Gate),
with explicit Amortized vs. Cash finality stamp and link to the Triage brief.`
    },
    {
      id: "triage",
      name: "Triage",
      role: "Autonomous SRE Incident Triage Specialist",
      status: "future",
      statusLabel: "Future Scope · SRE Horizon",
      autonomy: "A0 Advisory Only",
      mission: "Planned read-only SRE incident-triage facility correlating live APM traces, recent deployments, dependency blast radius, and operational health signals into instant on-call handoff briefs during active production incidents.",
      signals: [
        "Live APM latency/exception traces, pod crash loops, and SLO burn alerts",
        "Correlated deployment timelines, autoscaler events, and upstream/downstream blast radius",
        "PagerDuty / ServiceNow active incident context and historical postmortem runbooks"
      ],
      boundary: "Scoped strictly as a read-only A0 diagnostic assistant—never mutating infrastructure, duplicating Watcher cost anomaly alerts, or overriding safety blocks.",
      example: `Planned Future Scope Output — Distressed Service Handoff:
Service: prod-checkout-api (Active Latency & Memory Incident)
Correlated Context: Release v2.18 deployed 14m prior + cache memory saturation @ 94%
On-Call Brief: Hold all FinOps changes; route root-cause trace to Checkout SRE on-call.`
    }
  ];

  const CONCEPTUAL_LAYERS = [
    {
      num: "LAYER 01 · EXPERIENCE & CO-PILOT PLANE",
      tone: "indigo",
      title: "Interactive Studio, Multi-Lens Reports & Pre-Deploy Gate",
      desc: "Gives FinOps, SRE, and Finance stakeholders tailored views over the same verified decisions—from executive cash/amortized summaries to conversational Co-Pilot Q&A and Pull Request cost guardrails.",
      pills: ["Dual-Mode Control Studio", "9-Lens Composite Reports", "Conversational Co-Pilot", "Pre-Deploy PR Cost Gate", "Protected Read-Only IDE Bridge"]
    },
    {
      num: "LAYER 02 · UNIVERSAL COGNITIVE & GOVERNANCE PLANE",
      tone: "violet",
      title: "Pluggable Cloud / $0 Local AI, Graduated A0–A4 Autonomy & Emergency Stop",
      desc: "Routes natural-language tasks across OpenAI, Azure, Claude, Gemini, or private $0 local models (Qwen, DeepSeek, Llama) with token cost metering, while enforcing bounded workflows, separation-of-duties sign-off, and a sub-5s emergency stop.",
      pills: ["Platform Managed / BYOK / $0 Local LLM", "Input & Output Token Cost Meter", "Graduated A0–A4 Autonomy", "Separation-of-Duties Approvals", "Live 3-Light System Health"]
    },
    {
      num: "LAYER 03 · COORDINATED SPECIALIST MESH",
      tone: "teal",
      title: "7 Live Core FinOps Specialists + 1 Future SRE Triage Role",
      desc: "Scribe, Nexus, Watcher, Plumb, Augur, Apex, and Charta execute live in deterministic dependency order today—with Triage planned on our future horizon for live SRE incident correlation.",
      pills: ["Scribe", "Nexus", "Watcher", "Plumb", "Augur", "Apex", "Charta", "Triage (Future Scope)"]
    },
    {
      num: "LAYER 04 · DETERMINISTIC MATH & SRE SAFETY GATE",
      tone: "emerald",
      title: "Exact Fixed-Point Financial Engines & Unconditional Reliability Veto",
      desc: "Computes every cent, discount, counterfactual baseline, and forecast outside the LLM—paired with an independent SRE Safety Gate that vetoes any change threatening memory headroom, SLOs, or autoscaler stability.",
      pills: ["Zero-Float Currency Math", "Post-Sizing Portfolio Optimization", "Seasonal Confidence Forecasting", "Unconditional Memory / SLO / HPA Veto", "Invoice Counterfactual Audit"]
    },
    {
      num: "LAYER 05 · MULTI-CLOUD, KUBERNETES & GITOPS CONNECTORS",
      tone: "coral",
      title: "Zero-Secret Read-Only Discovery & Customer-Controlled GitOps Delivery",
      desc: "Onboards via passwordless read-only federation (storing zero cloud write keys) and delivers approved optimizations strictly as paired forward + rollback Pull Requests inside your own CI/CD pipelines.",
      pills: ["Microsoft Azure (Live)", "Kubernetes HPA & Memory (Live)", "Slack / Teams / GChat / Email (Live)", "AWS · GCP · OCI · Snowflake · Databricks (In Progress)"]
    }
  ];

  const CAPABILITY_ROWS = [
    {
      area: "Control Plane Workspace, Multi-Lens Reports & Co-Pilot",
      status: "implemented",
      statusLabel: "Implemented",
      scope: "Dual-Mode Studio, 9-Lens Composite Reports, Conversational Co-Pilot, Policy Simulator, Assurance Console, and Live 3-Light System Posture Pod.",
      gov: "Role-based access, tenant isolation, and disabled approval CTAs on safety-vetoed items."
    },
    {
      area: "Universal Cloud BYOK & $0 Self-Hosted Local AI",
      status: "implemented",
      statusLabel: "Implemented",
      scope: "Switch between Platform-Managed AI, BYOK (OpenAI, Azure OpenAI, Anthropic Claude, Google Gemini), and $0 local models (Qwen, DeepSeek, Llama) with Input/Output token cost metering.",
      gov: "Masked encrypted keys, zero LLM currency math, and 100% deterministic offline continuity."
    },
    {
      area: "7 Core Specialist Roles & Production Safety Veto",
      status: "implemented",
      statusLabel: "Implemented",
      scope: "All 7 core FinOps specialists (Scribe, Nexus, Watcher, Plumb, Augur, Apex, Charta) live with sizing-before-commitment deduplication, memory/IOPS checks, SLO vetoes, and fail-closed health handling.",
      gov: "Unconditional SRE safety veto overrides any recommendation confidence score."
    },
    {
      area: "Microsoft Azure & Kubernetes Workload Optimization",
      status: "implemented",
      statusLabel: "Implemented",
      scope: "Zero-secret read-only discovery, enterprise billing & Reservation reconciliation, VM/Scale-Set/Disk/Snapshot sizing, and Kubernetes HPA feedback-loop + working-set memory guards.",
      gov: "Passwordless read-only onboarding + paired forward & rollback Terraform / Bicep / Helm PRs."
    },
    {
      area: "Pre-Deploy IaC Cost Gate & Multi-Channel Approvals",
      status: "implemented",
      statusLabel: "Implemented",
      scope: "Pull Request cost/tag/budget guardrails, OAuth-protected read-only IDE bridge, graduated A0–A4 autonomy, sub-5s emergency stop, and Slack/Teams/Google Chat/Email notifications.",
      gov: "Separation-of-duties sign-off, replay-protected callbacks, and track-record-gated A4 cohorts."
    },
    {
      area: "AWS, Google Cloud & Oracle Cloud Expansion",
      status: "in_progress",
      statusLabel: "In Progress",
      scope: "Normalized operational health probes, federated auth contracts, and capability scorecards are live; full native billing export ingestion and SKU catalog pipelines are in progress.",
      gov: "Provider-neutral safety contract ensures identical fail-closed behavior across every cloud."
    },
    {
      area: "Snowflake, Databricks, BigQuery & Fleet Stress Testing",
      status: "in_progress",
      statusLabel: "In Progress",
      scope: "Expanding warehouse/cluster optimization connectors alongside multi-model agent fine-tuning and high-cardinality enterprise fleet stress simulation.",
      gov: "Read-only query/warehouse profiling with human-reviewed configuration PRs."
    },
    {
      area: "Autonomous SRE Incident Triage Specialist (Triage)",
      status: "future",
      statusLabel: "Future Scope",
      scope: "Dedicated read-only SRE incident-triage facility correlating live APM traces, deployment timelines, service dependency blast radius, and on-call runbooks during active production incidents.",
      gov: "Strictly read-only A0 diagnostic handoff; zero infrastructure write access."
    },
    {
      area: "Turnkey Customer-Cloud Deployment & Enterprise ITSM",
      status: "future",
      statusLabel: "Future Scope",
      scope: "Guided self-hosted customer-cloud deployment packaging plus bi-directional Jira, ServiceNow Change Management, and PagerDuty incident freeze connectors.",
      gov: "Customer-owned cloud boundary, network isolation options, and change-calendar synchronization."
    }
  ];

  const PUBLIC_FAQS = [
    {
      q: "Can an AI model hallucinate savings numbers or trigger a production outage?",
      a: "No. Language models are strictly limited to parsing natural-language intent, summarizing sanitized context, and drafting readable explanations. **100% of currency math, rate lookups, commitment sizing, forecasting, and production safety checks execute in deterministic engines**, and AI models have zero access to cloud write tools. If the independent SRE Safety Gate flags memory pressure, a stressed SLO, or a failed health check, approval and execution are unconditionally blocked."
    },
    {
      q: "Can we use our own LLM API keys or run 100% private local models like Qwen or DeepSeek?",
      a: "Yes. Teams can switch in Settings between **Platform-Managed AI**, **Bring Your Own Key** (**OpenAI**, **Azure OpenAI**, **Anthropic Claude**, **Google Gemini**), or **Self-Hosted Local Models** (**Qwen**, **DeepSeek**, **Llama** via Ollama, vLLM, or LM Studio) at **$0.00 external token cost**. Every turn tracks separated Input and Output token usage—and if no LLM is connected at all, core anomaly detection, sizing, commitment optimization, and safety gates continue operating deterministically."
    },
    {
      q: "How do you avoid double-counting savings between workload rightsizing and commitment purchases?",
      a: "Instead of running sizing and commitment tools in isolated silos, our orchestrator runs **Plumb** (workload sizing) *before* **Apex** (commitment strategy) in one coordinated workflow. Pending and recommended compute reductions—as well as distressed workloads blocked by the safety gate—are subtracted from baseline usage *before* sizing 1-year or 3-year commitments, guaranteeing **$0.00 of double-counted overlap**."
    },
    {
      q: "Why does our engineering team keep full GitOps apply control instead of granting cloud write keys?",
      a: "Handing third-party SaaS platforms administrative cloud write keys creates unacceptable security blast radius and causes Terraform/IaC drift. We onboard via **zero-secret read-only federation** and deliver approved optimizations strictly as **paired Forward + Rollback Pull Requests** (Terraform, OpenTofu, Bicep, Helm/Kustomize) applied by your own CI/CD pipeline—with automatic rollback PRs if post-deploy latency regresses."
    },
    {
      q: "How does Kubernetes optimization prevent Horizontal Pod Autoscaler (HPA) replica loops and OOMKills?",
      a: "Cutting pod CPU requests alone raises calculated CPU utilization percentages, which tricks an active Horizontal Pod Autoscaler into scaling out extra pod replicas—erasing savings and causing churn. **Plumb** detects active HPA controllers, clamps CPU requests safely, co-adjusts HPA target utilization in the same manifest PR, enforces a **peak working-set + 25% memory buffer**, and blocks changes on workloads with recent OOMKills."
    },
    {
      q: "What happens when cloud telemetry is incomplete or a health check times out?",
      a: "The control plane **fails closed, never open**. A failed or permission-denied health probe is classified as `Inconclusive` (never treated as 'zero errors'), disabling execution. Similarly, if guest or container memory telemetry is not enabled on a host, memory-reducing SKU changes are forbidden and recommendation confidence is capped."
    },
    {
      q: "How does Earned Policy Automation (A4) stay bounded and safe?",
      a: "Automation (`A4`) is never a global switch. Every workload starts under human review (`A1–A3`). Only specific, low-risk reversible non-production action cohorts that prove a sustained track record of audited executions with **zero rollbacks** can graduate to policy-automated GitOps PRs—and a single post-deploy regression or emergency stop click (<5 seconds) immediately demotes the cohort back to human approval."
    },
    {
      q: "What is live today versus in progress and future scope across cloud, data, and SRE capabilities?",
      a: "The complete closed-loop control plane, all **7 core FinOps specialist roles** (`Scribe`, `Nexus`, `Watcher`, `Plumb`, `Augur`, `Apex`, `Charta`), universal Cloud/Local AI gateway, reversible GitOps workflow, Microsoft Azure wedge, and Kubernetes HPA/memory optimization are **Implemented**. Normalized health probes and capability scorecards are live for AWS, Google Cloud, and Oracle Cloud while full native billing export pipelines, Snowflake/Databricks/BigQuery connectors, and enterprise fleet simulations are **In Progress**. Our **Autonomous SRE Incident Triage Specialist (`Triage`)**, turnkey customer-cloud deployment engine, and bi-directional Jira/ServiceNow/PagerDuty connectors are **Future Scope**."
    }
  ];

  /* ========================================================================
     1. Browser-Default Light / Dark Theme + Cross-Tab Sync
     ======================================================================== */
  const themeBtn = $("#theme-toggle");
  const themeIcon = $("#theme-icon");
  const themeLabel = $("#theme-label");

  const getSystemTheme = () =>
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

  const resolveInitialTheme = () => {
    try {
      const sessionSaved = sessionStorage.getItem(SESSION_THEME_KEY);
      if (sessionSaved === "dark" || sessionSaved === "light") return sessionSaved;
    } catch (_) {}
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return getSystemTheme();
  };

  const getTheme = () =>
    document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

  const syncThemeControls = (clean) => {
    document.documentElement.setAttribute("data-theme", clean);
    if (themeIcon) themeIcon.textContent = clean === "dark" ? "☀️" : "🌙";
    if (themeLabel) themeLabel.textContent = clean === "dark" ? "Light" : "Dark";
  };

  const applyTheme = (theme, persist = true) => {
    const clean = theme === "dark" ? "dark" : "light";
    syncThemeControls(clean);
    if (persist) {
      try {
        sessionStorage.setItem(SESSION_THEME_KEY, clean);
        localStorage.setItem(THEME_SYNC_KEY, JSON.stringify({ theme: clean, ts: Date.now() }));
      } catch (_) {}
    }
    renderAugurChart();
  };

  syncThemeControls(resolveInitialTheme());

  themeBtn?.addEventListener("click", () => {
    applyTheme(getTheme() === "dark" ? "light" : "dark", true);
  });

  if (typeof window.matchMedia === "function") {
    const schemeMq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSchemeChange = (e) => {
      try {
        sessionStorage.removeItem(SESSION_THEME_KEY);
      } catch (_) {}
      applyTheme(e.matches ? "dark" : "light", false);
    };
    if (typeof schemeMq.addEventListener === "function") {
      schemeMq.addEventListener("change", onSchemeChange);
    }
  }

  window.addEventListener("storage", (e) => {
    if (e.key === THEME_SYNC_KEY && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue);
        if (parsed && (parsed.theme === "dark" || parsed.theme === "light")) {
          sessionStorage.setItem(SESSION_THEME_KEY, parsed.theme);
          applyTheme(parsed.theme, false);
        }
      } catch (_) {}
    }
  });

  /* ========================================================================
     2. Scroll Progress, Spatial Reveal, Glow & Viewport-Safe Index Popover
     ======================================================================== */
  const progressBar = $("#scroll-progress");
  const navHeader = $(".nav-header");
  const onScroll = () => {
    const docElem = document.documentElement;
    const totalHeight = docElem.scrollHeight - window.innerHeight;
    if (totalHeight > 0 && progressBar) {
      const pct = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }
    if (navHeader) {
      navHeader.classList.toggle("scrolled", window.scrollY > 24);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  let revealObserver = null;
  if (!RM && typeof window.IntersectionObserver === "function") {
    revealObserver = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
    );
  }

  const observeReveals = () => {
    $$(
      ".overview-flow-grid, .gaps-grid, .evolution-grid, .autonomy-grid, .funnel-3col-grid, .roadmap-public-grid, .cap-layers-stack"
    ).forEach((grid) => {
      Array.from(grid.children).forEach((child, idx) => {
        child.style.setProperty("--stagger-delay", `${Math.min(idx * 50, 300)}ms`);
        if (!child.classList.contains("spatial-reveal")) child.classList.add("spatial-reveal");
      });
    });

    const viewH = window.innerHeight || 900;
    $$(".spatial-reveal").forEach((el) => {
      const inHero = Boolean(el.closest(".hero-section"));
      const rect = el.getBoundingClientRect();
      const aboveFold = rect.height === 0 || (rect.top < viewH * 1.05 && rect.bottom >= 0);
      if (RM || !revealObserver || inHero || aboveFold) el.classList.add("in");
      else revealObserver.observe(el);
    });

    if (revealObserver && !RM) document.documentElement.classList.add("js-reveal-ready");
  };

  if (!RM) {
    document.addEventListener(
      "pointermove",
      (e) => {
        const card = e.target.closest?.(".surface-card, .flow-stage-card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(0)}px`);
          card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(0)}px`);
        }
      },
      { passive: true }
    );
  }

  const dropdownToggle = $("#nav-dropdown-toggle");
  const dropdownMenu = $("#nav-dropdown-menu");
  const dropdownClose = $("#nav-dropdown-close");

  const closeDropdown = () => {
    dropdownMenu?.classList.remove("open");
    dropdownToggle?.classList.remove("active");
    dropdownToggle?.setAttribute("aria-expanded", "false");
  };
  const openDropdown = () => {
    dropdownMenu?.classList.add("open");
    dropdownToggle?.classList.add("active");
    dropdownToggle?.setAttribute("aria-expanded", "true");
  };

  if (dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdownMenu.classList.contains("open") ? closeDropdown() : openDropdown();
    });
    dropdownClose?.addEventListener("click", (e) => {
      e.stopPropagation();
      closeDropdown();
    });
    $$(".nav-dropdown-pill").forEach((link) => {
      link.addEventListener("click", (e) => {
        closeDropdown();
        const href = link.getAttribute("href") || "";
        const hashIdx = href.indexOf("#");
        if (hashIdx > -1) {
          const targetPage = href.slice(0, hashIdx);
          const targetHash = href.slice(hashIdx);
          const curPath = window.location.pathname || "";
          const onCaps = curPath.endsWith("capabilities.html");
          const isSamePage =
            targetPage === "" ||
            (targetPage === "capabilities.html" && onCaps) ||
            (targetPage === "index.html" && !onCaps);
          const targetEl = targetHash.length > 1 ? document.querySelector(targetHash) : null;
          if (isSamePage && targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
            try {
              window.history?.replaceState?.(null, "", targetHash);
            } catch (_) {}
          }
        }
      });
    });
    document.addEventListener("click", (e) => {
      if (!dropdownMenu.contains(e.target) && !dropdownToggle.contains(e.target)) closeDropdown();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && dropdownMenu.classList.contains("open")) {
        closeDropdown();
        dropdownToggle.focus();
      }
    });
  }

  /* ========================================================================
     3. Guarded Ambient Hero Canvas
     ======================================================================== */
  const canvas = $("#hero-canvas");
  const isHeadlessJsdom =
    typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent || "");
  if (canvas && !isHeadlessJsdom && typeof canvas.getContext === "function") {
    let ctx = null;
    try {
      ctx = canvas.getContext("2d");
    } catch (_) {
      ctx = null;
    }
    if (ctx) {
      let width = (canvas.width = canvas.offsetWidth || window.innerWidth || 1280);
      let height = (canvas.height = canvas.offsetHeight || 620);
      window.addEventListener("resize", () => {
        width = canvas.width = canvas.offsetWidth || window.innerWidth || 1280;
        height = canvas.height = canvas.offsetHeight || 620;
      });
      const palette = ["#3645F5", "#0D9488", "#F9632C", "#7C3AED"];
      const count = Math.min(30, Math.max(16, Math.floor(width / 42)));
      const pts = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: i % 5 === 0 ? 3.2 : 2.0,
        color: palette[i % palette.length]
      }));
      const draw = () => {
        ctx.clearRect(0, 0, width, height);
        const isDark = getTheme() === "dark";
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
            if (d < 170) {
              const a = (1 - d / 170) * (isDark ? 0.2 : 0.12);
              ctx.beginPath();
              ctx.moveTo(pts[i].x, pts[i].y);
              ctx.lineTo(pts[j].x, pts[j].y);
              ctx.strokeStyle = isDark ? `rgba(99,112,255,${a})` : `rgba(54,69,245,${a})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
        pts.forEach((p) => {
          if (!RM) {
            p.x = (p.x + p.vx + width) % width;
            p.y = (p.y + p.vy + height) % height;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = isDark ? 0.55 : 0.4;
          ctx.fill();
          ctx.globalAlpha = 1;
        });
        if (!RM && typeof window.requestAnimationFrame === "function") {
          window.requestAnimationFrame(draw);
        }
      };
      draw();
    }
  }

  /* ========================================================================
     4. Page 1 (`index.html`): Flow, Slider, Evolution, AI Freedom & Studio
     ======================================================================== */
  const flowGrid = $("#public-flow-grid");
  if (flowGrid) {
    flowGrid.innerHTML = PUBLIC_FLOW.map(
      (s, idx) => `
      <div class="flow-stage-card tone-${s.tone}">
        <div class="flow-stage-top">
          <span class="flow-step-num">${s.step}</span>
          <span class="flow-mode-pill">${s.mode}</span>
        </div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <div class="flow-stage-foot">
          <span class="mono">Stage ${s.step}</span>
          <span class="flow-arrow-icon" aria-hidden="true">${idx < PUBLIC_FLOW.length - 1 ? "→" : "✓"}</span>
        </div>
      </div>
    `
    ).join("");
  }

  // 6-Signal Convergence Slider
  const convPin = $("#convergence-pin");
  const convSpokes = $("#convergence-spokes");
  const convSlider = $("#signal-slider");
  const convCore = $("#convergence-core");
  const convStatus = $("#convergence-status-text");
  const convProgress = $("#convergence-progress-text");

  const chips = [
    { el: $("#chip-pol"), x: 0, y: -156, color: "#D97706" },
    { el: $("#chip-cost"), x: -310, y: -92, color: "#3645F5" },
    { el: $("#chip-inv"), x: 310, y: -92, color: "#0D9488" },
    { el: $("#chip-met"), x: -310, y: 92, color: "#16A34A" },
    { el: $("#chip-log"), x: 310, y: 92, color: "#E11D48" },
    { el: $("#chip-dep"), x: 0, y: 156, color: "#7C3AED" }
  ];

  let manualConvergence = false;
  const applyConvergence = (rawFactor) => {
    const factor = Math.min(1, Math.max(0, rawFactor));
    const viewW = window.innerWidth || 1280;
    const scaleX = viewW < 680 ? 0.34 : viewW < 980 ? 0.68 : 1.0;
    const scaleY = viewW < 680 ? 0.88 : 1.0;

    let spokesHtml = "";
    chips.forEach((c) => {
      const curX = c.x * scaleX * (1 - factor);
      const curY = c.y * scaleY * (1 - factor);
      let chipOpacity = factor > 0.58 ? Math.max(0, 1 - (factor - 0.58) / 0.34) : 1;

      if (c.el) {
        c.el.style.transform = `translate(${curX.toFixed(1)}px, ${curY.toFixed(1)}px) scale(${(1 - factor * 0.22).toFixed(3)})`;
        c.el.style.opacity = String(chipOpacity.toFixed(3));
        c.el.style.visibility = chipOpacity <= 0.01 ? "hidden" : "visible";
      }
      if (chipOpacity > 0.02) {
        spokesHtml += `<line x1="0" y1="0" x2="${curX.toFixed(1)}" y2="${curY.toFixed(1)}" stroke="${c.color}" stroke-width="1.35" stroke-dasharray="4 5" opacity="${(chipOpacity * 0.36).toFixed(2)}" />`;
      }
    });

    if (convSpokes) convSpokes.innerHTML = spokesHtml;
    if (convCore) {
      convCore.style.transform = `scale(${(0.94 + factor * 0.14).toFixed(3)})`;
      convCore.classList.toggle("converged", factor >= 0.78);
    }

    const pct = Math.round(factor * 100);
    if (convProgress) convProgress.textContent = `${pct}% Converged`;
    if (convSlider) convSlider.value = String(pct);

    $$(".conv-preset-btn").forEach((b) => {
      const target = parseInt(b.dataset.conv || "-1", 10);
      b.classList.toggle("active", Math.abs(pct - target) <= 15);
    });

    if (convStatus) {
      if (factor < 0.25) {
        convStatus.textContent = "Fragmented Silos: Billing, controllers, utilization, SLOs, policies, and incident history sit apart.";
      } else if (factor < 0.78) {
        convStatus.textContent = "Correlating Signals: Aligning enterprise rates, peak utilization headroom, SLOs & ownership...";
      } else {
        convStatus.textContent = "Unified: All 6 enterprise signals converged into One Reliability-Constrained Decision Plane.";
      }
    }
  };

  if (convSlider) {
    convSlider.addEventListener("input", (e) => {
      manualConvergence = true;
      applyConvergence(parseFloat(e.target.value) / 100);
    });
    $$(".conv-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        manualConvergence = true;
        applyConvergence(parseFloat(btn.dataset.conv || "0") / 100);
      });
    });
    window.addEventListener(
      "scroll",
      () => {
        if (!convPin || manualConvergence || RM) return;
        const rect = convPin.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - (window.innerHeight || 900));
        applyConvergence(Math.min(1, Math.max(0, -rect.top / scrollable)));
      },
      { passive: true }
    );
    applyConvergence(0);
  }

  const gapsGrid = $("#public-gaps-grid");
  if (gapsGrid) {
    gapsGrid.innerHTML = PUBLIC_GAPS.map(
      (g) => `
      <div class="surface-card gap-card interactive-glow">
        <span class="code-chip">${g.tag}</span>
        <h3 style="margin-top: 10px; font-size: 1.12rem;">${g.title}</h3>
        <p style="margin-top: 8px; font-size: 0.86rem; color: var(--ui-text-secondary); line-height: 1.56;">${g.desc}</p>
      </div>
    `
    ).join("");
  }

  const evoGrid = $("#evolution-grid");
  if (evoGrid) {
    evoGrid.innerHTML = EVOLUTION_STAGES.map(
      (st) => `
      <div class="surface-card evolution-card ${st.tone === "target" ? "stage-target" : ""} interactive-glow">
        <div>
          <span class="status-badge ${st.tone === "target" ? "implemented" : "in_progress"}"><span class="pip"></span>${st.badge}</span>
        </div>
        <h4>${st.title}</h4>
        <p>${st.desc}</p>
      </div>
    `
    ).join("");
  }

  // Universal AI Freedom Mode Switcher
  const aiModeDetail = $("#ai-mode-detail");
  const renderAiMode = () => {
    if (!aiModeDetail) return;
    const item = AI_MODES[aiMode] || AI_MODES.byok;
    aiModeDetail.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px;">
        <strong style="font-size: 0.96rem;">${item.title}</strong>
        <span class="code-chip">${item.badge}</span>
      </div>
      <p style="font-size: 0.85rem; color: var(--ui-text-secondary); line-height: 1.56; margin: 0;">${item.desc}</p>
    `;
    triggerPanelSwap(aiModeDetail);
  };
  if (aiModeDetail) {
    renderAiMode();
    $$("[data-ai-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        aiMode = btn.dataset.aiMode || "byok";
        $$("[data-ai-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        renderAiMode();
      });
    });
  }

  // Dual-Mode Studio Switcher
  const studioView = $("#studio-mode-view");
  const renderStudio = () => {
    if (!studioView) return;
    if (studioMode === "guided") {
      studioView.innerHTML = `
        <div style="font-size: 0.85rem; color: var(--ui-text-secondary); line-height: 1.55;">
          <strong style="color: var(--ui-text-primary); display: block; margin-bottom: 4px;">Guided Multi-Specialist Scan</strong>
          Select 1–5 specialists (such as <strong>Plumb</strong> + <strong>Apex</strong> + <strong>Augur</strong>), pick your cloud subscription, resource group, or Kubernetes cluster, choose a custom 1–365 day window, and generate one deduplicated decision report.
        </div>
      `;
    } else {
      studioView.innerHTML = `
        <div style="font-size: 0.85rem; color: var(--ui-text-secondary); line-height: 1.55;">
          <strong style="color: var(--ui-text-primary); display: block; margin-bottom: 4px;">Conversational Co-Pilot (Scribe)</strong>
          Ask plain-English questions—<em>“Compare amortized vs. cash spend across checkout clusters over the past 45 days and explain any blocked recommendations”</em>—with instant cited tables and cost-finality stamps.
        </div>
      `;
    }
    triggerPanelSwap(studioView);
  };
  if (studioView) {
    renderStudio();
    $$("[data-studio-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        studioMode = btn.dataset.studioMode || "guided";
        $$("[data-studio-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        renderStudio();
      });
    });
  }

  // Autonomy Grid
  const autonomyGrid = $("#autonomy-grid");
  if (autonomyGrid) {
    autonomyGrid.innerHTML = AUTONOMY_LEVELS.map(
      (a) => `
      <div class="surface-card autonomy-card interactive-glow">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
          <span class="squircle-icon squircle-indigo">${a.code}</span>
          <span class="status-badge implemented"><span class="pip"></span>${a.badge}</span>
        </div>
        <h4 style="margin-top: 10px; font-size: 1rem;">${a.name}</h4>
        <p style="margin-top: 6px; font-size: 0.82rem; color: var(--ui-text-secondary); line-height: 1.52;">${a.desc}</p>
      </div>
    `
    ).join("");
  }

  /* ========================================================================
     5. 4-Curve Deduplicated Spend Forecast Chart & Multi-Lens Switcher
     ======================================================================== */
  const lensBar = $("#report-lens-bar");
  const lensDetailBox = $("#lens-detail-box");
  const augurSvg = $("#augur-4curve-svg");

  const DAYS = [0, 18, 36, 54, 72, 90];
  const SERIES = {
    base: [18500, 18900, 19250, 19550, 19820, 20000],
    p10: [18300, 18520, 18750, 18980, 19160, 19300],
    p90: [18700, 19280, 19740, 20120, 20460, 20700],
    plumb: [18500, 17850, 17700, 17640, 17610, 17600],
    apex: [18500, 18300, 18240, 18210, 18205, 18200],
    combined: [18500, 16800, 16450, 16340, 16295, 16280],
    budget: [19000, 19000, 19000, 19000, 19000, 19000]
  };

  function renderAugurChart() {
    if (!augurSvg) return;
    const isDark = getTheme() === "dark";
    const gridStroke = isDark ? "rgba(148,163,184,0.14)" : "rgba(15,23,42,0.08)";
    const labelColor = isDark ? "#94A3B8" : "#64748B";

    const W = 620;
    const H = 220;
    const padL = 54;
    const padR = 22;
    const padT = 18;
    const padB = 32;
    const minV = 15500;
    const maxV = 21000;

    const xOf = (i) => padL + (i / (DAYS.length - 1)) * (W - padL - padR);
    const yOf = (v) => padT + ((maxV - v) / (maxV - minV)) * (H - padT - padB);
    const pathOf = (arr) =>
      arr.map((v, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");

    let svg = "";
    [16000, 17500, 19000, 20500].forEach((val) => {
      const y = yOf(val).toFixed(1);
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${gridStroke}" stroke-width="1"/>`;
      svg += `<text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" fill="${labelColor}" font-size="10.5" font-family="JetBrains Mono, monospace">$${(val / 1000).toFixed(1)}k</text>`;
    });

    DAYS.forEach((d, i) => {
      const x = xOf(i).toFixed(1);
      svg += `<text x="${x}" y="${H - 9}" text-anchor="middle" fill="${labelColor}" font-size="10.5" font-family="JetBrains Mono, monospace">${d === 0 ? "Now" : `Day ${d}`}</text>`;
    });

    if (visibleCurves.base) {
      const upper = SERIES.p90.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" L");
      const lower = [...SERIES.p10]
        .reverse()
        .map((v, revIdx) => {
          const i = SERIES.p10.length - 1 - revIdx;
          return `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`;
        })
        .join(" L");
      svg += `<path d="M${upper} L${lower} Z" fill="${isDark ? "rgba(148,163,184,0.12)" : "rgba(100,116,139,0.10)"}"/>`;
    }

    if (visibleCurves.base && visibleCurves.combined) {
      const top = SERIES.base.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" L");
      const bot = [...SERIES.combined]
        .reverse()
        .map((v, revIdx) => {
          const i = SERIES.combined.length - 1 - revIdx;
          return `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`;
        })
        .join(" L");
      svg += `<path d="M${top} L${bot} Z" fill="${isDark ? "rgba(74,222,128,0.11)" : "rgba(22,163,74,0.09)"}"/>`;
    }

    if (visibleCurves.budget) {
      const yb = yOf(19000).toFixed(1);
      svg += `<line x1="${padL}" y1="${yb}" x2="${W - padR}" y2="${yb}" stroke="#E11D48" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    }

    const curves = [
      { key: "base", color: isDark ? "#CBD5E1" : "#64748B", dash: "5 4", width: 2.1 },
      { key: "apex", color: "#F59E0B", dash: "3 3", width: 2.2 },
      { key: "plumb", color: "#3645F5", dash: "", width: 2.4 },
      { key: "combined", color: "#16A34A", dash: "", width: 3.0 }
    ];

    curves.forEach((c) => {
      if (!visibleCurves[c.key]) return;
      const arr = SERIES[c.key];
      svg += `<path d="${pathOf(arr)}" fill="none" stroke="${c.color}" stroke-width="${c.width}" ${c.dash ? `stroke-dasharray="${c.dash}"` : ""} stroke-linecap="round"/>`;
      const lastIdx = arr.length - 1;
      svg += `<circle cx="${xOf(lastIdx).toFixed(1)}" cy="${yOf(arr[lastIdx]).toFixed(1)}" r="4.2" fill="${c.color}"/>`;
    });

    if (hoveredDayIdx !== null && hoveredDayIdx >= 0 && hoveredDayIdx < DAYS.length) {
      const hx = xOf(hoveredDayIdx).toFixed(1);
      svg += `<line x1="${hx}" y1="${padT}" x2="${hx}" y2="${H - padB}" stroke="${labelColor}" stroke-dasharray="2 3" stroke-width="1"/>`;
    }

    DAYS.forEach((_, i) => {
      const x = xOf(i) - 24;
      svg += `<rect x="${x.toFixed(1)}" y="${padT}" width="48" height="${H - padT - padB}" fill="transparent" data-day-idx="${i}" style="cursor: pointer;"/>`;
    });

    augurSvg.innerHTML = svg;
    augurSvg.querySelectorAll("[data-day-idx]").forEach((r) => {
      r.addEventListener("mouseenter", () => {
        hoveredDayIdx = parseInt(r.getAttribute("data-day-idx") || "0", 10);
        renderAugurChart();
      });
    });
    augurSvg.addEventListener("mouseleave", () => {
      if (hoveredDayIdx !== null) {
        hoveredDayIdx = null;
        renderAugurChart();
      }
    });
  }

  const renderLensDetail = () => {
    if (!lensDetailBox) return;
    const lens = LENSES.find((l) => l.id === activeLensId) || LENSES[0];
    lensDetailBox.innerHTML = `
      <span class="code-chip" style="color: var(--ui-primary);">ACTIVE LENS · ${lens.label.toUpperCase()}</span>
      <h4 style="font-size: 1.08rem; margin-top: 8px;">${lens.title}</h4>
      <p style="font-size: 0.84rem; color: var(--ui-text-secondary); line-height: 1.56; margin: 8px 0 14px;">${lens.body}</p>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        ${lens.items
          .map(
            (it) => `
          <div style="padding: 10px 12px; border-radius: var(--radius-sm); background: var(--ui-surface-subtle); border: 1px solid var(--ui-border); display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
            <span style="font-size: 0.8rem; font-weight: 600;">${it.name}</span>
            <span class="status-badge ${it.cls}"><span class="pip"></span>${it.badge}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
    triggerPanelSwap(lensDetailBox);
  };

  if (lensBar) {
    lensBar.innerHTML = LENSES.map(
      (l) => `<button type="button" class="lens-btn ${l.id === activeLensId ? "active" : ""}" data-lens="${l.id}" role="tab" aria-selected="${l.id === activeLensId}">${l.label}</button>`
    ).join("");
    lensBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".lens-btn");
      if (!btn) return;
      activeLensId = btn.dataset.lens || "full";
      $$(".lens-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      renderLensDetail();
    });
    renderLensDetail();
  }

  $$(".curve-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.curve;
      if (!key) return;
      visibleCurves[key] = !visibleCurves[key];
      btn.classList.toggle("muted", !visibleCurves[key]);
      renderAugurChart();
    });
  });
  renderAugurChart();

  /* ========================================================================
     6. 4-Scenario Step-by-Step Interactive Simulator
     ======================================================================== */
  const simScenarioTabs = $("#scenario-tabs");
  const simRunnerTitle = $("#sim-runner-title");
  const simRunnerSub = $("#sim-runner-sub");
  const simStepsNav = $("#sim-steps-nav");
  const simDisplay = $("#sim-display");
  const simPrevBtn = $("#sim-prev-btn");
  const simPlayBtn = $("#sim-play-btn");
  const simNextBtn = $("#sim-next-btn");
  const simResetBtn = $("#sim-reset-btn");

  const stopSimAutoPlay = () => {
    simPlaying = false;
    if (simTimer) clearInterval(simTimer);
    simTimer = null;
    if (simPlayBtn) {
      simPlayBtn.textContent = "▶ Auto-Play";
      simPlayBtn.classList.remove("active");
    }
  };

  const renderSimStep = (idx) => {
    const scenario = SCENARIOS[activeScenarioIdx];
    if (!scenario || !simDisplay) return;
    simStep = Math.max(0, Math.min(scenario.steps.length - 1, idx));
    const stepData = scenario.steps[simStep];

    $$(".sim-step-btn").forEach((b, i) => b.classList.toggle("active", i === simStep));
    if (simPrevBtn) simPrevBtn.disabled = simStep === 0;
    if (simNextBtn) simNextBtn.disabled = simStep === scenario.steps.length - 1;

    simDisplay.innerHTML = `
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 10px;">
          <span class="code-chip" style="color: var(--ui-primary);">STEP ${stepData.step} OF ${scenario.steps.length}</span>
          <span class="status-badge implemented"><span class="pip"></span>${stepData.component}</span>
        </div>
        <h4 style="font-size: 1.16rem; margin-bottom: 10px;">${stepData.title}</h4>
        <p style="font-size: 0.9rem; color: var(--ui-text-secondary); line-height: 1.58; margin-bottom: 16px;">${fmtRich(stepData.desc)}</p>
        <div class="sim-data-card">
          <pre>${JSON.stringify(stepData.data, null, 2)}</pre>
        </div>
      </div>
      <div class="sim-actions-footer">
        <span class="mono" style="font-size: 0.75rem; color: var(--ui-text-muted);">${scenario.resourceLabel}</span>
        <div style="display: flex; gap: 8px;">
          <button type="button" class="btn-sim" id="sim-footer-prev" ${simStep === 0 ? "disabled" : ""}>← Previous</button>
          <button type="button" class="btn-sim active" id="sim-footer-next" ${simStep === scenario.steps.length - 1 ? "disabled" : ""}>Next Step →</button>
        </div>
      </div>
    `;
    triggerPanelSwap(simDisplay);

    $("#sim-footer-prev")?.addEventListener("click", () => {
      stopSimAutoPlay();
      renderSimStep(simStep - 1);
    });
    $("#sim-footer-next")?.addEventListener("click", () => {
      stopSimAutoPlay();
      renderSimStep(simStep + 1);
    });
  };

  const selectScenario = (scenIdx) => {
    stopSimAutoPlay();
    activeScenarioIdx = scenIdx;
    const scenario = SCENARIOS[scenIdx];
    if (!scenario) return;

    $$(".scenario-tab-btn").forEach((b, i) => {
      b.classList.toggle("active", i === scenIdx);
      b.setAttribute("aria-selected", String(i === scenIdx));
    });

    if (simRunnerTitle) simRunnerTitle.textContent = `${scenario.code} — ${scenario.resourceLabel}`;
    if (simRunnerSub) simRunnerSub.textContent = scenario.summary;

    if (simStepsNav) {
      simStepsNav.innerHTML = scenario.steps
        .map(
          (s, i) => `
          <button type="button" class="sim-step-btn ${i === 0 ? "active" : ""}" data-step="${i}">
            <span>${s.step}. ${s.title}</span>
            <span class="agent-nav-pip implemented"></span>
          </button>
        `
        )
        .join("");

      $$(".sim-step-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          stopSimAutoPlay();
          renderSimStep(parseInt(btn.dataset.step || "0", 10));
        });
      });
    }
    renderSimStep(0);
  };

  if (simScenarioTabs) {
    simScenarioTabs.innerHTML = SCENARIOS.map(
      (sc, idx) => `
      <button type="button" class="scenario-tab-btn ${idx === 0 ? "active" : ""}" data-scen="${idx}" role="tab" aria-selected="${idx === 0}">
        <div style="display: flex; justify-content: space-between; width: 100%; align-items: center; gap: 6px; flex-wrap: wrap;">
          <span class="scenario-tab-code">${sc.code}</span>
          <span class="status-badge ${sc.badgeTone}"><span class="pip"></span>${sc.badge}</span>
        </div>
        <div class="scenario-tab-title">${sc.shortTitle}</div>
      </button>
    `
    ).join("");

    simScenarioTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".scenario-tab-btn");
      if (btn) selectScenario(parseInt(btn.dataset.scen || "0", 10));
    });

    simPlayBtn?.addEventListener("click", () => {
      if (simPlaying) {
        stopSimAutoPlay();
      } else {
        simPlaying = true;
        simPlayBtn.textContent = "⏸ Pause";
        simPlayBtn.classList.add("active");
        simTimer = setInterval(() => {
          const sc = SCENARIOS[activeScenarioIdx];
          if (simStep < sc.steps.length - 1) renderSimStep(simStep + 1);
          else renderSimStep(0);
        }, 3800);
      }
    });
    simPrevBtn?.addEventListener("click", () => {
      stopSimAutoPlay();
      renderSimStep(simStep - 1);
    });
    simNextBtn?.addEventListener("click", () => {
      stopSimAutoPlay();
      renderSimStep(simStep + 1);
    });
    simResetBtn?.addEventListener("click", () => {
      stopSimAutoPlay();
      renderSimStep(0);
    });
    selectScenario(0);
  }

  /* ========================================================================
     7. Public 3-Column Roadmap Grid (`index.html`)
     ======================================================================== */
  const roadmapGrid = $("#public-roadmap-grid");
  if (roadmapGrid) {
    roadmapGrid.innerHTML = PUBLIC_ROADMAP.map(
      (col) => `
      <div class="surface-card roadmap-col-card ${col.cls} interactive-glow">
        <div>
          <span class="status-badge ${col.status}"><span class="pip"></span>${col.badge}</span>
          <h3 style="font-size: 1.2rem; margin-top: 10px;">${col.title}</h3>
          <p style="font-size: 0.83rem; color: var(--ui-text-secondary); margin-top: 4px;">${col.subtitle}</p>
        </div>
        <ul class="roadmap-item-list">
          ${col.items.map((it) => `<li><strong>${it.head}</strong>${it.body}</li>`).join("")}
        </ul>
      </div>
    `
    ).join("");
  }

  /* ========================================================================
     8. Page 2 (`capabilities.html`): 8 Specialists, 5 Layers, Matrix & FAQ
     ======================================================================== */
  const specTabs = $("#specialist-selector-tabs");
  const specPanel = $("#specialist-detail-panel");

  const renderSpecialist = (id) => {
    const sp = SPECIALISTS.find((s) => s.id === id) || SPECIALISTS[0];
    activeSpecialistId = sp.id;
    $$(".agent-nav-btn").forEach((b) => {
      const match = b.dataset.id === sp.id;
      b.classList.toggle("active", match);
      b.setAttribute("aria-selected", String(match));
    });
    if (!specPanel) return;
    const stClass = sp.status || "implemented";
    const stText = sp.statusLabel || "Implemented Specialist";
    specPanel.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; margin-bottom: 14px;">
        <div>
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <span class="status-badge ${stClass}"><span class="pip"></span>${stText}</span>
            <span class="code-chip">${sp.autonomy}</span>
          </div>
          <h3 style="font-size: 1.38rem; margin-top: 8px;">${sp.name} — ${sp.role}</h3>
        </div>
      </div>

      <div class="agent-why-box">
        <span class="mono" style="font-size: 0.72rem; font-weight: 700; color: var(--ui-primary);">BUSINESS MISSION</span>
        <p>${sp.mission}</p>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px;">
        <div class="surface-subtle" style="padding: 16px; border-radius: var(--radius-md); border: 1px solid var(--ui-border);">
          <div class="mono" style="font-size: 0.72rem; font-weight: 700; color: var(--ui-teal); margin-bottom: 8px;">WHAT SIGNALS IT EVALUATES</div>
          <ul class="pillar-list" style="margin: 0;">
            ${sp.signals.map((sig) => `<li>${sig}</li>`).join("")}
          </ul>
        </div>
        <div class="surface-subtle" style="padding: 16px; border-radius: var(--radius-md); border: 1px solid var(--ui-border);">
          <div class="mono" style="font-size: 0.72rem; font-weight: 700; color: var(--ui-coral); margin-bottom: 8px;">SAFETY &amp; GOVERNANCE BOUNDARY</div>
          <p style="font-size: 0.85rem; color: var(--ui-text-secondary); line-height: 1.56; margin: 0;">${sp.boundary}</p>
        </div>
      </div>

      <div class="specialist-example-box" aria-label="Real-World Specialist Output Example">
        <div style="color: #94A3B8; font-size: 0.7rem; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.05em;">Real-World Example Output</div>
        <pre style="white-space: pre-wrap; margin: 0; font-family: inherit;">${sp.example}</pre>
      </div>
    `;
    triggerPanelSwap(specPanel);
  };

  if (specTabs) {
    specTabs.innerHTML = SPECIALISTS.map(
      (s) => {
        const st = s.status || "implemented";
        const stTitle = st === "future" ? "Future Scope" : "Implemented";
        return `
      <button type="button" class="agent-nav-btn ${s.id === activeSpecialistId ? "active" : ""}" data-id="${s.id}" role="tab" aria-selected="${s.id === activeSpecialistId}">
        <span style="display: flex; flex-direction: column; align-items: flex-start; gap: 2px;">
          <strong style="font-size: 0.9rem;">${s.name}${st === "future" ? ' <span class="mono" style="font-size: 0.68rem; color: var(--ui-violet); font-weight: 700;">· FUTURE</span>' : ""}</strong>
          <span style="font-size: 0.74rem; color: var(--ui-text-muted);">${s.role}</span>
        </span>
        <span class="agent-nav-pip ${st}" title="${stTitle}"></span>
      </button>
    `;
      }
    ).join("");
    specTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".agent-nav-btn");
      if (btn) renderSpecialist(btn.dataset.id || "plumb");
    });
    renderSpecialist(activeSpecialistId);
  }

  // 5-Layer Conceptual Architecture Stack
  const layersStack = $("#conceptual-layers-stack");
  if (layersStack) {
    layersStack.innerHTML = CONCEPTUAL_LAYERS.map(
      (l) => `
      <div class="surface-card cap-layer-card tone-${l.tone} interactive-glow">
        <div>
          <div class="cap-layer-tag">${l.num}</div>
          <h3 style="font-size: 1.1rem; margin-top: 6px;">${l.title}</h3>
        </div>
        <div>
          <p style="font-size: 0.86rem; color: var(--ui-text-secondary); line-height: 1.56; margin: 0;">${l.desc}</p>
          <div class="cap-layer-pills">
            ${l.pills.map((p) => `<span class="cap-pill">${p}</span>`).join("")}
          </div>
        </div>
      </div>
    `
    ).join("");
  }

  // Filterable Capability & Provider Matrix
  const capTbody = $("#capability-tbody");
  const renderCapMatrix = () => {
    if (!capTbody) return;
    const rows =
      activeCapFilter === "all"
        ? CAPABILITY_ROWS
        : CAPABILITY_ROWS.filter((r) => r.status === activeCapFilter);
    capTbody.innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td><strong>${r.area}</strong></td>
        <td><span class="status-badge ${r.status}"><span class="pip"></span>${r.statusLabel}</span></td>
        <td>${r.scope}</td>
        <td>${r.gov}</td>
      </tr>
    `
      )
      .join("");
  };
  if (capTbody) {
    renderCapMatrix();
    $$("[data-cap-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCapFilter = btn.dataset.capFilter || "all";
        $$("[data-cap-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderCapMatrix();
      });
    });
  }

  // Product & Trust FAQ Accordion (Canonical Bento Accordion Classes)
  const faqList = $("#public-faq-list");
  if (faqList) {
    faqList.innerHTML = PUBLIC_FAQS.map(
      (item, idx) => `
      <div class="surface-card question-item ${idx === 0 ? "open" : ""} interactive-glow">
        <button type="button" class="question-trigger" aria-expanded="${idx === 0}">
          <span class="question-title-wrap">
            <span class="question-num">0${idx + 1}</span>
            <span class="question-title-text">${item.q}</span>
          </span>
          <span class="question-icon" aria-hidden="true">+</span>
        </button>
        <div class="question-body-wrap">
          <div class="question-content">
            <p>${fmtRich(item.a)}</p>
          </div>
        </div>
      </div>
    `
    ).join("");

    faqList.addEventListener("click", (e) => {
      const btn = e.target.closest(".question-trigger");
      if (!btn) return;
      const parent = btn.closest(".question-item");
      if (!parent) return;
      const isOpen = parent.classList.contains("open");
      faqList.querySelectorAll(".question-item").forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".question-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        parent.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  }

  observeReveals();
})();
