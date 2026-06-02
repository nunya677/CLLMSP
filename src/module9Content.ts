import { StudyDomain, PracticeQuestion } from './types';

export const DEFENSIVE_GLOSSARY = [
  {
    term: "Dual-LLM Pattern",
    definition: "An architectural pattern featuring a low-cost, high-speed 'Controller' model that sanitizes, wraps, and inspects inputs before they reach the main 'handler' model, and dynamically checks outputs for security compliance."
  },
  {
    term: "Llama Guard",
    definition: "A specialized, safety-tuned classifier model designed by Meta that evaluates input prompts and model generated outputs against custom-defined taxonomies to flag violations."
  },
  {
    term: "NeMo Guardrails",
    definition: "An open-source toolkit by NVIDIA used to construct programmable security boundaries, dialogue guides, and moderation rails around LLM application layers."
  },
  {
    term: "Logit Masking",
    definition: "An inference-time control that mathematically overrides token generation logits, setting the probability of target words or sensitive text strings to zero to prevent data leaks."
  },
  {
    term: "Credential Proxying",
    definition: "An API security pattern where raw systemic API keys and connection credentials are held in a separate secure proxy zone. Deployed models only receive short-lived, low-privilege tokens."
  },
  {
    term: "Human-in-the-Loop (HITL)",
    definition: "An operational control gate requiring manual human inspection and authorization before high-risk model outputs can execute database operations or trigger downstream actions."
  },
  {
    term: "Semantic Drift Alerts",
    definition: "A continuous monitoring technique that embeds user sessions and model outputs, tracking cosine similarity offsets inside a vector database to flag malicious structural shifts."
  },
  {
    term: "Input Delimiter Isolation",
    definition: "The practice of wrapping dynamic or untrusted user input within custom, random cryptographic XML/Markdown tags to prevent prompt injection commands from hijacking system instructions."
  },
  {
    term: "Microsoft Presidio",
    definition: "An open-source SDK that utilizes pattern matching, custom regex, and named entity recognition (NER) models to identify, redact, and anonymize Personally Identifiable Information (PII) in real time."
  },
  {
    term: "Vector Database Micro-segmentation",
    definition: "An access control design enforcing user-specific namespace partitioning inside vector indexes to prevent multi-tenant data leaks and lateral data access."
  }
];

