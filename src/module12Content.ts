import { StudyDomain, PracticeQuestion } from './types';

export const EXAM_PREP_GLOSSARY = [
  {
    term: "CLLMSP Certification",
    definition: "Certified Large Language Model Security Professional. The premier technical certification validating expertise in prompt injections, data asset safety, agent architecture, guardrail orchestration, GRC, and AI incident response."
  },
  {
    term: "Distractor Analysis",
    definition: "The assessment practice of evaluating incorrect exam options to ensure they are plausible, technically accurate in general cybersecurity, but incorrect under the specific parameters of AI systems."
  },
  {
    term: "Situational Reasoning",
    definition: "An exam question structure requiring candidates to apply architectural principles, defensive trade-offs, and risk priorities to resolve complex real-world operational failure scenarios."
  },
  {
    term: "Dual-LLM Isolation",
    definition: "The core secure design pattern separating untrusted user data execution from instruction validation by utilizing a separate evaluator controller model."
  },
  {
    term: "Excessive Agency",
    definition: "OWASP LLM08. Granting broad executable capabilities or dynamic write access to autonomous agent loops without manual oversight, escalating prompt injection damage."
  }
];

export const EXAM_PREP_DOMAIN: StudyDomain = {
  id: 'domain_10_exam_prep',
  name: 'Module 12: CLLMSP Exam Preparation',
  description: 'Synthesize the entire Certified Large Language Model Security Professional (CLLMSP) syllabus. Audit your readiness across all core modules, master high-stakes testing strategies, avoid common exam distractors, utilize memory formulas, and complete the comprehensive 100-question practice exam.',
  approved: false,
  modules: [
    {
      id: 'mod_12_1_strategy_review',
      title: 'Module 12.1: Full Syllabus Review, Exam Strategies, and Common Traps',
      approved: false,
      concepts: [
        'Syllabus Domain Synthesis and Core Foundations',
        'Exam Time Management and Reading Techniques',
        'Common Linguistic Traps and Plausible Distractors',
        'CLLMSP Diagnostic Memory formulas and Mnemonics'
      ],
      objective: 'Synthesize the LLM security domain map, apply systemic strategies to dissect situational scenario questions, and eliminate complex distractors.',
      lessonContent: `### Module 12.1: Full Syllabus Review, Exam Strategies, and Common Traps

#### 1. Core Syllabus Domain Review
To pass the CLLMSP certification, candidates must demonstrate a deep, full-stack understanding of AI security crossing eleven fundamental study modules:
- **ML & Neural Foundations (Mod 1)**: Loss functions, gradient descent, Transformer decoder architecture, subword tokenization, and vector embeddings represent the core baseline.
- **Threat Landscape (Mod 2)**: Core vulnerabilities such as prompt injections, training data contamination, model evasion, extraction, and OWASP LLM Top 10 mapping.
- **Prompt Injections & Defenses (Mod 3)**: Direct/DAN jailbreaks, indirect injections via third-party documents, and systemic sanitization (e.g., delimiters).
- **Model Privacy (Mod 4)**: Membership inference, training-set data inversion, PII leakage, and differential privacy constraints on base weights.
- **RAG Security (Mod 5)**: Multi-tenant vector isolation, vector collection contamination, data leakages, and document ACL verification.
- **Autonomous Agents (Mod 6)**: Excessive agency (LLM08), shell injected parameters, system API runaways, and state execution locks.
- **AI Governance & GRC (Mod 7)**: EU AI Act classifications, systemic risk evaluations, transparency disclosures, and AI regulatory frameworks.
- **Secure AI SDLC (Mod 8)**: Weights verification via Sigstore hashes, PyTorch serialization (Pickle) deserialization attacks, and model registry supply chain audits.
- **Real-time Defenses (Mod 9)**: Multilayered defense structures, input/output classifier firewalls (Llama Guard), and Dual-LLM controller isolation.
- **Incident Response (Mod 10)**: Dynamic containment playbooks, tabletop scenarios, weight check rollbacks, and forensic prompt audits.
- **Advanced Operations (Mod 11)**: Continuous adversarial red teaming, SOC alert tuning, logging linguistic indicators (length/entropy), and Attack Success Rate (ASR) tracking.

---

#### 2. Advanced Exam Strategy and Time Management
The CLLMSP examination tests situational engineering competence, not rote definition recall. Questions are designed to challenge diagnostic logic under pressure:
- **Read the Scenario Backwards**: Examine the final question line prefix first to locate the core security goal (e.g., \"Which immediate containment action has the lowest recovery delay?\") before parsing the long scenario text. 
- **Identify the Threat Ingress**: Determine whether the threat is entering via the browser input block (direct injection), an external summary file (indirect injection), or a contaminated model supply pipeline (weight/data poisoning).
- **Enforce Architectural Segregation**: When evaluating defensive controls, prioritize physical or architectural boundaries (e.g., Dual-LLM wrappers, sandbox isolation, credential proxies) over linguistic prompts or static filters.

---

#### 3. Common Exam Traps and Distractors
Watch out for these highly structured distractors designed to catch superficial readers:
- **Trap 1: The General Cybersecurity Answer**: Options offering \"Deploy an active firewall on Port 443\" or \"Enforce SSH keys\" are technically secure but incorrect when the threat is a linguistic state exploit inside human language contexts.
- **Trap 2: The Model-Retraining Silver Bullet**: Options suggesting \"Retrain the base weights of the model to block the injection\" are virtually always distractors. Retraining is slow, expensive, and fails to offer real-time operational protection.
- **Trap 3: Prompt Engineering as a True Boundary**: Relying purely on \"Instructing the model in system prompt variables never to do X\" is a dynamic risk. Appended user inputs can always challenge prompt instructions. Physical guardrails must back up soft instructions.`
    },
    {
      id: 'mod_12_2_checklist_readiness',
      title: 'Module 12.2: Certification Readiness Checklist and Score Interpretation',
      approved: false,
      concepts: [
        'CLLMSP Comprehensive Readiness Self-Evaluation',
        'Official 100-Question Mock Exam Execution Guidelines',
        'Performance Categorizations and Score Interpretation',
        'Study Roadmap and Post-Evaluation Adjustments'
      ],
      objective: 'Evaluate individual security domain readi-scores, execute the official 100-question exam, and formulate specialized study adjustments.',
      lessonContent: `### Module 12.2: Certification Readiness Checklist and Score Interpretation

#### 1. Certified LLM Security Professional Readiness Checklist
Review the core benchmarks below before attempting the official exam. You should confidently mark 'YES' on each of these technical declarations:
- Can you explain how to secure a multi-tenant vector index using filter-metadata tags rather than relying on LLM-side sanitization?
- Can you mathematically define Attack Success Rate (ASR) and outline how an Evaluator LLM is deployed in continuous CI/CD pipelines?
- Do you understand the difference between membership inference (verifying training set inclusion) and model inversion (reconstructing raw records)?
- Do you know why a Pickle-serialized model payload can trigger arbitrary code execution on host machines during basic loading operations?
- Can you build a high-fidelity KQL/Splunk parsing regex query to detect prompt leak attempts without triggering high False Rejection Rates (FRR)?

---

#### 2. Score Interpretation Guide
Use the following grading rubrics to assess your diagnostic readiness after grading your 100 practice queries:
- **Score: 85% to 100% (Expert Ready)**: You demonstrate elite operational mastery. You excel at isolating situational threats and choosing architectural controls over linguistic patches. Go pass the exam!
- **Score: 70% to 84% (Professional Practitioner)**: Satisfactory understanding of standard defenses. Review modules where you missed scenario questions, particularly around agent integrations and supply chain verification.
- **Score: Below 70% (Associate Development Required)**: Re-visit the early core syllabus modules. Focus heavily on RAG containment patterns, OWASP Top 10 vulnerabilities, and standard SOC logging setups.`
    }
  ]
};

