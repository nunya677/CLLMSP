import { StudyDomain, PracticeQuestion } from './types';

export const GOVERNANCE_GLOSSARY = [
  {
    term: "NIST AI RMF",
    definition: "The National Institute of Standards and Technology's Artificial Intelligence Risk Management Framework. A voluntary handbook outlining the Govern, Map, Measure, and Manage functions for system compliance and safety."
  },
  {
    term: "ISO/IEC 42001:2023",
    definition: "The international standard defining requirements for establishing, implementing, maintaining, and continuously refining an Artificial Intelligence Management System (AIMS) within an organization."
  },
  {
    term: "EU AI Act",
    definition: "The European Union's comprehensive, risk-based AI regulatory framework. Extends legal compliance obligations across Unacceptable, High, Limited, and Minimal risk classifications."
  },
  {
    term: "Al Risk Assessment (AIA)",
    definition: "The formal evaluation process measuring an AI system's downstream threat profile, checking for bias patterns, alignment safety, and context leakage susceptibility across its lifecycle."
  },
  {
    term: "Responsible AI Principles",
    definition: "Guidelines ensuring machine learning deployments protect human rights, integrating Fairness, Accountability, Transparency, Safety, Privacy, and Security into development templates."
  },
  {
    term: "Model Registry/Inventory",
    definition: "A core enterprise database acting as a single point of truth tracking model assets, including version lineages, context limits, training data sources, and organizational controls."
  },
  {
    term: "Explainable AI (XAI)",
    definition: "The discipline of utilizing programmatic methods (e.g., SHM, LIME, or attention map logging) to ensure automated neural network outputs are understandable and auditable by humans."
  },
  {
    term: "Bias Auditing",
    definition: "The statistical practice of assessing model inputs, pre-training splits, and outcomes to detect and neutralize systematic demographic discrimination or disparate impact."
  },
  {
    term: "Data Minimization in LLMs",
    definition: "The regulatory rule restricting model ingestion (GDPR Art. 5), requiring designers to purge unused Personally Identifiable Information (PII) before loading documents into fine-tuning queues."
  },
  {
    term: "Human-Over-the-Loop (HOTL)",
    definition: "An operational oversight pattern where humans monitor macro system boundaries and behavioral trendlines, stepping in dynamically if model performance metrics fall below acceptable thresholds."
  }
];