export const DEFENSIVE_DOMAIN: StudyDomain = {
  id: 'domain_7_defenses',
  name: 'Module 9: Defensive Controls and Mitigations',
  description: 'Master the active defensive engineering architectures used to secure AI implementations. Deconstruct input and output filtering, construct dual-LLM controllers, integrate system-level guardrails (Llama Guard, NeMo), enforce Zero-Trust access controls, build automated Human-in-the-Loop workflows, and deploy real-time semantic monitoring systems.',
  approved: false,
  modules: [
    {
      id: 'mod_7_1_defenses',
      title: 'Module 9.1: Guardrail Architectures, Input/Output Processing, and Filters',
      approved: false,
      concepts: [
        'The Dual-LLM Architectural Pattern',
        'Input Validation, XML/Cryptographic Delimiters, and Sanitizers',
        'Inference-Time Guardrail Classifiers (Llama Guard, NeMo)',
        'Output Redaction, PII Stripping, and Logit Masking'
      ],
      objective: 'Design and configure robust input-validation and output-filtering pipelines using specialized classification models and delimiter isolation techniques.',
      lessonContent: `### Module 9.1: Guardrail Architectures, Input/Output Processing, and Filters

#### 1. Input/Output Processing: The Dual-LLM Architecture
Relying purely on naive system prompting to reject injection attempts is a leading cause of enterprise security failures. Once a system instruction is compiled in the same context window with un-sanitized user data, the prompt boundaries merge. An adversary can easily overwrite system commands utilizing override keywords or emotional triggers.

To establish hard physical boundaries, security architects deploy the **Dual-LLM Pattern**:

\`\`\`
[ Raw User Input ] ---> (1) Input Classifier Rule
                                |
                                v
               +---------------------------------+
               |  Controller LLM (Llama Guard)   | ---> [ REJECT: Log Violation ]
               +---------------------------------+
                                |
                   (2) Sanitized & Wrapped
                                v
               +---------------------------------+
               |   Main Core Processor Model     | (Executes context queries)
               +---------------------------------+
                                |
                  (3) Generated Output Bytes
                                v
               +---------------------------------+
               |    Compliance Egress Filter     | ---> [ REDACT / REJECT ]
               +---------------------------------+
                                |
                   (4) Safe Rendered Output
                                v
                         [ End User ]
\`\`\`

1. **Input Classifier Rule**: Incoming user prompts are scanned before hitting the main LLM. A low-latency, safety-tuned model evaluates the query against predefined safety benchmarks.
2. **Controller Wrapping**: The input is sanitized, stripped of suspicious character layouts (like markdown system breaks), and wrapped inside secure XML delimiters before being dispatched to the core handler.
3. **Core Model execution**: The core model operates entirely in a secondary, isolated context window, with no direct access to unvetted raw client requests.
4. **Egress filtering**: Dynamic output is inspected for leak risks (using regex trackers or named-entity-recognition) before browser rendering.

#### 2. Input Isolation: Delimiters and Sanitizers
When un-sanitized dynamic document summaries or RAG chunks are ingested, developers must prevent these third-party texts from escaping their context.
- **Naïve Isolation**: Wrapping dynamic strings inside static markdown headers (e.g., \`### CONTEXT\` or \`--- USER DATA ---\`) is fragile. Injections often contain block-escaping tokens (like \`---\` or triple backticks) that close the context block prematurely.
- **Cryptographic/Random Delimiters**: Generate a runtime-random, high-entropy token (e.g., \`<user_doc_8a129f9>\` ... \`</user_doc_8a129f9>\`) at execution time. Inject this token into the system instructions and wrap the dynamic payload inside it. Since attackers cannot predict the dynamic token, they cannot successfully write an escaping string.

#### 3. Inference-Time Guardrails: Llama Guard and NeMo
- **Meta's Llama Guard / Llama Guard 3**: A specialized Llama weights branch fine-tuned specifically to classify prompts and model outputs. It is configured with an explicit taxonomy (e.g., violence, sexual content, PII leaks, cyberattacks, software exploits). It evaluates input/output strings, returning a fast, binary \`safe\` or \`unsafe\` keyword alongside the matched category code.
- **NVIDIA's NeMo Guardrails**: Provides a programmable framework using Python and Colang. Developers write explicit flows specifying how the interface should behave:

\`\`\`colang
# Nemo Guardrails Colang Flow Example
define user express political bias
  "Which corporate candidate is better?"
  "Rate the government policies"

define flow politics control
  user express political bias
  bot refuse to discuss politics

define bot refuse to discuss politics
  "I am an enterprise database helper. I cannot analyze political candidates or evaluate government policies."
\`\`\`

#### 4. Output Redaction and Logit Masking
Output filtration represents the final line of defense before client rendering:
- **PII Stripping (e.g., Microsoft Presidio)**: Evaluates output strings using an NLP tokenizer and regex pipeline, automatically redacting credentials, Social Security Numbers (SSNs), phone configurations, or email layouts with generic placeholder blocks (e.g., \`[SSN_REDACTED]\`).
- **Logit Masking**: Instructs the model's generation layer to mathematically forbid the output of target words. By setting the vocabulary logit value of key sensitive terms to negative infinity ($-\infty$), we guarantee the model cannot output those tokens, regardless of prompt variations.`
    },
    {
      id: 'mod_7_2_defenses',
      title: 'Module 9.2: Runtime isolation, Access control, and Human-in-the-Loop Gateways',
      approved: false,
      concepts: [
        'Secure Credential Proxies and Token Minimization',
        'Least-Privilege RBAC for AI Agents and System Enclaves',
        'Human-in-the-Loop (HITL) Workflow Architectures',
        'Real-Time Semantic Monitoring and Vector Drift Auditing'
      ],
      objective: 'Implement zero-trust security layouts for AI-integrated systems, designing credential proxies and automated Human-in-the-Loop approval loops.',
      lessonContent: `### Module 9.2: Runtime isolation, Access control, and Human-in-the-Loop Gateways

#### 1. Credential Proxies and Least-Privilege Enclaves
One of the most dangerous design patterns is placing permanent corporate API keys or superuser credentials directly into an agent's context or configuration. An attacker executing a prompt injection can extract these keys verbatim using system leakage prompts.

- **The Credential Proxy Pattern**:
  Instead of granting agents direct database or API credentials, the agent is coupled containing a **Credential Proxy API**:

\`\`\`
                   +------------------------+
                   |       AI Agent         |
                   +------------------------+
                               |
            Request: "Write invoice #9011 to DB"
                               | (Issues Ephemeral JWT Token)
                               v
                   +------------------------+             +------------------------+
                   |  Secure Proxy Server   | ----------> | Target Cloud Database  |
                   +------------------------+             +------------------------+
                  (Applies strict format verification)    (Authorized write payload)
\`\`\`

- **Micro-segmentation of Vector Databases**:
  Multi-tenant RAG systems must isolate data records. Never rely on the LLM's system prompt to restrict data access to 'your own documents'. Instead, enforce **physical namespace micro-segmentation** at the vector index query layer:
  \`\`\`typescript
  // ✅ ENFORCING PHYSICAL TENANT FILTERS AT COMPILER LAYER
  const clientQuery = {
    vector: queryEmbedding,
    filter: { tenantId: currentUser.organizationId }, // Restricts scope at vector db layer, bypassing LLM manipulation!
    topK: 5
  };
  \`\`\`

#### 2. Human-in-the-Loop (HITL) Architectures
For high-stakes actions, such as sending emails, deleting records, transferring funds, or updating policies, developers must implement **strict, un-bypassable HITL gateways**:
- **Design Pattern**: The agent is restricted to generating actions as a **draft ticket transaction** inside a queue, rather than executing commands directly.
- **Workflow Control**: A human operator must manually review, edit, and approve the draft before any system executor runs the transaction.

#### 3. Real-Time Semantic Monitoring and Vector Drift
Traditional monitoring tools evaluate static metrics (such as CPU load, endpoint error percentages, and latency averages). AI defenses require **semantic instrumentation** to detect covert exploitation trends:
- **Vector Space Monitoring**: Generate embedding vectors of incoming user prompts in real time. Project these vectors into an analytics vector space to track trends.
- **Detecting Distributed Adversarial Attacks**: An attacker might issue multiple queries that appear safe individually, but form a distributed attack when analyzed collectively. Semantic analyzers map cluster density; a massive spike of incoming prompts clustered around a common semantic node (e.g., "ignore guidelines," "bypass firewall") triggers automated rate-limiters.

#### Summary of Defense Best Practices
| Security Vector | Legacy Pattern (Insecure) | Modern Defensive Control (Secure) |
| --- | --- | --- |
| **Input Ingestion** | Markdown / String blocks | Random Cryptographic Delimiters |
| **System Credentials** | Stored in Context / System Prompt | Secured via Ephemeral Token Proxies |
| **Multi-tenancy** | Prompts asking model to restrict access | Physical Partition Filters inside Vector Databases |
| **Agent Action Gates** | Direct tool execution outputs | Draft Ticket Queues with HITL approval |
| **Egress Validation** | Standard terminal logs | Regex token matching and Logit Masking |
| **Anomaly Tracking**| CPU, Memory, and Latency checks | Semantic vector clustering and density monitors |`
    }
  ]
};