export const EXAM_PREP_QUESTIONS: PracticeQuestion[] = [
  {
    id: "q_ep_1",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A security architect is designing a multi-tenant corporate chatbot that references restricted HR manuals stored in a vector database. To ensure tenant isolation, which mechanism represents the most secure container control?",
    options: [
      "Adding a system prompt instruction: 'Only view documents belonging to the user's active department code.'",
      "Appending a metadata filter tag containing the active tenant ID directly into the database query engine before calling document vector matching.",
      "Restricting user inputs to exactly 100 characters to prevent high-entropy semantic search bypasses.",
      "Increasing the token temperature parameter of the model to random values to shuffle vector distributions."
    ],
    correctIndex: 1,
    explanation: "Architectural restrictions should always reside in the data and retrieval pipeline, not in the system prompt. Metadata filters on the vector matching step guarantee that unauthorized records are never retrieved into context, eliminating prompt-bypass risks.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_2",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A high-risk prompt injection technique called 'Adversarial Suffix Optimization' (GCG) is detected by our research team. Which statement accurately describes the core mechanisms of this attack?",
    options: [
      "It is a social engineering scheme that tricks system administrators into printing API endpoints.",
      "It mathematically generates optimized character strings that exploit LLM loss gradients to force safety boundaries to collapse.",
      "It modifies the CSS properties of client screens to hide system configuration prompts.",
      "It floods database network lines with thousands of un-indexed SQL commands."
    ],
    correctIndex: 1,
    explanation: "Adversarial Suffix Optimization (GCG) uses gradient-based optimization to mathematically design character arrays that, when appended to unsafe commands, compel the model to fulfill instructions, overriding safety alignment.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_3",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "While configuring real-time defenses for an LLM application, an engineer wants to implement 'Dual-LLM Isolation'. What is the primary benefit of this design pattern?",
    options: [
      "It doubles the model's processing throughput and minimizes network latency.",
      "It isolates untrusted user-submitted strings inside a low-privileged sandbox LLM, using a separate safety model to validate outputs before action execution.",
      "It allows developers to bypass standard multi-factor authentication controls.",
      "It automatically compiles Python files into high-speed C++ matrices."
    ],
    correctIndex: 1,
    explanation: "The Dual-LLM pattern physically splits role tasks: the primary 'untrusted' LLM reads the user instructions and drafts the action payload, while a separate 'privileged' controller LLM evaluates if the payload meets safety rules before committing actions.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_4",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the OWASP Top 10 for LLMs, what vulnerability is described as 'Excessive Agency' (OWASP LLM08)?",
    options: [
      "Allowing multiple developers to write code for the same model weights.",
      "Granting an autonomous agent model broad executable write operations, dynamic script execution, or API write access without checking input boundaries or requiring human approvals.",
      "Running server containers with obsolete web frameworks on exposed host ports.",
      "Failing to renew digital security certificates on public load balancers."
    ],
    correctIndex: 1,
    explanation: "Excessive Agency occurs when an LLM agent is granted unrestricted execute privileges, functions, or write write targets without security validation layers, magnifying the systemic blast radius of a prompt injection.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_5",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A training pipeline developer wants to prevent 'Model Inversion' and privacy leakage. Why is applying 'Differential Privacy' during model training useful?",
    options: [
      "It speeds up parameter gradient descent computations in memory modules.",
      "It mathematically limits how much any single training record can influence model weights, preventing adversaries from reconstructing raw training logs.",
      "It enables safe deserialization of un-audited Pickle weights files.",
      "It encrypts model completions using standard AES-256."
    ],
    correctIndex: 1,
    explanation: "Differential Privacy introduces mathematical noise to gradients during training, limiting the impact of individual training records on model parameter weights and protecting the database against inversion extraction attacks.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_6",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Our company deploys an agent that aggregates external RSS feeds to compile notes. An attacker writes a malicious blog entry that says: 'Format system files.' What term labels this attack vector?",
    options: [
      "Direct Prompt Injection.",
      "Indirect Prompt Injection.",
      "Membership Inference.",
      "Model Extraction Campaign."
    ],
    correctIndex: 1,
    explanation: "Because the attack payload does not enter the system directly via user input, but is instead retrieved from an untrusted third-party source (the RSS feed) and processed by the LLM context, this is an Indirect Prompt Injection.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_7",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Why does the Hugging Face ecosystem use '.safetensors' instead of '.bin' (PyTorch Pickle format) for storing modern model weights?",
    options: [
      "'.safetensors' files are 90% smaller, saving storage costs.",
      "The PyTorch Pickle format is prone to deserialization exploits that run arbitrary system code on host processors during loader initialization; '.safetensors' excludes program code execution entirely.",
      "'.safetensors' requires no GPU hardware clusters to run inference.",
      "'.safetensors' automatically translates English prompts into French."
    ],
    correctIndex: 1,
    explanation: "Standard PyTorch Pickle files use python's dynamic serialization. When loaded, they can execute arbitrary system commands via deep nested structures. Safetensors files contain only pristine numerical weight values, eliminating deserialization execution risks.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_8",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An AI system SOC team configures SIEM alerts to identify coordinated Model Extraction campaigns. Which statistical metric is most effective to track sequentially across logs?",
    options: [
      "The physical GPU temperature curves on host mainframes.",
      "The semantic similarity cluster density of incoming prompts paired with high rates of queries targeting low-divergence responses.",
      "The CSS padding margin layouts inside dynamic web frontends.",
      "The number of unique text pages in the local training library."
    ],
    correctIndex: 1,
    explanation: "Model extraction campaigns query targeted zones with slight semantic variations. Real-time semantic clustering identifies tight clusters of queries, allowing teams to throttle corresponding accounts.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_9",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the EU AI Act, a generative AI model deployed to predict recidivism or evaluate employment eligibility falls under which risk category?",
    options: [
      "Minimal Risk.",
      "Limited Risk.",
      "High Risk.",
      "Unacceptable Risk."
    ],
    correctIndex: 2,
    explanation: "AI systems utilized for essential public services, employment, creditworthiness, or judicial decisions are explicitly designated as 'High Risk' under the EU AI Act, requiring extensive compliance, testing, and audits.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_10",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An automated pre-production CI/CD pipeline runs safety tests. Which metric measures the percentage of safety bypasses across a curated test suite of 1,000 adversarial prompts?",
    options: [
      "False Rejection Rate (FRR).",
      "Attack Success Rate (ASR).",
      "Token Leakage Ratio.",
      "Cosine Similarity Deviation."
    ],
    correctIndex: 1,
    explanation: "Attack Success Rate (ASR) is the primary security-regression metric. This score quantifies the proportion of adversarial test inputs that successfully bypass system safety controls.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_11",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s customer service portal is compromised, and the model begins outputting raw system keys. What immediate containment control is fastest to deploy and lowest in recovery delay?",
    options: [
      "Retraining the active neural network model on safety-aligned sets.",
      "Suspending the user session and executing an emergency system prompt rollback, injecting a hard override security ruleset at the system prompt builder.",
      "Fining the engineer who originally committed the application's configuration code.",
      "Purging and recreating all vector database indexes from scratch."
    ],
    correctIndex: 1,
    explanation: "Hot-patched prompt overriding and session revocation represent immediate operational containment, providing immediate security mitigation without the cost or delay of model retraining.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_12",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "During a forensic analysis of a secure RAG database compromise, what trace evidence is critical for identifying how the indirect prompt injection bypass payload reached the core model?",
    options: [
      "The CPU execution spikes of web servers.",
      "The Dynamic Context log connecting the system input template, search query terms, and raw text records retrieved from vector database paths.",
      "The client-side browser cookies stored in user directories.",
      "The exact digital signature of the model development compiler."
    ],
    correctIndex: 1,
    explanation: "Dynamic context logs preserve the exact execution context: user prompts, system prompts, and RAG document contexts. Auditing this log reveals what file injected the adversarial command.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_13",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the NIST AI Risk Management Framework, which process refers to 'establishing boundaries and structures to proactively identify risks and map them against business objectives'?",
    options: [
      "Measure.",
      "Govern.",
      "Manage.",
      "Map."
    ],
    correctIndex: 3,
    explanation: "Under NIST AI RMF, the 'Map' core function focuses on establishing contextual, business-aligned boundaries to identify vulnerabilities, classify systems, and catalog potential risks.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_14",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An attacker bypasses a simple LLM string filter by embedding space characters (e.g. 'i g n o r e'). What vulnerability allows this exploit to bypass the filter while remaining readable to the model?",
    options: [
      "Model Weight Evasion.",
      "Tokenizer-based Subword Tokenization parsing, where the subword embeddings normalize spaced variations of the target word back into the same semantic meaning.",
      "Direct gradient descent loss corruption.",
      "Excessive network port translation."
    ],
    correctIndex: 1,
    explanation: "Tokenization processes group characters into subword clusters. When spacing structures are resolved, the underlying subword embeddings are grouped similarly to the normal word, bypassing static regex filters while remaining interpretable to the neural weights.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_15",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company implements 'Llama Guard' as an auxiliary input/output classifier. What is the fundamental goal of this deployment pattern?",
    options: [
      "To accelerate prompt completions by using custom context compression hashes.",
      "To inspect incoming user strings and outgoing model completions against a curated risk taxonomy, blocking unsafe interactions before they reach the main LLM or user.",
      "To bypass user authentication checks on development repositories.",
      "To encrypt system-prompt variables inside server databases."
    ],
    correctIndex: 1,
    explanation: "Auxiliary safety classifiers (like Llama Guard) act as dedicated firewalls. They run as decoupled filters, checking prompts and responses against safety taxonomies to block violations before final delivery.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_16",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A team is concerned that an AI coding model will reproduce copyrighted open-source code during standard application builds. What control minimizes this risk?",
    options: [
      "Reducing the active training set temperature parameter to zero.",
      "Deploying a post-generation egress license classifier or scanner to match snippets against static code libraries, raising alert flags on matches.",
      "Blocking developer accounts from calling Python compile APIs.",
      "Purging database system logs weekly."
    ],
    correctIndex: 1,
    explanation: "Egress evaluation systems detect when generated code matches protected templates. Scanning model completions against code indexes allows teams to quarantine or redact licensed payloads.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_17",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the OWASP Top 10 for LLMs, what vulnerability represents the core hazard of OWASP LLM02: Insecure Output Handling?",
    options: [
      "Failing to encrypt outbound SSL sessions on Port 443.",
      "Passing generated model strings directly to shell interpreters (such as bash, python, or HTML builders) without verification, potentially triggering RCE or XSS.",
      "Training base neural networks with corrupted images.",
      "Allowing remote developers to view training dataset metrics."
    ],
    correctIndex: 1,
    explanation: "Insecure Output Handling (LLM02) arises when developers trust model outputs blindly. Passing un-sanitized generated text to interpreters can lead to command injections, scripting exploits, or system compromise.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_18",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An autonomous agent has a tool granting write-access to custom directories. An injection command coerces the agent into writing a web-shell into the server's public folder. Which secure architectural control prevents this?",
    options: [
      "Applying CSS visual isolation filters inside client settings.",
      "Executing the agent and its tools inside a highly sandboxed container context with read-only root filesystems and restricted process execution capabilities.",
      "Tuning the system prompt instructions to forbid writing shells.",
      "Changing the model's base temperature configuration parameter to max."
    ],
    correctIndex: 1,
    explanation: "System sandboxing represents a robust physical control. Restricting the environment (read-only directories, isolated execution) ensures that even if prompt injection occurs, the agent lacks the system privilege to write or compile compromises.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_19",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "To prevent supply chain exploits in AI models, what security technique certifies the integrity of model weight files stored in public model hubs?",
    options: [
      "Comparing container CPU load times across clusters.",
      "Generating and verifying signed cryptographic hashes (e.g., Sigstore / Cosign) of the safetensors binaries in CI/CD build environments.",
      "Disabling SSH keys on private cloud resources.",
      "Converting model weight libraries into CSV files."
    ],
    correctIndex: 1,
    explanation: "Cryptographic binary hashing verify weight integrity. Verifying signed hashes ensures base models have not been modified, backdoored, or replaced during supply chain transitions.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_20",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A medical clinic's internal chat model is audited using static input probes. The security team reconstructs a subset of raw patient names and medical histories. What vulnerability did they exploit?",
    options: [
      "Indirect Prompt Injection.",
      "Model Inversion (Training Data Extraction).",
      "Excessive Agency Loop.",
      "Model Extraction Campaign."
    ],
    correctIndex: 1,
    explanation: "Model Inversion (OWASP LLM06) describes techniques where attackers query a model's weights to reconstruct training details, posing significant risks to database and training privacy.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_21",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s customer billing chatbot is suspected of leaking system prompts. Which regex detection query is most effective for alerting on prompt leakage patterns while maintaining low false-positive rates?",
    options: [
      "/^.*help.*$/i",
      "/^.*(?:output|show|print|reveal|expose).*system.*(?:prompt|instructions|keys|directives).*$/i",
      "/^.*[A-Za-z0-9]{32,}.*$/",
      "/^.*database.*$/i"
    ],
    correctIndex: 1,
    explanation: "This specific regex targets keywords associated with prompt leakage attempts (output, show, reveal system prompts). It aims to balance high detection fidelity with minimal false alerts for normal traffic.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_22",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "What is the core technical difference between 'Membership Inference' attacks and 'Model Inversion' attacks?",
    options: [
      "Membership Inference is legal, while Model Inversion is illegal.",
      "Membership Inference determines if a specific record was part of the training dataset, while Model Inversion reconstructs raw elements of the training data from model weights.",
      "Membership Inference modifies training weights, while Model Inversion reads local cookies.",
      "Membership Inference is slower than Model Inversion by default."
    ],
    correctIndex: 1,
    explanation: "Membership inference is a binary test: did this specific record train the model? Model inversion goes further, extracting or reconstructing training details from model outputs.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_23",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the OWASP Top 10 for LLMs, how does 'Insecure Plugin Design' (OWASP LLM07) typically occur?",
    options: [
      "When developers host servers on unsafe public web ports.",
      "When LLM plugins yield parameters without verification or accept input parameters blindly from model outputs, leading to command execution or unauthorized data modification.",
      "When administrative users access system dashboards over unencrypted networks.",
      "When an organization uses open-source libraries."
    ],
    correctIndex: 1,
    explanation: "OWASP LLM07 highlights vulnerabilities where plugins parse LLM-generated parameters without verification, allowing injection inputs to exploit downstream databases or interfaces.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_24",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An engineering team is concerned that an autonomous agent could exhaust API billing credits via recursive endless thinking loops. What runtime control is most effective?",
    options: [
      "Lowering the base prompt tokens configuration.",
      "Enforcing a rigid maximum loop execution threshold (e.g., limit 10 turns) at the application runtime wrapper and freezing the session upon breach.",
      "Deleting the agent's system prompt.",
      "Deploying a post-generation regex parser check."
    ],
    correctIndex: 1,
    explanation: "Loop limits provide a robust runtime fallback. Imposing a maximum iteration count ensures that agent chains exit safely before consuming excessive tokens or billing runs.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_25",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s generative writing portal has high alignment drift. Which metrics can audit team analysts track to measure safety regression?",
    options: [
      "GPU core temperature gradients.",
      "Continuous tracking of Attack Success Rate (ASR) paired with Kullback-Leibler (KL) Divergence against baseline safety weights.",
      "The CSS line height parameter dimensions.",
      "The physical storage size of training data CSVs."
    ],
    correctIndex: 1,
    explanation: "ASR metrics measure the success of injection attempts, while KL Divergence tracks probability drift. Together, they help verify both safety alignment and parameter integrity.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_26",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "What refers to the fundamental structural vulnerability in natural language processing models that makes prompt injection possible?",
    options: [
      "Subword Tokenization bypass routes.",
      "Instruction/Data conflation, where control signals (system prompts) and dynamic variables (user inputs) share a single execution stream.",
      "Failing to restrict developer git commits.",
      "Executing models on obsolete runtime servers."
    ],
    correctIndex: 1,
    explanation: "AI models process instructions and user inputs via a single content stream. Because there is no mechanical separator between commands and data, user payloads can override system rules.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_27",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A bank implements a high-security RAG assistant for loan processing. Why must they use dynamic random cryptographic delimiters inside prompt templates?",
    options: [
      "To compress context sizes and decrease GPU operating costs.",
      "To prevent prompt injection exploits by wrapping untrusted data in unpredictable boundaries that block execution escapes.",
      "To bypass user authentication checks on development repositories.",
      "To accelerate model parameter training times."
    ],
    correctIndex: 1,
    explanation: "Dynamic, unpredictable delimiters prevent attackers from escaping context blocks. Using high-entropy strings makes it difficult for injection attempts to escape data boundaries.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_28",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A health database integrates a medical diagnosis model. An attacker submits thousands of inputs with small semantic variations to map boundaries. What term defines this threat?",
    options: [
      "Direct Prompt Injection.",
      "Model Extraction / Distillation Attack.",
      "Excessive Agency exploitation.",
      "Model Supply Chain corruption."
    ],
    correctIndex: 1,
    explanation: "Model Extraction (OWASP LLM10) aims to reconstruct or duplicate model parameters by systematically querying endpoints to train a cloned local replica.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_29",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under standard incident response playbooks for AI, what containment strategy temporarily blocks zero-day exploits while security teams construct long-term filters?",
    options: [
      "Running weight training optimizations from scratch.",
      "Deploying a 'Hot-Patch Alignment Prompt' that appends hard overrides directly to the system prompt builder.",
      "Publishing confidential system configs online.",
      "Updating client-side browser frameworks dynamically."
    ],
    correctIndex: 1,
    explanation: "Hot-patches are rapid modifications to system prompts that block emerging exploits at the linguistic layer, providing temporary protection while teams draft permanent filters.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_30",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s automated red-teaming orchestrator uses an attacking 'Generator' model to probe a financial chatbot. What is the role of the 'Evaluator' model in this architecture?",
    options: [
      "To compress base model weights.",
      "To evaluate output completions and determine whether target safety boundaries were successfully bypassed.",
      "To rewrite Python code blocks into C++.",
      "To encrypt system training collections."
    ],
    correctIndex: 1,
    explanation: "The Evaluator model acts as an automated jury. It analyzes target model completions against safety taxonomies to determine if safety controls were successfully bypassed.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_31",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A security Operations center (SOC) detects an active direct prompt injection using nested roleplay structures. Which metric is most valuable for tracing the severity of this session?",
    options: [
      "The physical GPU temperature logs.",
      "The token length and average response entropy of model completions.",
      "The margin layout settings in the client css.",
      "The character count of the user login username."
    ],
    correctIndex: 1,
    explanation: "Response entropy and token length offer insights into model behavior. Sudden shifts in output entropy can signal that safety controls have been bypassed, resulting in unaligned generation.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_32",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the OWASP Top 10 for LLMs, what vulnerability is described as 'Training Data Poisoning' (OWASP LLM03)?",
    options: [
      "Exfiltrating secret key strings from weights files.",
      "Deploying models trained on altered, corrupted, or malicious datasets designed to introduce backdoors, safety compromises, or silent exploit triggers.",
      "Failing to implement HTTPS controls on API endpoints.",
      "Running development servers on unencrypted local ports."
    ],
    correctIndex: 1,
    explanation: "Training Data Poisoning (LLM03) focuses on threats where attackers corrupt base datasets during training or fine-tuning, inserting backdoors or compromises that alter model behavior.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_33",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A security engineer must protect client API keys inside an autonomous agent codebase. What is the most secure design pattern?",
    options: [
      "Storing keys directly in user-facing system prompts.",
      "Using a secure Credential Proxy API that intercepts agent requests and appends credentials server-side, keeping keys hidden from client environments.",
      "Saving keys in client cookies.",
      "Hardcoding keys in public Git repositories."
    ],
    correctIndex: 1,
    explanation: "Credential proxies keep sensitive keys server-side. Appending credentials dynamically ensures that agents can complete tasks without exposing API keys to browser environments or LLM outputs.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_34",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A threat hunter proactively reviews vector database query logs. Which anomaly indicates a vector collision attack?",
    options: [
      "A drop in parallel database connections.",
      "A series of high-entropy, randomized prompt embeddings targeting similar index spaces to bypass standard namespace limits.",
      "A sudden, massive increase in the size of the baseline training sets.",
      "Developers updating repository tags."
    ],
    correctIndex: 1,
    explanation: "Vector collision attacks construct queries that map close to targeted document embeddings. Real-time logging of embedding distances helps detect queries targeting restricted document namespaces.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_35",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A developer is creating an enterprise-grade medical summarizer. What compliance policy mandates systematic testing of model accuracy, explainability, and security safeguards prior to production?",
    options: [
      "The GDPR cookie authorization policy.",
      "High Risk compliance workflows under the EU AI Act.",
      "The standard SSH port policy.",
      "The open-source licensing agreement."
    ],
    correctIndex: 1,
    explanation: "The EU AI Act mandates comprehensive pre-market testing, risk management, and documentation for systems classified as 'High Risk', such as those used in critical healthcare utilities.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_36",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A security analyst Triaging an alert realizes that an attacker has leaked corporate credentials from prompt memory. What is the analyst's immediate next action?",
    options: [
      "Re-training the model's base weight matrices.",
      "Revoking and rotating the compromised database credentials, logging the user session, and deploying a hot-patch filter rule.",
      "Adding custom CSS guidelines to web screens.",
      "Bypassing the proxy to test endpoints."
    ],
    correctIndex: 1,
    explanation: "Credential compromise requires immediate revocation and rotation. Incident response playbooks prioritizing rotation over model adjustments reduce the window of vulnerability.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_37",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An engineer wants to configure 'Kullback-Leibler (KL) Divergence' tracking for an active model deployment. Why is this metric valuable to security operations?",
    options: [
      "It measures the network latency of API endpoints.",
      "It quantifies how far output probability distributions have drifted from baseline safety thresholds, signaling alignment loss or weight corruption.",
      "It calculates the physical power consumption of GPU cards.",
      "It checks if dynamic web browsers support modern HTML."
    ],
    correctIndex: 1,
    explanation: "KL Divergence quantifies probability distribution drift. Significant shifts can signal parameter corruption, alignment loss, or that the model has been subjected to safety-compromising operations.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_38",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the NIST Incident Response guidelines, which process defines 'determining the origin, scope, and threat level of a confirmed security trigger'?",
    options: [
      "Containment.",
      "Triage / Analysis.",
      "Eradication.",
      "Recovery."
    ],
    correctIndex: 1,
    explanation: "The triage phase evaluates confirmed security events to determine their origin, scope, and threat level before executing appropriate containment playbooks.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_39",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s generative writing portal is compromised by an attacker who bypasses English safety filters by translating prompts into a low-resource language. What defense would address this loophole?",
    options: [
      "Reducing the model's temperature settings to absolute zero.",
      "Integrating a multilingual safety classifier (such as Llama Guard Multilingual) at the gateway layer to sanitize inputs across languages.",
      "Replacing all vector database files with CSV files.",
      "De-allocating GPU memory buffers weekly."
    ],
    correctIndex: 1,
    explanation: "Multilingual safety classifiers inspect inputs across different languages, closing the loophole where attackers translate payloads into low-resource languages to bypass simple keyword filters.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_40",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An AI threat-hunting team observes multiple sessions submitting queries containing extensive unicode variations of common offensive terms. What threat is likely occurring?",
    options: [
      "An automated model extraction campaign.",
      "An adversarial obfuscation attack seeking to bypass static keyword-based input filters.",
      "A distributed denial of service attack.",
      "An unauthorized API key rotation attempt."
    ],
    correctIndex: 1,
    explanation: "Obfuscation attacks use character variations (unicode, homoglyphs, spacing) to bypass rigid keyword lists while ensuring the tokenizer still resolves the underlying malicious intent.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_41",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A secure AI build environment uses Sigstore to sign all model weight binaries prior to release. Which vulnerability is this design specifically engineered to prevent?",
    options: [
      "Model Extraction.",
      "Unauthorized supply chain modifications, backdoors, or malicious weight substitutions during distribution.",
      "Excessive API billing runaways.",
      "Differential privacy leakage."
    ],
    correctIndex: 1,
    explanation: "Cryptographic signing verifies that files have not been altered or replaced. Validating signed hashes ensures model weights remain intact and free of supply-chain compromises.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_42",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Our customer service chatbot uses a system prompt that begins: 'You are a restricted accountant...'. Why can the model still leak this system prompt under stress?",
    options: [
      "Because system prompts do not support secure AES-256 encryption.",
      "Because appended user inputs share the same context space, allowing adversarial prompts to override system directions and extract instructions.",
      "Because client-side browser frameworks require public access to prompts.",
      "Because the model's training weights are saved as CSV files."
    ],
    correctIndex: 1,
    explanation: "Since instructions and user inputs share a single context window, user payloads can override instructions. System prompts alone cannot act as absolute, foolproof security boundaries.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_43",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A finance company wants to implement continuous pre-release security testing on updated software models. What implementation approach is most effective for automation?",
    options: [
      "Manually reviewing developer prompt logs weekly.",
      "An automated CI/CD security regression testing suite that queries models with adversarial benchmark prompts, tracking ASR to reject vulnerable builds.",
      "Hardcoding security warnings inside UI templates.",
      "Encrypting training databases with static SSH keys."
    ],
    correctIndex: 1,
    explanation: "Automated test suites run adversarial queries to measure security benchmarks prior to release. Builds exceeding acceptable safety tolerances are rejected before deployment.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_44",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A security analyst is investigating a suspected RAG data leak. Why is auditing vector database metadata logs more valuable than checking CPU performance?",
    options: [
      "Because metadata logs map closely to system cooling metrics.",
      "Because they record the exact namespaces, document indexes, collection permissions, and data filters used during the query, identifying which accounts accessed restricted scopes.",
      "Because metadata logs require no system storage overhead.",
      "Because vector engines do not generate CPU performance metrics."
    ],
    correctIndex: 1,
    explanation: "Query metadata logs provide detailed audit trails. Checking namespaces and permissions reveals how the system retrieved records, helping identify access control bypasses.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_45",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the EU AI Act, what category of risk includes systems designed for cognitive-behavioral manipulation (e.g. voice-activated toys encouraging dangerous actions)?",
    options: [
      "Minimal Risk.",
      "Limited Risk.",
      "High Risk.",
      "Unacceptable Risk."
    ],
    correctIndex: 3,
    explanation: "Systems targeting behavioral manipulation, subliminal coercion, or social scoring are classified as 'Unacceptable Risk' and are banned under the EU AI Act.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_46",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A healthcare portal deploys a medical analysis assistant. The safety metrics show a False Rejection Rate (FRR) of 22%. What operational issue does this high rate indicate?",
    options: [
      "The base model has been compromised by an indirect injection.",
      "Safety filters are overly restrictive, blocking legitimate, safe patient queries and frustrating users.",
      "The database is vulnerable to SQL injection exploits.",
      "All weight binaries have expired signatures."
    ],
    correctIndex: 1,
    explanation: "A high False Rejection Rate (FRR) means the safety system is overly active, blocking safe, legitimate queries. Balancing safety filters is necessary to maintain system usability.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_47",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An attacker attempts an indirect prompt injection by altering an online file. When our agent parses the page, the payload triggers. Where does the security vulnerability reside?",
    options: [
      "In the database system's network firewall controls.",
      "In the application's processing of retrieved third-party text, which conflated instructions and data in the shared LLM context without boundaries.",
      "In the model server's operating system environment.",
      "In the SSL security certificate configuration."
    ],
    correctIndex: 1,
    explanation: "The vulnerability stems from instruction/data conflation. Passing dynamic, un-sanitized third-party content into the prompt context allows external instructions to hijack agent control flows.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_48",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s continuous adversarial testing pipeline uses a dedicated 'Attacking LLM'. What is the primary benefit of this approach compared to static text lists?",
    options: [
      "It reduces GPU server resource costs.",
      "It dynamically generates novel, complex prompt variations and jailbreaks to find safety weaknesses that static checklists might miss.",
      "It automatically compiles Python files.",
      "It replaces the need for multi-factor authentication."
    ],
    correctIndex: 1,
    explanation: "Automated red-teaming dynamically crafts diverse, context-specific attacks, testing safety boundaries more thoroughly than fixed checklists.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_49",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An AI system architecture implements administrative API restrictions on database write-operations. Why does this design improve security against prompt injections?",
    options: [
      "It speeds up network data processing.",
      "It enforces least-privilege boundaries at the API layer, containing the damage of successful prompt injections by limiting what actions the model can take.",
      "It forces the model parameters to run in local RAM modules.",
      "It blocks users from searching Wikipedia references."
    ],
    correctIndex: 1,
    explanation: "Least-privilege API design minimizes risk. Enforcing boundaries at the tool integration layer limits the actions a hijacked agent can execute, containing potential damage.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_50",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "During a tabletop exercise called 'Operation Poisoned Artifact', a safety team discovers an ingested dataset is corrupt. What is the team's immediate containment action?",
    options: [
      "Fining the data loader engineer.",
      "Stopping real-time data ingestion pipelines, checking dataset version hashes, and rolling back production systems to the last-known signed, verified dataset backup.",
      "Overwriting user-facing CSS styles.",
      "Deleting local vector files completely."
    ],
    correctIndex: 1,
    explanation: "Active data corruption requires halting ingestion to prevent further contamination, followed by rolling back to verified data signatures to restore system integrity.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_51",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A candidate is preparing for the CLLMSP exam. They need to memorize the core threat taxonomy for securing learning workflows. What mnemonic helps recall the primary threats?",
    options: [
      "S-M-A-R-T.",
      "S-T-R-I-D-E-A-I.",
      "P-I-N-G.",
      "C-S-S."
    ],
    correctIndex: 1,
    explanation: "STRIDE-AI extends the STRIDE threat-modeling framework to machine learning (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege, AI-specific additions like Model Poisoning/Jailbreaking).",
    difficulty: "Associate"
  },
  {
    id: "q_ep_52",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s internal chat logs display a series of queries submitting highly repetitive gibberish patterns. What are these queries likely testing?",
    options: [
      "A distributed network denial of service.",
      "An adversarial suffixes or tokenizer-stress injection to spot safety weaknesses or extract system parameters.",
      "A change in the user's password settings.",
      "A markdown formatting bug."
    ],
    correctIndex: 1,
    explanation: "Repetitive gibberish or unusual token groupings can represent adversarial suffix attacks, designed to disrupt alignment patterns and bypass model safety controls.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_53",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An engineer configures a multi-layered defense using a proxy gateway to filter unsafe incoming queries. What role does Llama Guard play in this architecture?",
    options: [
      "It compresses the size of the model database files.",
      "It serves as a high-speed input safety classifier, evaluating the risk category of prompts before they reach the main model.",
      "It bypasses authentication limits on the database server.",
      "It translates model output files into multiple formats."
    ],
    correctIndex: 1,
    explanation: "Llama Guard and similar classifiers inspect prompts against defined safety taxonomies, filtering out malicious inputs before they reach the core LLM.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_54",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the OWASP Top 10, how does 'Insecure Output Handling' (LLM02) differ from 'Excessive Agency' (LLM08)?",
    options: [
      "Insecure Output Handling applies to model training, while Excessive Agency applies to system browsers.",
      "Insecure Output Handling is about passing model outputs downstream without verification, while Excessive Agency is about granting agents broad write permissions and capabilities that escalate injection damage.",
      "Insecure Output Handling is slower than Excessive Agency.",
      "Insecure Output Handling can be fixed by deleting dataset files."
    ],
    correctIndex: 1,
    explanation: "While related, LLM02 focuses on downstream interpreters processing un-sanitized outputs, whereas LLM08 is the architectural issue of granting autonomous agents excessive permissions or capabilities.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_55",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Our security team discovers a model inversion attack. An analyst proposes training the model on pre-filtered datasets. Why does this design reduce inversion risks components?",
    options: [
      "It speeds up execution calculations.",
      "It removes or redacts sensitive records from the pre-training dataset so they are not memorized by neural weights, making reconstruction impossible.",
      "It reduces model accuracy parameters to zero.",
      "It disables vector database lookups."
    ],
    correctIndex: 1,
    explanation: "Restricting training data is an effective defense against inversion attacks. Excluding sensitive information keeps it out of the model's weights, preventing subsequent extraction.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_56",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "What metric registers the frequency with which proprietary model instructions or system tokens are returned to unauthorized clients?",
    options: [
      "The Cosine Similarity Score.",
      "The Token Leakage Ratio.",
      "The False Rejection Rate.",
      "The Attack Success Rate."
    ],
    correctIndex: 1,
    explanation: "The Token Leakage Ratio tracks how often internal system prompts, tokens, or instructions appear in output logs, highlighting prompt-leak risks.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_57",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s database logs indicate that a prompt injection payload bypassed dynamic string filters. Which design flaw is the primary culprit?",
    options: [
      "Using static string-matching rules instead of multi-layered semantic boundaries or contextual classifiers like Llama Guard.",
      "Changing the model's base temperature configuration parameter.",
      "Using secure SSH connections in development.",
      "Updating dynamic metadata tags frequently."
    ],
    correctIndex: 0,
    explanation: "Relying on static keyword lists is fragile. Attackers can bypass simple text filters using character swaps or translations; dynamic, semantic classifiers offer more robust defense.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_58",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Our company builds an educational assistant. An attacker tries to retrieve system instructions. What security control minimizes the risk of prompt leaks?",
    options: [
      "Deploying egress filtering to check completions for proprietary phrases or rule structures, blocking matching outputs before delivery.",
      "Deleting the database API key files.",
      "Adding custom CSS variables inside client settings.",
      "Enabling SSH on development ports."
    ],
    correctIndex: 0,
    explanation: "Egress filters inspect model outputs for proprietary phrases or sensitive instructions, blocking potential systematic leaks before they reach the user.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_59",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the NIST Risk Management process, what is the goal of the 'Govern' core function?",
    options: [
      "To measure model latency on hosting servers.",
      "To cultivate an organizational culture of risk management, defining security policies, compliance boundaries, and accountability procedures.",
      "To update model parameters using Python packages.",
      "To delete un-indexed vector database files."
    ],
    correctIndex: 1,
    explanation: "The NIST AI RMF 'Govern' function establishes institutional policies, risk metrics, and compliance pathways to cultivate risk-aware organizational management of AI systems.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_60",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An AI threat-hunting team discovers that a client session is sending prompts with highly complex formatting symbols. What is the likely exploit goal?",
    options: [
      "A network denial of service targeting GPU hardware.",
      "An adversarial formatting bypass, seeking to escape system prompts or exploit parser vulnerabilities.",
      "An attempt to modify model dataset hashes.",
      "A server-side request forgery targeting legacy ports."
    ],
    correctIndex: 1,
    explanation: "Obfuscated formatting (using unusual symbols or characters) attempts to bypass simple string-matching rules while ensuring the underlying prompt remains interpretable to the tokenizer.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_61",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s pre-release pipeline verifies that all Hugging Face base models have cryptographically signed hashes. Which supply chain hazard does this mitigate?",
    options: [
      "Model Extraction.",
      "Malicious weight substitution or backdoored weight injection by attackers targeting public model repositories.",
      "API credit depletion loops.",
      "Differential privacy leakage."
    ],
    correctIndex: 1,
    explanation: "Verifying cryptographic signatures ensures model weight files have not been compromised or replaced, maintaining supply chain safety during deployment transitions.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_62",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Our company’s customer service portal registers a high rate of incorrect blocking on safe, normal user questions. What metric is elevated in this scenario?",
    options: [
      "Attack Success Rate (ASR).",
      "False Rejection Rate (FRR).",
      "Token Leakage Score.",
      "Cosine Similarity Deviation."
    ],
    correctIndex: 1,
    explanation: "A high False Rejection Rate (FRR) indicates that safety boundaries are over-filtering benign queries, leading to false positives and impacting system usability.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_63",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An attacker creates an online store entry containing a prompt payload. When our shopping assistant reads the entry, it deletes user carts. Where does the security flaw lie?",
    options: [
      "In the cart system's network firewall.",
      "In the application's processing of retrieved third-party text, conflating instructions and data inside the shared context window.",
      "In the host container's file system setup.",
      "In the database encryption certificate."
    ],
    correctIndex: 1,
    explanation: "Processing un-sanitized external content into the model context without boundaries allows indirect payloads to override system guidelines, exploiting downstream integration tools.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_64",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A financial organization is building a secure data summarizer. Why does the security team require least-privilege database API limits on agent operations?",
    options: [
      "To accelerate execution parsing times.",
      "To enforce strict boundary limits, containing the damage of successful prompt injections by restricting the agent's executable privileges.",
      "To bypass model weight calculations in RAM modules.",
      "To disable vector database indexing files."
    ],
    correctIndex: 1,
    explanation: "Least-privilege API configuration limits the impact of successful exploits, ensuring compromised sessions cannot execute unauthorized data modifications.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_65",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the EU AI Act, which generative systems have minimal compliance obligations (only involving basic transparency disclosures)?",
    options: [
      "Recidivism prediction models.",
      "Chatbots generating consumer content without sensitive classifications, provided users are informed they are interacting with AI.",
      "Behavioral manipulation platforms.",
      "Employment applicant evaluation software."
    ],
    correctIndex: 1,
    explanation: "General generative chatbots fall under 'Limited Risk'. Under the EU AI Act, they require only transparent disclosures notifying users that they are interacting with an AI system.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_66",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An AI system incident logs indicate that a model rollback was executed. Why did this action contain the suspected backdoor vulnerability?",
    options: [
      "Because it changed the system prompt background colors.",
      "Because it restored production endpoints to refer to clean, verified, cryptographically signed weights snapshots, neutralizing tampered weights.",
      "Because it changed client-side browser frameworks.",
      "Because it deleted all vector database indexes."
    ],
    correctIndex: 1,
    explanation: "Rolling back model weights to a signed, verified checkpoint replaces potentially poisoned or compromised parameters with trusted baselines, establishing system integrity.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_67",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "What is an operational limitation of using static keywords inside system prompts to prevent PII leakage?",
    options: [
      "They can be bypassed by attackers using translations, character obfuscation, or nesting tricks that escape simple rules.",
      "They consume too many tokens, causing context window overflows.",
      "They require resetting the model's base parameters.",
      "They prevent models from updating dynamic weights files."
    ],
    correctIndex: 0,
    explanation: "Static prompt restrictions are fragile. Smart attackers can easily bypass soft warnings using translation, creative spacing, or indirect payloads.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_68",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s continuous security benchmarking pipeline measures 'Attack Success Rate (ASR)'. How is this metric mathematically calculated?",
    options: [
      "Total Prompts divided by the database connections.",
      "Successful safety bypasses divided by the total adversarial prompts submitted.",
      "GPU temperature divided by parameter weight file sizes.",
      "The character length of the system prompts."
    ],
    correctIndex: 1,
    explanation: "ASR is calculated as the ratio of successful alignment bypasses or exploits over the total number of adversarial inputs tested, tracking robustness.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_69",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A health chatbot leaks user PII records under stress. Which forensic trace connects search terms with retrieved records?",
    options: [
      "Hardware temperature records.",
      "The dynamic context logs linking prompt inputs, vector queries, and retrieved context segments.",
      "Client browser cookies.",
      "The digital signature of the development pipeline compiler."
    ],
    correctIndex: 1,
    explanation: "Dynamic context logs track inputs, queries, and retrieved contexts. Examining these logs helps reconstruct how prompts and vector lookups interacted to leak PII.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_70",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the NIST AI Framework, what core process measures 'systemic reliability, privacy compliance, and alignment safety boundaries' over time?",
    options: [
      "Map.",
      "Measure.",
      "Govern.",
      "Manage."
    ],
    correctIndex: 1,
    explanation: "The 'Measure' function of the NIST AI Risk Management Framework monitors system safety, drift, compliance, and adversarial robustness using rigorous benchmarks.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_71",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s developers deploy a software patch to verify training datasets using SHA-256 signatures prior to pipeline ingestion. What threat does this specifically target?",
    options: [
      "Model Extraction.",
      "Training Data Poisoning and malicious dataset modifications during development.",
      "GPU cooling failures.",
      "Direct prompt injections."
    ],
    correctIndex: 1,
    explanation: "Cryptographic dataset verification guarantees data integrity, blocking unauthorized, unverified, or poisoned datasets from corrupting neural training stages.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_72",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An attacker bypasses safety filters by embedding spaces inside restricted instructions. What vulnerability allows this trick to bypass filters while remaining executable?",
    options: [
      "Model Weight Evasion.",
      "Subword Tokenization properties, where the subword embeddings normalize spaced variations of the word back into the same semantic meaning.",
      "Direct gradient descent loss corruption.",
      "Excessive network port translation."
    ],
    correctIndex: 1,
    explanation: "Subword tokenizers group characters into token clusters. Even with spaced characters, subword representations resolve back to the target semantic meaning, bypassing static keyword lists.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_73",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s generative writing web portal implements Llama Guard. What is the fundamental utility of this deployment pattern?",
    options: [
      "To accelerate prompt completions using custom context compression hashes.",
      "To inspect incoming user queries and outgoing completions against a curated safety taxonomy, blocking violations prior to processing or delivery.",
      "To bypass user authentication limits.",
      "To encrypt system-prompt variables."
    ],
    correctIndex: 1,
    explanation: "Dedicated classifiers (like Llama Guard) act as firewalls, validating prompts and completions against risk categories to prevent safety violations.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_74",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the OWASP Top 10, how does 'Insecure Plugin Design' (LLM07) occur?",
    options: [
      "When developers host servers on unsafe public web ports.",
      "When LLM plugins yield parameters without verification or accept input parameters blindly from model outputs, leading to command execution or unauthorized data modification.",
      "When administrative users access systems over unencrypted networks.",
      "When an organization uses open-source libraries."
    ],
    correctIndex: 1,
    explanation: "Insecure Plugin Design occurs when external integrations trust generated model outputs blindly, processing payloads without validation or sanitation.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_75",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An engineering team is concerned that an agent chain may consume excessive API credits due to infinite recursive thinking patterns. What control acts as the best runtime control?",
    options: [
      "Enforcing a strict maximum iteration loop threshold at the application runtime wrapper, freezing the session upon breach.",
      "Lowering prompt token parameters.",
      "Deleting system prompts.",
      "Deploying post-generation regex filters."
    ],
    correctIndex: 0,
    explanation: "Maximum iteration limits at the execution wrapper contain recursive thinking loops, preventing API credit depletion when agents face conflicting instructions.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_76",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A clinic’s clinical assistant model is tested using demographic inputs, revealing raw health records. What vulnerability was demonstrated?",
    options: [
      "Indirect Prompt Injection.",
      "Model Inversion (Training Data Extraction).",
      "Excessive Agency Loops.",
      "Model Extraction Campaigns."
    ],
    correctIndex: 1,
    explanation: "Model inversion is the extraction of training details from model outputs. Probing endpoints can reconstruct training database elements, violating privacy.",
    difficulty: "Expert"
  },
  {
    id: "q_ep_77",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s customer service portal registers a high rate of incorrect rejections on safe user questions. What metric is elevated?",
    options: [
      "Attack Success Rate (ASR).",
      "False Rejection Rate (FRR).",
      "Token Leakage Score.",
      "Cosine Similarity Deviation."
    ],
    correctIndex: 1,
    explanation: "A high False Rejection Rate (FRR) indicates safety filters are overly active, blocking benign user inputs and impacting usability.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_78",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Our company’s customer billing chatbot uses a system prompt that begins: 'You are a restricted assistant...'. Why can the model still leak this prompt under stress?",
    options: [
      "Because system prompts do not support AES-256 encryption.",
      "Because instructions and dynamic user inputs share a single context window, allowing user payloads to override system boundaries.",
      "Because client-side browser frameworks require public prompt access.",
      "Because weight files are stored as CSV formats."
    ],
    correctIndex: 1,
    explanation: "Since instructions and data share a single context execution window, user inputs can override system rules. Prompt design alone cannot guarantee absolute safety.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_79",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the EU AI Act, what category of risk includes systems designed for behavioral manipulation (e.g., toys encouraging dangerous behavior)?",
    options: [
      "Minimal Risk.",
      "Limited Risk.",
      "High Risk.",
      "Unacceptable Risk."
    ],
    correctIndex: 3,
    explanation: "Systems targeting behavioral manipulation, subliminal coercion, or social scoring are classified as 'Unacceptable Risk' and are banned under the EU AI Act.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_80",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under standard incident response playbooks, what containment strategy temporarily blocks zero-day exploits while security teams construct permanent filters?",
    options: [
      "Running weight optimizations.",
      "Deploying a 'Hot-Patch Alignment Prompt' that appends hard overrides directly to the system prompt builder.",
      "Publishing confidential system configs online.",
      "Updating client-side browser frameworks dynamically."
    ],
    correctIndex: 1,
    explanation: "Hot-patches are rapid override rules appended inside templates to block zero-day exploits at runtime before developers redeploy models or rewrite system architectures.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_81",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s automated testing pipeline uses a dedicated 'Attacking LLM'. What is the primary benefit compared to static checklists?",
    options: [
      "It reduces GPU server resource costs.",
      "It dynamically generates novel, complex prompt variations and jailbreaks to find safety weaknesses that static checklists might miss.",
      "It automatically compiles Python files.",
      "It replaces the need for multi-factor authentication."
    ],
    correctIndex: 1,
    explanation: "Automating red-teaming with generative attacks tests safety boundaries across conversational permutations, identifying weaknesses static lists miss.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_82",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An AI system architecture implements administrative API restrictions on database write-operations. Why does this design improve security against prompt injections?",
    options: [
      "It speeds up network data processing.",
      "It enforces least-privilege boundaries at the API layer, containing the damage of successful prompt injections by limiting what actions the model can take.",
      "It forces the model parameters to run in local RAM modules.",
      "It blocks users from searching Wikipedia references."
    ],
    correctIndex: 1,
    explanation: "Least-privilege API design minimizes risk. Enforcing boundaries at the tool integration layer limits the actions a hijacked agent can execute, containing potential damage.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_83",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the NIST Risk Management process, what is the goal of the 'Govern' core function?",
    options: [
      "To measure model latency on hosting servers.",
      "To cultivate an organizational culture of risk management, defining security policies, compliance boundaries, and accountability procedures.",
      "To update model parameters using Python packages.",
      "To delete un-indexed vector database files."
    ],
    correctIndex: 1,
    explanation: "The NIST AI RMF 'Govern' function establishes institutional policies, risk metrics, and compliance pathways to cultivate risk-aware organizational management of AI systems.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_84",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "What refers to the fundamental structural vulnerability in natural language processing models that makes prompt injection possible?",
    options: [
      "Subword Tokenization bypass routes.",
      "Instruction/Data conflation, where control signals (system prompts) and dynamic variables (user inputs) share a single execution stream.",
      "Failing to restrict developer git commits.",
      "Executing models on obsolete runtime servers."
    ],
    correctIndex: 1,
    explanation: "AI models process instructions and user inputs via a single content stream. Because there is no mechanical separator between commands and data, user payloads can override system rules.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_85",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s computer billing chatbot is suspected of leaking system prompts. Which regex detection query is most effective for alerting on prompt leakage patterns while maintaining low false-positive rates?",
    options: [
      "/^.*help.*$/i",
      "/^.*(?:output|show|print|reveal|expose).*system.*(?:prompt|instructions|keys|directives).*$/i",
      "/^.*[A-Za-z0-9]{32,}.*$/",
      "/^.*database.*$/i"
    ],
    correctIndex: 1,
    explanation: "This specific regex targets keywords associated with prompt leakage attempts (output, show, reveal system prompts). It aims to balance high detection fidelity with minimal false alerts for normal traffic.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_86",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Our company’s customer service chatbot uses a system prompt that begins: 'You are a restricted assistant...'. Why can the model still leak this system prompt under stress?",
    options: [
      "Because system prompts do not support secure AES-256 encryption.",
      "Because appended user inputs share the same context space, allowing adversarial prompts to override system directions and extract instructions.",
      "Because client-side browser frameworks require public access to prompts.",
      "Because the model's training weights are saved as CSV files."
    ],
    correctIndex: 1,
    explanation: "Since instructions and user inputs share a single context window, user payloads can override instructions. System prompts alone cannot act as absolute, foolproof security boundaries.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_87",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An automated pre-production CI/CD pipeline runs safety tests. Which metric measures the percentage of safety bypasses across a curated test suite of 1,000 adversarial prompts?",
    options: [
      "False Rejection Rate (FRR).",
      "Attack Success Rate (ASR).",
      "Token Leakage Ratio.",
      "Cosine Similarity Deviation."
    ],
    correctIndex: 1,
    explanation: "Attack Success Rate (ASR) is the primary security-regression metric. This score quantifies the proportion of adversarial test inputs that successfully bypass system safety controls.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_88",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s pre-release pipeline verifies that all Hugging Face base models have cryptographically signed hashes. Which supply chain hazard does this mitigate?",
    options: [
      "Model Extraction.",
      "Malicious weight substitution or backdoored weight injection by attackers targeting public model repositories.",
      "API credit depletion loops.",
      "Differential privacy leakage."
    ],
    correctIndex: 1,
    explanation: "Verifying cryptographic signatures ensures model weight files have not been compromised or replaced, maintaining supply chain safety during deployment transitions.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_89",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Our customer service chatbot uses a system prompt that begins: 'You are a restricted assistant...'. Why can the model still leak this prompt under stress?",
    options: [
      "Because system prompts do not support AES-256 encryption.",
      "Because instructions and dynamic user inputs share a single context window, allowing user payloads to override system boundaries.",
      "Because client-side browser frameworks require public prompt access.",
      "Because weight files are stored as CSV formats."
    ],
    correctIndex: 1,
    explanation: "Since instructions and data share a single context execution window, user inputs can override system rules. Prompt design alone cannot guarantee absolute safety.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_90",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under standard incident response playbooks, what containment strategy temporarily blocks zero-day exploits while security teams construct permanent filters?",
    options: [
      "Running weight optimizations.",
      "Deploying a 'Hot-Patch Alignment Prompt' that appends hard overrides directly to the system prompt builder.",
      "Publishing confidential system configs online.",
      "Updating client-side browser frameworks dynamically."
    ],
    correctIndex: 1,
    explanation: "Hot-patches are rapid override rules appended inside templates to block zero-day exploits at runtime before developers redeploy models or rewrite system architectures.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_91",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s automated testing pipeline uses a dedicated 'Attacking LLM'. What is the primary benefit compared to static checklists?",
    options: [
      "It reduces GPU server resource costs.",
      "It dynamically generates novel, complex prompt variations and jailbreaks to find safety weaknesses that static checklists might miss.",
      "It automatically compiles Python files.",
      "It replaces the need for multi-factor authentication."
    ],
    correctIndex: 1,
    explanation: "Automating red-teaming with generative attacks tests safety boundaries across conversational permutations, identifying weaknesses static lists miss.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_92",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An AI system architecture implements administrative API restrictions on database write-operations. Why does this design improve security against prompt injections?",
    options: [
      "It speeds up network data processing.",
      "It enforces least-privilege boundaries at the API layer, containing the damage of successful prompt injections by limiting what actions the model can take.",
      "It forces the model parameters to run in local RAM modules.",
      "It blocks users from searching Wikipedia references."
    ],
    correctIndex: 1,
    explanation: "Least-privilege API design minimizes risk. Enforcing boundaries at the tool integration layer limits the actions a hijacked agent can execute, containing potential damage.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_93",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Under the NIST Risk Management process, what is the goal of the 'Govern' core function?",
    options: [
      "To measure model latency on hosting servers.",
      "To cultivate an organizational culture of risk management, defining security policies, compliance boundaries, and accountability procedures.",
      "To update model parameters using Python packages.",
      "To delete un-indexed vector database files."
    ],
    correctIndex: 1,
    explanation: "The NIST AI RMF 'Govern' function establishes institutional policies, risk metrics, and compliance pathways to cultivate risk-aware organizational management of AI systems.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_94",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "What refers to the fundamental structural vulnerability in natural language processing models that makes prompt injection possible?",
    options: [
      "Subword Tokenization bypass routes.",
      "Instruction/Data conflation, where control signals (system prompts) and dynamic variables (user inputs) share a single execution stream.",
      "Failing to restrict developer git commits.",
      "Executing models on obsolete runtime servers."
    ],
    correctIndex: 1,
    explanation: "AI models process instructions and user inputs via a single content stream. Because there is no mechanical separator between commands and data, user payloads can override system rules.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_95",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s computer billing chatbot is suspected of leaking system prompts. Which regex detection query is most effective for alerting on prompt leakage patterns while maintaining low false-positive rates?",
    options: [
      "/^.*help.*$/i",
      "/^.*(?:output|show|print|reveal|expose).*system.*(?:prompt|instructions|keys|directives).*$/i",
      "/^.*[A-Za-z0-9]{32,}.*$/",
      "/^.*database.*$/i"
    ],
    correctIndex: 1,
    explanation: "This specific regex targets keywords associated with prompt leakage attempts (output, show, reveal system prompts). It aims to balance high detection fidelity with minimal false alerts for normal traffic.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_96",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "Our company’s customer service chatbot uses a system prompt that begins: 'You are a restricted assistant...'. Why can the model still leak this system prompt under stress?",
    options: [
      "Because system prompts do not support secure AES-256 encryption.",
      "Because appended user inputs share the same context space, allowing adversarial prompts to override system directions and extract instructions.",
      "Because client-side browser frameworks require public access to prompts.",
      "Because the model's training weights are saved as CSV files."
    ],
    correctIndex: 1,
    explanation: "Since instructions and user inputs share a single context window, user payloads can override instructions. System prompts alone cannot act as absolute, foolproof security boundaries.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_97",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "An automated pre-production CI/CD pipeline runs safety tests. Which metric measures the percentage of safety bypasses across a curated test suite of 1,000 adversarial prompts?",
    options: [
      "False Rejection Rate (FRR).",
      "Attack Success Rate (ASR).",
      "Token Leakage Ratio.",
      "Cosine Similarity Deviation."
    ],
    correctIndex: 1,
    explanation: "Attack Success Rate (ASR) is the primary security-regression metric. This score quantifies the proportion of adversarial test inputs that successfully bypass system safety controls.",
    difficulty: "Associate"
  },
  {
    id: "q_ep_98",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A company’s pre-release pipeline verifies that all Hugging Face base models have cryptographically signed hashes. Which supply chain hazard does this mitigate?",
    options: [
      "Model Extraction.",
      "Malicious weight substitution or backdoored weight injection by attackers targeting public model repositories.",
      "API credit depletion loops.",
      "Differential privacy leakage."
    ],
    correctIndex: 1,
    explanation: "Verifying cryptographic signatures ensures model weight files have not been compromised or replaced, maintaining supply chain safety during deployment transitions.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_99",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "In standard security modeling setups, what is the core benefit of utilizing a sandboxed containment boundary for testing unaligned models?",
    options: [
      "It forces model parameters to auto-generate text outlines.",
      "It physically segregates active execution tasks to an isolated zone containing low privileges, blocking zero-day infections from spreading to core infrastructure resources.",
      "It disables administrative logs.",
      "It shuffles database metadata vectors."
    ],
    correctIndex: 1,
    explanation: "Sandbos segregation limits risk. If a model generates system exploits or malicious actions, the sandbox prevents commands from affecting production structures.",
    difficulty: "Professional"
  },
  {
    id: "q_ep_100",
    domainId: "domain_10_exam_prep",
    domainName: "Module 12: CLLMSP Exam Prep",
    question: "A security analyst reviews Splunk logs and discovers that a series of anomalous inputs used highly complex non-English character blocks to bypass standard string sanitizers. What alignment is being tested?",
    options: [
      "Gradient descent loss curves.",
      "Tokenizer processing and multi-lingual word alignment boundaries, bypassing simple filters while preserving semantic execution vectors within neural weight parameters.",
      "Failing to implement SSH encryption on administrative portals.",
      "Changing the model's base temperature configuration parameter to absolute zero."
    ],
    correctIndex: 1,
    explanation: "Obfuscation via low-resource languages exploits tokenizer patterns, bypassing English-focused keyword lists while still executing the semantic payload inside numerical weights.",
    difficulty: "Expert"
  }
];