export const GOVERNANCE_DOMAIN: StudyDomain = {
  id: 'domain_5_grc',
  name: 'Module 7: AI Governance, Risk, and Compliance',
  description: 'Master the principles of AI risk assessments, compliance operations, and institutional governance. Analyze the NIST AI Risk Management Framework (RMF), interpret ISO/IEC 42001 systems, map international legal mandates like the EU AI Act and GDPR, and construct robust organizational control registries.',
  approved: false,
  modules: [
    {
      id: 'mod_5_1_grc',
      title: 'Module 7.1: AI Governance Frameworks, NIST AI RMF, and ISO Standards',
      approved: false,
      concepts: [
        'The NIST AI Risk Management Framework (AI RMF 1.0)',
        'ISO/IEC 42001:2023 Artificial Intelligence Management System (AIMS)',
        'Responsible AI Principles in Architecture',
        'Organizational Controls and Model Registries'
      ],
      objective: 'Deconstruct the structural mechanisms of standard AI governance frameworks, explaining how to implement continuous compliance controls and organizational inventories.',
      lessonContent: `### Module 7.1: AI Governance Frameworks, NIST AI RMF, and ISO Standards

#### 1. The NIST AI Risk Management Framework (AI RMF 1.0)
Unlike traditional cyber security frameworks (e.g., NIST SP 800-53) which focus on binary access boundaries, the **NIST AI Risk Management Framework (AI RMF)** is explicitly designed to address the probabilistic, high-entropy nature of AI. Machine learning models exhibit emergent behaviors, semantic drift, and non-deterministic alignment vulnerabilities that static networks do not show.

The NIST AI RMF is organized around four macro functions:
- **GOVERN**: Establishes a culture of risk management across the institution. Aligns organizational goals with security policies, allocates resources, defines roles, and maps administrative ownership. This is the continuous foundation supporting all other functions.
- **MAP**: Analyzes the contextual boundaries of the AI lifecycle. Defines the operational scope, identifies the downstream users, maps the integration touchpoints with databases, and identifies potential adversarial vectors.
- **MEASURE**: Employs quantitative and qualitative metrics to evaluate AI systems. Tracks metrics for bias, accuracy, output drift, safety thresholds, and vulnerability susceptibility (such as prompt injections or training set contamination).
- **MANAGE**: Allocates resources to actively mitigate the identified risks on an ongoing basis. Implements technical safety baselines, deploys guardrails, sets up emergency rollback protocols, and monitors outputs.

#### 2. ISO/IEC 42001:2023 Standards (AIMS)
**ISO/IEC 42001** is the world's first formal international standard specifying requirements for an **Artificial Intelligence Management System (AIMS)**. It utilizes the standard high-level structure (HLS) shared by ISO 27001, making it highly compatible with existing corporate security systems.

An effective ISO/IEC 42001 audit checks for:
- **AI System Lifecycle Controls (Annex A.5)**: Verifying that all development phases (data sourcing, cleaning, hyperparameter optimization, alignment, testing, and degradation tracking) follow documented procedures.
- **Data for AI Systems (Annex A.8)**: Validating data collection, storage, lineage tracking, and compliance checkpoints, checking for both user consent and data contamination threats.
- **Continuous Performance Monitoring (Annex A.9)**: Requiring persistent metrics evaluation to verify that models conform to safety thresholds post-deployment.

#### 3. Responsible AI (RAI) Principles
Integrating RAI principles into system design moves ethics from subjective guidelines to concrete engineering requirements:
- **Fairness**: Ensuring training datasets are balanced to prevent disparate impact or discriminatory evaluations against protected demographic sectors.
- **Accountability**: Designating specific human owners, keeping cryptographic model cards, and preserving data lineage records to facilitate external audits.
- **Transparency**: Making AI behaviors traceable by logging validation parameters, disclosing model limits to end-users, and explaining algorithmic scoring.

#### Case Study A: Demographic Loan Bias Failure
A major fintech firm deployed a customized generative loan scoring model trained on historical underwriting logs. Due to unvetted historic data skew, the model learned to deny pre-approvals to specific demographic zip codes. 

Because the enterprise lacked a **MAP** or **MEASURE** function under NIST AI RMF, the drift went unnoticed for nine months. This resulted in a historic federal fair-lending enforcement penalty, widespread negative publicity, and a total rollback of the model architecture.

#### 4. Organizational Controls: Registries and Model Cards
To manage complex model sprawl, organizations must deploy standard governance registries:

\`\`\`
+--------------------------------------------------------------+
|                     ENTERPRISE MODEL CARD                    |
+--------------------------------------------------------------+
| Model Identifier:  clinical-diagnosis-gpt-v4                 |
| Model Lineage:     Fine-tuned LLaMA-3-70B on internal logs   |
| Scope & Boundaries: Clinical pre-screening. No direct Rx!     |
| Dataset Source:    Scribe logs (Purged of PII via GDPR-S)    |
| Evaluation Bias:   0.02 Disparate Impact Variance            |
| Primary Owners:    Dr. Sarah Jenkins (Lead ML Architect)     |
+--------------------------------------------------------------+
\`\`\`

A robust registry tracks active dependencies (e.g., base weights, fine-tuning checkpoints, customized system prompts, and api-keys), logging security compliance parameters, dependency drifts, and end-of-life timelines.`
    },
    {
      id: 'mod_5_2_grc',
      title: 'Module 7.2: Risk Assessment, AI Compliance, and Privacy Regulations',
      approved: false,
      concepts: [
        'The EU Artificial Intelligence Act (EU AI Act)',
        'privacy Rules: GDPR, HIPAA, and CCPA boundaries',
        'AI Risk Assessments: Methodology and Auditing',
        'Systematic Mitigations and Compliance Mapping'
      ],
      objective: 'Apply regulatory parameters and risk assessment procedures to evaluate AI model safety, aligning systems with high-stake legal boundaries.',
      lessonContent: `### Module 7.2: Risk Assessment, AI Compliance, and Privacy Regulations

#### 1. The European Union Artificial Intelligence Act (EU AI Act)
The **EU AI Act** is the global benchmark for AI regulation. It adopts a strictly product-centric, **risk-based regulatory classification**, meaning compliance requirements scale directly with the potential harm an AI system could cause.

The framework categorizes systems into four risk tiers:
- **UNACCEPTABLE RISK**: AI systems considered a clear threat to safety, livelihoods, and citizen rights are outright **prohibited**. Examples include cognitive behavior manipulation (toy voice-assistants encouraging self-harm), biometric categorization systems classifying protected characteristics, social scoring databases by governments, and untargeted scraping of facial images from CCTV or internet streams.
- **HIGH RISK**: Systems used in critical infrastructure, medical devices, educational grading, law enforcement, or employment screening. These systems are heavily regulated and subject to strict compliance benchmarks prior to market entry (e.g., mandatory conformity assessments, detailed logging, high trace explainability, and Human-in-the-Loop oversight).
- **LIMITED (OR SPECIFIC TRANSPARENCY) RISK**: Systems that interact directly with humans (such as general chatbots or image generators). Providers must notify users that they are interacting with an AI system, unless this is obvious.
- **MINIMAL RISK**: Spam filters or AI-powered video games. Most AI systems currently used fall into this category. They are subject to voluntary codes of conduct but face no mandatory legal rules.

#### 2. Global Privacy Regulations: GDPR and HIPAA Boundaries
Deploying models in highly regulated sectors forces strict adherence to privacy rules:
- **GDPR Article 22 (Automated Decision-Making)**: Grants data subjects the right not to be subject to a decision based solely on automated processing (such as model grading) if it produces legal effects. Systems must offer an opt-out pathway back to human review.
- **GDPR Article 5 (Data Minimization)**: Requires that personal training data is cleansed. Organizations must remove patient names or customer addresses before fine-tuning.
- **HIPAA Protected Health Information (PHI)**: Under HIPAA, feeding raw clinical charts into third-party, cloud-hosted LLM APIs without a signed Business Associate Agreement (BAA) is a severe privacy breach.

#### Case Study B: Secure Compliance Mapping Success
A healthcare provider deployed an AI assistant to summarize clinical patient sessions. High-level compliance mapping ensured the following:
1. **The System**: Classified as a **High-Risk** AI system under the EU AI Act due to diagnostic context.
2. **Technical Mitigation**: The provider deployed a local, isolated instance of a medical model inside an on-premise secure backend container with no external network routing.
3. **Data Protection**: Implemented a pre-processor scrubbing utility that automatically replaces HIPAA identifiers with random placeholder tokens before data is fed into the context window.
4. **Validation Trace**: Kept detailed, chronological logs of all attention outputs, making all machine-guided clinical suggestions fully auditable.

This systematic alignment minimized potential liabilities while protecting sensitive clinical patient charts.

#### Control Framework Compliance Mapping Reference
| Organizational Tool | NIST AI RMF Core Control | ISO/IEC 42001 Control | EU AI Act / GRC Alignment |
| --- | --- | --- | --- |
| **Model Registry** | GOVERN 1.1 / 1.2 (SOP Rules) | A.5.2 (System Record) | Art 51 (Model Registry Listing) |
| **Data Purging PIP** | MAP 1.5 (Privacy Checkpoint) | A.8.2 (Data Ingestion Audits) | GDPR Art 5 (Data Minimization) |
| **HITL Review Gates** | MANAGE 2.4 (Oversight Gates) | A.10.3 (System Oversight) | Art 14 (Mandatory Human Controls) |
| **Continuous Pen Check** | MEASURE 2.1 (Vulnerabilities) | A.9.3 (Model Drift Checks) | Compliance Certification Testing |

#### Exam Tip: EU AI Act Penalty Structure
*Keep in mind that violating the prohibited AI practices list under the EU AI Act carries the world's most severe tech compliance fines: up to €35,000,000 or 7% of the enterprise's worldwide annual turnover—whichever is HIGHER.*`
    }
  ]
};