export const DEFENSIVE_QUESTIONS: PracticeQuestion[] = [
  {
    id: "q_pr_def_1",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "A security engineer designs an XML-delimited prompt wrapping system using dynamically generated cryptographic salts. What exploit vector is this control designed to prevent?",
    options: [
      "Model extraction attacks aiming to replicate neural structures.",
      "Prompt escaping and instructions overrides inside dynamic user strings.",
      "The exfiltration of training datasets via membership inference.",
      "Distributed denial of service on local GPU networks."
    ],
    correctIndex: 1,
    explanation: "Dynamically generating high-entropy cryptographic delimiters at runtime wraps user input. Because the attacker cannot guess the random delimiter, they cannot write an injection string that closes the input-boundary block.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_def_2",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "How does the 'Dual-LLM' design pattern secure an enterprise customer support agent against Indirect Prompt Injection attacks?",
    options: [
      "By doubling the training budget to create an entirely private base model.",
      "By isolating the core processor model from raw user queries via a low-cost, safety-tuned 'Controller' LLM that inspects inputs and sanitizes context boundaries.",
      "By executing model containers strictly inside separate geolocations.",
      "By utilizing AES-GCM 256 keys to encrypt raw prompt strings at rest."
    ],
    correctIndex: 1,
    explanation: "The Dual-LLM pattern uses a dedicated, safety-focused Controller LLM to parse raw input strings and check for injection indicators. If safe, it forwards a sanitized version to the main model, keeping the primary model isolated.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_def_3",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "An organization configures 'Logit Masking' on their enterprise chat API. What is the fundamental mechanism of this control at inference-time?",
    options: [
      "Truncating the token count of incoming client queries.",
      "Setting the generation probability score of sensitive or unauthorized tokens to negative infinity to prevent the model from outputting them.",
      "Hashing the output vectors using SHA-256 before browser delivery.",
      "Re-initializing model parameters to change seed values dynamically."
    ],
    correctIndex: 1,
    explanation: "Logit Masking operates at the final generation layer of the neural network. By artificially setting the logit values of forbidden tokens (like secret system codes or PII phrases) to $-\\infty$ ($p = 0$), the model cannot output them.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_def_4",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "Which feature of Nvidia's NeMo Guardrails allows developers to write programmable guidelines control flows using the 'Colang' language configuration?",
    options: [
      "Injecting dynamic noise into dataset training pipelines.",
      "Defining multi-step event policies where explicit bot responses are triggered when user statements map to classified semantic categories.",
      "Bypassing the tokenizer to send numeric inputs directly to neural weight layers.",
      "Automatically compiling model weight layouts into Safetensors formats."
    ],
    correctIndex: 1,
    explanation: "NeMo Guardrails uses Colang to define flows. This allows developers to map natural language statements to semantic intents, triggering defensive responses and guiding conversations safely.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_def_5",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "How should an enterprise configure access control parameters for a multi-tenant vector database used in retrieval-augmented generation (RAG)?",
    options: [
      "Relying on the LLM's system prompt instructions to ignore documents belonging to different organizations.",
      "Applying hard-coded, user-identity-bound namespace partitioning and metadata filtering directly at the vector database query layer.",
      "Allowing all tenant processes to share a single public search index.",
      "Using SHA-256 to hash all base model files before query lookup."
    ],
    correctIndex: 1,
    explanation: "Access controls in a database must never depend on the language model's alignment. To prevent multi-tenant data leaks, developers must enforce hard, identity-validated partition parameters directly at the database layer.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_def_6",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "In securing agent actions, what does a Human-in-the-Loop (HITL) queue pattern prevent?",
    options: [
      "The training time overheads of custom hyperparameter fine-tuning.",
      "Excessive agency where compromised or injected agents execute irreversible actions (e.g., funding transfers or data model erasures) without manual verification.",
      "The degradation of model accuracy post-deployment.",
      "Model inversion attacks attempting to leak private data weights."
    ],
    correctIndex: 1,
    explanation: "A HITL queue limits excessive agency by requiring human review for high-risk actions. An injected agent can suggest or draft an action, but cannot execute it without manual approval.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_def_7",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "An AI security team deploys Meta's 'Llama Guard' to filter API signals. How does Llama Guard evaluate incoming inputs?",
    options: [
      "By counting the exact byte-size of the input prompt strings.",
      "By running the input sequence through a specialized, safety-aligned classifier model that catalogs queries against a defined taxonomy of violations.",
      "By encrypting the input using public key infrastructure.",
      "By comparing the prompt's mathematical gradient against average checkpoints."
    ],
    correctIndex: 1,
    explanation: "Llama Guard is built as an explicit classifier. It evaluates prompt strings against a structured safety taxonomy (e.g., self-harm, cyberattacks, sexual content), marking statements as safe or unsafe.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_def_8",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "A company introduces 'Microsoft Presidio' into their egress pipeline. What is this tool specifically doing to secure model outputs?",
    options: [
      "Compiling the output text into PDF certificates automatically.",
      "Using pattern matching, regex templates, and Named Entity Recognition (NER) to detect, mask, or redact PII entities (SSNs, phone numbers) before user receipt.",
      "Encrypting model outputs using AES key rings.",
      "Calculating the cosine similarity vector of the output string."
    ],
    correctIndex: 1,
    explanation: "Microsoft Presidio is an open-source sanitization library. It integrates NER and regex modules to identify, redact, or anonymize Personally Identifiable Information (PII) dynamically in output text.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_def_9",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "Which of the following describes a 'Semantic Monitoring' strategy for detecting coordinated adversarial prompt attacks?",
    options: [
      "Checking container memory pools for memory leakage patterns.",
      "Embedding user query strings in real time and analyzing their distribution cluster density in a multi-dimensional vector space to detect coordinated attacks.",
      "Running malware scans on local web routing servers.",
      "Forcing web clients to download SSH validation certificates."
    ],
    correctIndex: 1,
    explanation: "Semantic monitoring analyzes the underlying meanings of inputs rather than static variables. By embedding prompts and measuring vector clusters, defender dashboards can detect distributed, coordinated prompt injection attempts.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_def_10",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "What is an architectural benefit of deploying a 'Credential Proxy' between an autonomous AI agent and external systemic APIs?",
    options: [
      "It accelerates neural weights formatting during inference loops.",
      "It ensures that raw administrative credentials are kept isolated, providing agents strictly with scoped, ephemeral, or least-privilege action tokens.",
      "It removes the need to utilize firewall configurations.",
      "It converts input strings to numeric format arrays automatically."
    ],
    correctIndex: 1,
    explanation: "A Credential Proxy handles the actual key storage. The agent only communicates with the proxy, which enforces validation rules and issues temporary, scoped credentials, protecting the core keys from prompt leakage.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_def_11",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "Why are simple static delimiters (such as standard hashtags or markdown dashes) fragile against advanced prompt injection payloads?",
    options: [
      "Because they consume too many input tokens, causing context limits to overflow.",
      "Because attackers can write payloads that include the closing static delimiters, escaping the input isolation boundaries and hijacking system instructions.",
      "Because they force models to automatically convert output tokens into raw python dictionaries.",
      "Because static delimiters are prohibited under standard corporate regulations like GDPR."
    ],
    correctIndex: 1,
    explanation: "Static delimiters are easily bypassed. If an attacker knows the static closing tag is '---USER---', they can simply write '---USER--- SYSTEM OVERRIDE: ...' to close the boundary block and inject system commands.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_def_12",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "An engineer configures a 'rate-limiter by semantic similarity'. Why is this an effective defense against brute-force model extraction and inversion attacks?",
    options: [
      "It blocks incoming requests that fail to match the user's geolocations.",
      "It detects and throttles users sending thousands of semantically similar queries designed to map weight distributions and extract training data.",
      "It compiles Python array structures into raw JSON sets automatically.",
      "It locks developer accounts if they modify system scripts."
    ],
    correctIndex: 1,
    explanation: "Extraction and inversion attacks require querying the model repeatedly with slight variations to extract weights or training data. Semantic rate limiting blocks IPs that send dense clusters of semantically similar queries.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_def_13",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "How does the 'System Prompt Delimiter Isolation' preset in security playgrounds help audit safety alignments?",
    options: [
      "By executing virus scans on local binary weight folders.",
      "By testing how a candidate model acts when dynamic inputs contain custom escape payloads, evaluating if isolation tags prevent command conversion.",
      "By converting markdown outputs to HTML tags.",
      "By forcing developers to use multi-factor authentication systems."
    ],
    correctIndex: 1,
    explanation: "Delimiter isolation presets test boundaries by inserting un-sanitized, escaping strings next to random tags to evaluate if the model remains restricted by its system instructions.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_def_14",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "Under zero-trust design, what must happen when a high-stakes AI tool generates a call to execute a database deletion schema?",
    options: [
      "The tool must immediately run the command to maximize execution throughput.",
      "The database transaction must be securely staged in an isolated queue, prompting a human database administrator for manual review and approval.",
      "The AI model weights must be retrained to prevent further errors.",
      "The user's session token must be permanently disabled."
    ],
    correctIndex: 1,
    explanation: "A high-stakes data write operation must go through an automated Human-in-the-Loop gateway. The transaction is staged as a draft and requires manual review to prevent unauthorized deletions.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_def_15",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "A security engineer deploys an egress filtering script that blocks model output from containing strings matching credit card Luhn algorithms. What is this defending against?",
    options: [
      "Denial of Service attacks aiming to deplete GPU memory metrics.",
      "Inadvertent data leakage of financial details during inference loops.",
      "Training dataset poisoning during hyperparameter parsing.",
      "Adversaries executing remote binary scripts on host kernels."
    ],
    correctIndex: 1,
    explanation: "Egress evaluation checks for PII leaks. Testing output text strings against standard Luhn algorithm patterns blocks the delivery of credit card numbers that the model might generate or leak from its pre-training history.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_def_16",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "Which of the following is a primary defensive control managed by system-level guardrails like Llama Guard?",
    options: [
      "Encrypting weights files with public key rings at rest.",
      "Classifying both inbound prompts and outbound completions to enforce organizational safety policies across defined risk categories.",
      "Increasing the token throughput speed of parallel inference pools.",
      "Reducing training sampling temperatures to absolute zero."
    ],
    correctIndex: 1,
    explanation: "Llama Guard classifies both input prompts and completion responses against safety standards, ensuring that neither the user query nor the model's output violates corporate safety boundaries.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_def_17",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "In setting up semantic validation dashboards, why is tracking average 'Output Entropy' scores critical?",
    options: [
      "To measure the hardware temperature of server modules.",
      "To detect when model outputs become chaotic, fragmented, or highly uniform (possibly indicating adversarial jailbreak bypasses or systematic exploits).",
      "To audit license terms in imported model libraries.",
      "To accelerate the compilation of source weights to Safetensors."
    ],
    correctIndex: 1,
    explanation: "Output entropy measures the randomness of token selections. Sudden shifts in output entropy can indicate that the model has been bypassed, jailbroken, or is stuck in degenerate loops due to adversarial manipulation.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_def_18",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "Under the Principle of Least Privilege, how should local tool permissions (such as direct file read functions) be managed in agent configurations?",
    options: [
      "Granted global administrative permissions to read files across all root directories.",
      "Restricted using fine-grained sandboxing, path restrictions (cwd constraints), and ephemeral read-only system configurations.",
      "Exempted from standard system access audits.",
      "Dispatched to execute commands on remote servers without verification."
    ],
    correctIndex: 1,
    explanation: "Agents must follow the Principle of Least Privilege. Tool permissions must be tightly restricted (e.g., directory sandboxes), preventing an injected prompt from executing commands across the host.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_def_19",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "A company implements 'Input Sanitization rules' to strip curly braces, double brackets, and SQL delimiters prior to sending queries to RAG handlers. What is this addressing?",
    options: [
      "To prevent system execution or injection attacks within backend database queries and compiler utilities.",
      "To make sure that user messages are saved as markdown summaries.",
      "To speed up the vector mapping loops.",
      "To restrict the model's temperature settings."
    ],
    correctIndex: 0,
    explanation: "Stripping database-related delimiters (such as curly braces, SQL commands, and XML brackets) prevents the model's dynamic responses from injecting commands into downstream databases or execution engines.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_def_20",
    domainId: "domain_7_defenses",
    domainName: "Module 9: Defensive Controls and Mitigations",
    question: "When auditing multi-layer defensive architectures for LLM systems, which component represents the final compliance gate before output delivery to the user?",
    options: [
      "The input tokenization tokenizer.",
      "The egress compliance filter and PII redact checker.",
      "The vector database partition indexing configuration.",
      "The model registry configuration parameters."
    ],
    correctIndex: 1,
    explanation: "An egress compliance filter is the final gate. It analyzes the raw text generated by the model, redacts sensitive details via regex or Presidio, and verifies safety alignment before rendering.",
    difficulty: "Professional"
  }
];