export const GOVERNANCE_QUESTIONS: PracticeQuestion[] = [
  {
    id: "q_pr_grc_1",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "Which of the following describes the operational scope of the 'GOVERN' function inside the NIST AI Risk Management Framework (AI RMF 1.0)?",
    options: [
      "Running semantic scanning scripts on incoming user prompts to block DAN jailbreaks.",
      "Establishing organizational culture, administrative policy, least-privilege policies, and ownership metrics prior to model creation.",
      "Re-weighting deep neural net layers to eliminate model drift patterns dynamically.",
      "Encrypting weights files utilizing AES-GCM 256 keys at host endpoints."
    ],
    correctIndex: 1,
    explanation: "The GOVERN function under NIST AI RMF is the foundation of the framework. It defines organizational policies, sets up governance culture, maps responsibilities, and ensures organizational commitment to safety before and during AI lifecycle execution.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_grc_2",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "Under the EU AI Act, a model-driven system designed to automate educational grading and college admissions evaluations belongs to which risk category?",
    options: [
      "Unacceptable Risk, requiring immediate programmatic de-authorization.",
      "High Risk, subject to strict trace requirements, conformity testing, and Human-in-the-Loop oversight.",
      "Limited Risk, requiring only a simple pop-up warning message disclosing AI usage.",
      "Minimal Risk, completely exempt from regulatory verification standards."
    ],
    correctIndex: 1,
    explanation: "Educational grading and admissions systems are classified as High-Risk because they significantly impact an individual's career opportunities, and are subject to mandatory safety audits and human intervention controls under the EU AI Act.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_grc_3",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "In corporate governance, what does the 'MAP' function of the NIST AI RMF aim to produce?",
    options: [
      "A spatial visualization of the GPU cluster configurations on host virtual machines.",
      "An analytical characterization of the AI context window boundaries, downstream user impacts, baseline assumptions, and potential threat surfaces.",
      "A mathematical map of neural network gradients during model fine-tuning.",
      "A matrix mapping system IP addresses to database ports."
    ],
    correctIndex: 1,
    explanation: "The MAP function defines the operational system context: characterizing the boundaries, identifying human factors, defining operational intentions, and mapping potential threat vectors.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_grc_4",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "An organization is deploying an Artificial Intelligence Management System (AIMS) under ISO/IEC 42001:2023. What does Annex A.8 specifically require a security team to audit?",
    options: [
      "The physical temperature boundaries of server enclosures.",
      "The ingestion, lineage, quality controls, and consent metrics of data collections fed into machine learning pipelines.",
      "Reducing training sampling temperatures to absolute zero.",
      "Encrypting external backup drives with triple-DES keys."
    ],
    correctIndex: 1,
    explanation: "Annex A.8 of ISO/IEC 42001 targets 'Data for AI systems'. It mandates strict audits of dataset ingestion chains, preprocessing pipelines, lineage records, and the consent credentials of the underlying sources.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_grc_5",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "A company wishes to customize an LLM with proprietary customer records. What is the safest way to structure this process in adherence with GDPR's Data Minimization requirement?",
    options: [
      "Ingesting the entire customer database and relying on system instructions to ignore names.",
      "Running an offline pre-processor script to scrub and strip all Personally Identifiable Information (PII) from dynamic summaries prior to model fine-tuning.",
      "Encrypting model checkpoints using public-key cryptography.",
      "Enforcing rate-limiting at client web browser portals."
    ],
    correctIndex: 1,
    explanation: "Data Minimization requires stripping all non-essential PII prior to data processing. Employing an offline scrubber ensures sensitive customer records do not become embedded in the model weights.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_grc_6",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "What is the maximum financial penalty specified under the EU AI Act for an enterprise that deploys a prohibited AI practice (such as untargeted facial image scraping)?",
    options: [
      "Up to €1,000,000 flat penalty.",
      "Up to €10,000,000 or 2% of annual global turnover.",
      "Up to €35,000,000 or 7% of global annual turnover, whichever is HIGHER.",
      "No financial penalties, restricted strictly to corrective warning notices."
    ],
    correctIndex: 2,
    explanation: "The EU AI Act specifies severe fines for violating prohibited AI practices: up to €35,000,000 or 7% of worldwide annual turnover (whichever is higher), enforcing strong compliance incentives for enterprises.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_grc_7",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "Which pattern represents a 'Prohibited AI Practice' under Article 5 of the EU AI Act?",
    options: [
      "Deploying conversational generative chat engines designed to answers sports trivial queries.",
      "The deployment of government-operated real-time biometric categorization systems that target and profile individuals based on protected credentials.",
      "Analyzing satellite imaging data using convolutional neural networks.",
      "Automating warehouse robotic shipping labels."
    ],
    correctIndex: 1,
    explanation: "Real-time remote biometric profiling of protected social segments represents a Prohibited AI Practice under Article 5 due to high civil rights and privacy violation concerns.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_grc_8",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "Under GDPR Article 22, what rights do data subjects hold when confronting an automated system like an AI resume-grading engine?",
    options: [
      "The right to read the model's primary weight values.",
      "The right to obtain human intervention, express their point of view, and contest automated decisions that produce legal or significant impacts.",
      "The right to demand the system be retrained from scratch.",
      "The right to download the model's source code."
    ],
    correctIndex: 1,
    explanation: "GDPR Article 22 protects individuals from purely automated decisions. Users must be provided an accessible mechanism to contest automated results and obtain direct human review.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_grc_9",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "What is an Al 'Model Card' as popularized by Mitchell et al. inside enterprise organizational controls?",
    options: [
      "A hardware component used to accelerate training speed.",
      "A structured disclosure document detailing a model's operational scope, training sources, evaluation metrics, limitations, and bias audit profiles.",
      "A credit voucher used to purchase API tokens.",
      "A physical smartcard containing model encryption keys."
    ],
    correctIndex: 1,
    explanation: "Model Cards are essential governance tools. They provide a standardized structure disclosing model limitations, parameters, data lineages, and bias benchmarks to maintain transparency and compliance.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_grc_10",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "A compliance auditor discovers an AI startup trains their financial advisor engine on scraped public customer chats without verification. Which audit failure has occurred?",
    options: [
      "A violation of the ISO 14001 environmental standard.",
      "A data lineage and consent tracking failure under ISO/IEC 42001 (Control Annex A.8).",
      "Model inversion due to public API exposure.",
      "Overfitting on high-rank tensor splits."
    ],
    correctIndex: 1,
    explanation: "Failing to trace the lineage and verify legal consent of training datasets is a direct non-compliance under Annex A.8 of ISO/IEC 42001, exposing the firm to legal liabilities.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_grc_11",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "In the NIST AI RMF, what is the primary distinction between the 'MEASURE' and 'MANAGE' functions?",
    options: [
      "MEASURE compiles metrics and tests boundaries; MANAGE allocates resources and implements operational mitigations to handle identified risks.",
      "MEASURE is performed under on-premise setups, whereas MANAGE is unique to third-party cloud environments.",
      "MEASURE is unique to developers; MANAGE is performed solely by legal counsel.",
      "MEASURE requires custom Python scripts, while MANAGE relies on manual spreadsheet tracking."
    ],
    correctIndex: 0,
    explanation: "MEASURE evaluates systems quantitatively or qualitatively against safety metrics, whereas MANAGE is the active allocation of security controls and risk-mitigation measures in daily operations.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_grc_12",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "A company wants to verify compliance with GDPR’s Right to be Forgotten (Article 17) for dynamic customer data. Why does this represent a complex challenge for deep learning architectures?",
    options: [
      "Model parameters are encrypted using SHA-256.",
      "Because neural network parameter weights are highly opaque and holistic; you cannot easily extract or 'delete' the specific pathways created during training by a single user's data.",
      "Because models automatically recreate deleted records using similarity vectors.",
      "Because API providers are legally forbidden from deleting stored vectors."
    ],
    correctIndex: 1,
    explanation: "The opaque and holistic nature of neural weights makes selective data erasure practically impossible without retraining. Retraining models represents a significant operational cost, creating a compliance challenge.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_grc_13",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "A hospital introduces an LLM assistant to write draft clinical prescriptions. What is the most critical organizational control required under both HIPAA and EU AI Act (High-Risk category)?",
    options: [
      "Setting the model's default sampling temperature to precisely 0.5.",
      "A strict Human-in-the-Loop check where a licensed physician must review, edit, and sign off on every draft prescription before delivery.",
      "Utilizing deep ensemble learning over medical databases.",
      "Compressing the medical model weights using weight pruning."
    ],
    correctIndex: 1,
    explanation: "Clinical diagnostics and treatment applications are high-stakes. A formal Human-in-the-Loop (HITL) gate ensures clinical decisions are verified by qualified professionals before any real-world impact.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_grc_14",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "What is Explainable AI (XAI) and why is it a primary legal requirement under Article 13 (Transparency) of the EU AI Act?",
    options: [
      "A technical methodology explaining how to write prompt delimiters.",
      "A set of methods ensuring AI actions and decision criteria are explainable to human users, enabling them to understand, audit, and contest automated determinations.",
      "An automated optimizer that updates model code comments during compilations.",
      "A legal disclosure identifying the cloud hosting data center address."
    ],
    correctIndex: 1,
    explanation: "Explainable AI (XAI) provides transparency. High-risk systems must present clear context so that human overseers can audit, understand, and correct the metrics behind a model's outputs.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_grc_15",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "A developer wishes to ensure their third-party API integration (e.g., using OpenAI or Gemini wrappers) does not violate HIPAA controls. What must be established first?",
    options: [
      "Enforcing rate-limiting restrictions on the host router.",
      "Ensuring the API provider executes a signed Business Associate Agreement (BAA) confirming HIPAA-compliant on-site host isolation.",
      "Adding a clause in the prompt: 'Please do not output healthcare secrets'.",
      "Using SHA-256 to hash all client user input strings directly in the browser."
    ],
    correctIndex: 1,
    explanation: "A Business Associate Agreement (BAA) is a mandatory legal contract under HIPAA. It ensures third-party cloud-based API vendors comply with strict security requirements to protect patient privacy.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_grc_16",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "Which statistical metric can an AI governance lead employ to quantitatively audit and monitor disparate impact and demographic bias in automated credit decision systems?",
    options: [
      "The Mean Squared Error.",
      "The Demographic Parity Ratio (evaluating selection rates across protected demographic parameters).",
      "The Cosine Similarity score of dynamic query embeddings.",
      "The neural learning rate during backpropagation loops."
    ],
    correctIndex: 1,
    explanation: "The Demographic Parity Ratio is a standard quantitative metric in AI auditing. It evaluates if selection rates are equitable across protected social categories.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_grc_17",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "In the context of the OECD Principles on Artificial Intelligence, what does the principle of 'Robustness, Security and Safety' mandate?",
    options: [
      "Making all model source codes available to the public.",
      "Ensuring AI systems are robust, secure, and safe throughout their entire lifecycle, with structural risks managed continuously.",
      "Limiting training epochs to exactly 10.",
      "Converting all models to run exclusively on local devices."
    ],
    correctIndex: 1,
    explanation: "This OECD principle focuses on security. It requires organizations to assess, manage, and mitigate safety risks continuous across system development, runtime operations, and end-of-life.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_grc_18",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "Which design pattern is an organic control preventing lateral network moves in a zero-trust model registry architecture?",
    options: [
      "Allowing model servers to query local directories globally.",
      "Running model containers in completely isolated subnets under micro-segmentation, authorizing API access strictly via fine-grained ephemeral JWT authentication.",
      "Declaring model systems exempt from firewall oversight.",
      "Saving all system access credentials in plain text files inside vector database folders."
    ],
    correctIndex: 1,
    explanation: "Micro-segmentation and short-lived JWT authentication enforce the Principle of Least Privilege, preventing a compromised system from accessing other database networks.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_grc_19",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "An auditor is evaluating a high-stakes clinical diagnostic assistant under ISO/IEC 42001. Which document serves as the formal foundation specifying scope, boundaries, and organizational policies?",
    options: [
      "The Python requirements.txt file.",
      "The Artificial Intelligence Management System (AIMS) Policy Document.",
      "The developer's SSH key pair.",
      "The base model weights configuration schema."
    ],
    correctIndex: 1,
    explanation: "Under ISO 42001, the AIMS Policy Document defines boundaries, organizational controls, risk thresholds, and compliance targets for auditing purposes.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_grc_20",
    domainId: "domain_5_grc",
    domainName: "Module 7: AI Governance, Risk, and Compliance",
    question: "A government agency uses AI to process immigration applications. Under GDPR, what compliance assessment is mandatory prior to deploying this system?",
    options: [
      "A simple unit test in the Python executor.",
      "A detailed Data Protection Impact Assessment (DPIA) addressing systematic risk and automated scoring impacts.",
      "An environmental impact assessment measuring GPU cooling performance.",
      "A marketing survey measuring end-user NPS scoring."
    ],
    correctIndex: 1,
    explanation: "Immigration scoring uses high-impact automated tracking on sensitive data. Under GDPR, a Data Protection Impact Assessment (DPIA) is legally mandated to identify and mitigate privacy risks before launch.",
    difficulty: "Expert"
  }
];
