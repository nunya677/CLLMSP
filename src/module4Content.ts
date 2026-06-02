import { StudyDomain, PracticeQuestion } from './types';

export const MODEL_PRIVACY_GLOSSARY = [
  {
    term: "Model Extraction (Theft)",
    definition: "An adversarial privacy attack where a competitor reconstructs or duplicates a proprietary model's behavior and weight approximations by systematically probing the API with queries and training a clone on the output responses."
  },
  {
    term: "Membership Inference Attack (MIA)",
    definition: "An attack that determines whether a specific individual's data record was included in a model's private training dataset by analyzing the model's confidence scores or perplexity variations."
  },
  {
    term: "Model Inversion",
    definition: "A reconstructive exploit that leverages high-fidelity output classifications or confidence scores to rebuild a representation of the original training data samples (e.g., medical profiles or user faces)."
  },
  {
    term: "Differential Privacy (DP)",
    definition: "A mathematical framework that limits privacy disclosure by adding controlled algorithmic noise during training (e.g., DP-SGD) or querying, bounding an individual's impact on model behavior via a privacy budget (Epsilon)."
  },
  {
    term: "Federated Learning",
    definition: "A decentralized training methodology where local models are trained independently on localized on-device datasets, and only weight updates (gradients) are aggregated globally, preserving raw data locality."
  },
  {
    term: "Gradient Leakage",
    definition: "A vulnerability in federated learning where an active adversary observes local weight gradients transmitted from client devices and mathematically reconstructs the client's raw input data."
  },
  {
    term: "Trusted Execution Environment (TEE)",
    definition: "Hardware-level security sandboxes (e.g., secure enclaves like Intel SGX or AWS Nitro Enclaves) that isolate and encrypt model weights and execution memory from the host system administrator."
  },
  {
    term: "Shadow Model Training",
    definition: "A precursor technique for Membership Inference Attacks where the attacker trains local 'shadow' models on known candidate datasets to mimic the target model and map output probability changes."
  },
  {
    term: "Model Watermarking",
    definition: "Injecting distinct, non-perceptible deterministic response patterns or specific test-behavior triggers into a trained model to trace and legally prove unauthorized license compliance breaches in downstream extraction replicas."
  },
  {
    term: "PII Sanitization (Redaction)",
    definition: "The automated process of parsing, tagging, and wiping personally identifiable information (such as credit cards, SSNs, and health files) from data corpora prior to training, fine-tuning, or vector retrieval indexing."
  }
];

export const MODEL_PRIVACY_DOMAIN: StudyDomain = {
  id: 'domain_2',
  name: 'Module 4: Model Security and Privacy',
  description: 'Deconstruct privacy-preserving machine learning. Master model extraction defenses, audit membership inference vulnerabilities, design robust privacy-preserving training pipelines using DP-SGD, and construct secure enclave model deployments.',
  approved: false,
  modules: [
    {
      id: 'mod_2_1_privacy',
      title: 'Module 4.1: Reconstruction Attacks: Extraction, Inversion, and Inference',
      approved: false,
      concepts: [
        'Model Extraction Scenarios and APIs Probing',
        'Model Inversion and Semantic Image/Text Reclamation',
        'Membership Inference Attack (MIA) Core Mechanics',
        'Confidence Score Quantization Defenses'
      ],
      objective: 'Discover and analyze reconstructive exploits targeting model checkpoints, implementing defense protocols like confidence score truncation and out-of-boundary querying filters.',
      lessonContent: `### Module 4.1: Reconstruction Attacks: Extraction, Inversion, and Inference

#### 1. Model Extraction (Model Theft)
Many businesses train custom large language models or fine-tune open weights on high-value, proprietary enterprise datasets. If these models are deployed behind standard public APIs, they are vulnerable to **Model Extraction** (OWASP LLM10: Model Theft).

In a model extraction attack, the adversary does not steal the model files directly from disk. Instead, they probe the model API with systematically generated prompts (representing diverse semantic contexts) and collect the generated output strings (or logits, when available). 
By pairing these inputs and outputs, the attacker builds a synthetic dataset (e.g., a "distillation dataset"). They then train a cheaper base model (such as a smaller transformer model) on this collected data. The resulting model mimics the proprietary model's performance at a microscopic fraction of the original training costs, representing a severe loss of intellectual property.

#### 2. Model Inversion
**Model Inversion** is a reverse-engineering exploit designed to extract private training data. It occurs when an attacker uses the outputs of a machine learning classifier to reconstruct the features of a specific training sample.

For example, in a facial recognition classifier, an attacker can input a target's name and run an optimization algorithm that iteratively adjusts an input noise image. By maximizing the model's confidence rating for that person's category, the optimization algorithm slowly converges onto a recognizable image of the target's face. 
In generative LLMs, model inversion manifests as prompt-guided state reconstruction, where attackers find specific high-entropy parameter paths that force the model to output verbatim snippets of sensitive training files.

#### 3. Membership Inference Attacks (MIA)
A **Membership Inference Attack** seeks to answer a key privacy question: "*Was this specific record used to train the target model?*"

This poses a critical compliance risk in healthcare or law enforcement (e.g., verifying if a patient with a specific disease was part of a clinical trial model).
- **The OVERFITTING Problem**: Models naturally exhibit lower "loss" (higher confidence, lower perplexity) on training samples compared to completely novel validation samples.
- **The Shadow Model Attack Vector**:
  1. The attacker creates multiple **Shadow Models** trained on datasets with known membership.
  2. The attacker queries these shadow models to observe the difference in logit output distributions for training vs. non-training items.
  3. A discriminator (usually a binary classifier) is trained on these probability curves.
  4. The calibrated discriminator evaluates the target model's output scores, pointing out exactly which clinical records were in the target training list with up to 95%+ accuracy.

#### Text-Based Architecture Diagram: Shadow Model Training pipeline for MIA
\`\`\`
[ Attacker knows candidate dataset ] ---> [ Train local Shadow Models ]
                                                      |
                                                      v (Observe logit differences)
[ Target Model API Probing ] ===> [ Calibrate MIA Discriminator ] ===> [ Is patient record in training dataset? (YES/NO) ]
\`\`\`

#### 4. Defensive Architectures: Score Quantization & Rate Limiting
To neutralize reconstructive exploits, security architects must deploy aggressive egress filters at model gateways:

- **Quantization of Output Logits**: Stop returning full, high-precision floating-point confidence scores. Round these values off or strip out all scores except the top-1 predicted token (\`top_k=1\`), depriving the solver of the mathematical gradients needed for inversion or shadow-model calibration.
- **Query Entropy Auditing**: Monitor client query patterns for rapid, systematic semantic searches that attempt to map boundary coordinates.

\`\`\`typescript
// ❌ INSECURE API HANDLER (Exposes detailed probability confidence)
app.post("/api/predict", (req, res) => {
  const { input } = req.body;
  const prediction = model.evaluate(input);
  // Returns raw, high-precision floats: [0.985521, 0.01221, 0.002269]
  res.json({ prediction: prediction.probabilities }); 
});

//  SECURE COMPLIANCE API HANDLER (Quantized Confidence Score)
function buildSecurePredictionResponse(probabilities: number[]): string[] {
  // 1. Return strictly the class label without raw probabilities, or round metrics heavily
  const topIndex = probabilities.indexOf(Math.max(...probabilities));
  const roundedMax = Math.round(probabilities[topIndex] * 10) / 10; // Truncate detail
  
  return [\`Class_\${topIndex}\`, \`Confidence: \${roundedMax}\`];
}
\`\`\`

#### Key Takeaways
- Model extraction clones operational boundaries without accessing the system kernel.
- Overfitting is the main mathematical contributor to Membership Inference exploits.
- Quantizing confidence scores and restricting output probability lists prevents gradient reconstruction trackers.`
    },
    {
      id: 'mod_2_2_privacy',
      title: 'Module 4.2: Data Leakage, Training Privacy, and Secure Deployment',
      approved: false,
      concepts: [
        'Data Leakage in Context Windows and RAG Outlays',
        'Differential Privacy and DP-SGD Algorithms',
        'Federated Learning and Gradient Leakage Mitigation',
        'Secure Real-time Enclave Deployments (TEEs)'
      ],
      objective: 'Implement mathematical and enclave-level configurations to secure data pipelines from privacy loss, deploying differential privacy budgets and hardware-gapped runtimes.',
      lessonContent: `### Module 4.2: Data Leakage, Training Privacy, and Secure Deployment

#### 1. Data Leakage Risks in Prompt Contexts
Generative models are highly communicative: they can easily memorize sensitive information provided in their context windows. Common leaks are:
- **RAG Multi-Tenant Leakage**: Injecting customer-A's database data into customer-B's retrieval context during vector queries.
- **Verification of Dynamic Context Boundaries**: System instructions and vector outputs must remain segregated at the API rendering engine.

#### 2. Differential Privacy & DP-SGD
To mathematically guarantee that a model's outputs do not compromise the privacy of any single individual in the training dataset, we use **Differential Privacy (DP)**. 

The gold standard for training secure models is **Differentially Private Stochastic Gradient Descent (DP-SGD)**. During backpropagation, DP-SGD restricts memorization:
1. **Per-Sample Gradient Clipping**: Limits the influence that any single training instance (e.g., one medical file) can have on updating the model weight parameters.
2. **Controlled Noise Addition**: Injecting Gaussian or Laplacian noise directly into the clipped gradients before updating the weight matrices.

By adjusting these steps, developers balance a rigorous mathematical **Privacy Budget (Epsilon, \`ε\`)**:
- Low \`ε\` values (e.g., \`ε < 1.0\`) indicate ironclad privacy boundaries with a minor impact on model accuracy.
- High \`ε\` values indicate a high risk of specific sample memorization and eventual data leakage.

#### 3. Decentralized Workflows: Federated Learning & Gradient Leakage
Federated Learning enables devices to collaboratively learn a shared prediction model while keeping all training data locally on individual devices (e.g., dynamic keyboard dictionary predictive models on mobile devices). 

- **The Gradient Leakage Threat**: Although raw files never leave the device, sending raw gradients is insecure. Adversaries running malicious central aggregators can use optimization solvers to mathematically reconstruct the client's original image or text parameters from their gradient vectors.
- **Mitigation Pattern**: Secure federated networks must require **Secure Aggregation (SecAgg)** protocol layers, which encrypt gradients during transport and only allow mathematical decryption once a threshold of multiple client updates has been combined.

#### 4. Hardware Isolation: Trusted Execution Environments (TEEs)
Deploying highly sensitive model checkpoints requires hardware isolation to prevent unauthorized cloud database administrators or malware-infected host OS layers from reading raw weight matrices or user query contents.

We deploy secure models inside **Trusted Execution Environments (TEEs)** (such as AWS Nitro Enclaves, AMD SEV-SNP, or Intel SGX):
- All data entering the enclave (both user questions and network data) undergoes immediate encryption.
- Model weights are loaded and decrypted strictly within the physical hardware's cache registers.
- Even with root terminal access, the server owner cannot view the decrypted database records or model parameters in system memory, creating a complete security boundary for proprietary models.

#### Text-Based Architecture Diagram: Trusted Execution Environment (TEE) Isolation Boundary
\`\`\`
[ Host OS (Untrusted Cloud Admin) ] 
       |
  (No Access to Enclave Memory Space)
       |
       +---> [ Physical Secure Enclave (HW Encryption Key) ]
             |  - Model Weights decrypted in HW Registers
             |  - Decrypts query: "Summarize Patient ID: 310"
             |  - Computes securely, outputs encrypted summarize back
\`\`\`

#### LMS Assessment Tip: Privacy Budgets
*CLLMSP candidates are frequently tested on the inverse relationship of the Differential Privacy Epsilon (ε) parameter. Decreasing the budget parameter ε increases security, protecting training records from reconstruction, but typically lowers model training convergence rates and ultimate prediction accuracy.*`
    }
  ]
};

export const MODEL_PRIVACY_QUESTIONS: PracticeQuestion[] = [
  {
    id: "q_pr_4_1",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "A health tech firm is preparing to deploy an LLM diagnostic aid. To ensure patient privacy, the architect wants to mathematically guarantee that an adversary cannot determine whether any specific medical record was included in the training corpus. What engineering technique provides this absolute assurance?",
    options: [
      "Configuring differential privacy via DP-SGD during model training.",
      "Storing all model weight files in locked hardware TEE containers.",
      "Adopting the Safetensors format serialization standard for model checkpoints.",
      "Validating dynamic inputs through a Llama Guard classifier before model evaluation."
    ],
    correctIndex: 0,
    explanation: "Differential Privacy (DP) remains the only formal mathematical framework that limits and bounds privacy disclosure. Deployed during backpropagation via Differentially Private Stochastic Gradient Descent (DP-SGD), it limits individual record leverage by clipping gradients and injecting controlled mathematical noise.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_4_2",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "During a security audit, a penetration tester is attempting to reconstruct high-fidelity facial images from a proprietary facial-recognition classifier by systematically modifying input noise to maximize the target's predictive class confidence score. What category of exploit is being demonstrated?",
    options: [
      "Model Extraction Attack.",
      "Model Inversion Attack.",
      "Vector Collision Ingress.",
      "Sybil Poisoning of the training dataset."
    ],
    correctIndex: 1,
    explanation: "Model Inversion operates by reverse-engineering a classifier's outputs (confidence scores or predicted probabilities) to reconstruct the original training samples or retrieve their primary facial/text features.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_4_3",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "In a 'Shadow Model Training' pipeline used for calibrating a Membership Inference Attack, what is the sequence of actions executed by the attacker?",
    options: [
      "Poisoning the central RAG vector index with duplicate documentation arrays to trigger model overfitting.",
      "Training local shadow models on known candidate datasets to match output probability curves and training a binary discriminator to classify those curves.",
      "Accessing active server memory registers using timing-based side-channel leaks.",
      "Intercepting model weight parameters directly at cloud storage ports."
    ],
    correctIndex: 1,
    explanation: "To carry out an MIA, an attacker trains local shadow models on known training/validation datasets, maps the differences in output probability confidence distributions, and trains a binary classifier to determine if a specific data point was used in training.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_4_4",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "A security architect is configuring an API Gateway egress filter to block Model Extraction attacks. Which defensive strategy represents the most effective immediate barrier to slow down mathematical reconstruction calculators?",
    options: [
      "Enabling SSL/TLS 1.3 on all endpoint web channels.",
      "Quantizing or stripping down output logits, reverting only labels or extremely rounded, low-precision confidence scores (e.g., top_k=1).",
      "Validating the dynamic input prompt using regular expressions matching command words.",
      "Converting the backpropagation loss optimizer to use gradient descent parameters strictly."
    ],
    correctIndex: 1,
    explanation: "Model extraction requires analyzing high-precision confidence scores (logits) to calibrate clone parameters. Quantizing, truncating, or stripping these probabilities (e.g. returning only top_k=1 predictions without floats) removes the mathematical gradients attackers rely on to distill models.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_4_5",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "Under the OWASP Top 10 for LLM Applications list, where is Model Extraction classified, and what consists its major threat impact?",
    options: [
      "OWASP LLM03: Data Poisoning; leads immediately to backdoor system takeovers.",
      "OWASP LLM10: Model Theft; leading to loss of corporate intellectual property and brand reproduction compromises.",
      "OWASP LLM06: Sensitive Data Disclosure; leading directly to leakage of local operating environment ports.",
      "OWASP LLM08: Excessive Agency; leading to uncontrolled agent runtime executions."
    ],
    correctIndex: 1,
    explanation: "Model Extraction aligns with OWASP LLM10: Model Theft. It is an IP and proprietary asset compromise, permitting competitor applications to duplicate the capabilities of high-value models at a fraction of initial training costs.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_4_6",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "A financial organization is building a localized federated training system for processing credit summaries. How does a malicious centralized server execute gradient leakage on a target client device?",
    options: [
      "By injecting Python command loops directly into client browser cookies.",
      "By analyzing transmitted gradient update arrays and using optimization algorithms to mathematically reconstruct the client's private training inputs.",
      "By forcing client devices to scale down their model sizes using memory-exhaustion payloads.",
      "By altering vector index similarity calculations on local client nodes."
    ],
    correctIndex: 1,
    explanation: "Gradient Leakage in federated learning is a serious threat where an observer (such as a compromised coordinator server) analyzes local gradient vectors and reverse-engineers the client's raw input parameters.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_4_7",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "What hardware engineering defense protects model weights from cloud network host administrators who holds physical root permissions on the server?",
    options: [
      "Deploying the network backend over a multi-region VPC.",
      "Running the model checks strictly inside physical Trusted Execution Environments (TEEs) or secure hardware enclaves.",
      "Saving all model check outputs as compressed ZIP folders.",
      "Enforcing rate-limits on TCP port 3000."
    ],
    correctIndex: 1,
    explanation: "Trusted Execution Environments (TEEs), such as AWS Nitro Enclaves or AMD SEV-SNP, encrypt runtime memory at the CPU level. Even with root OS permissions, a system administrator cannot view the model weights or input variables processed inside the enclave.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_4_8",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "When applying Differential Privacy, what is the operational outcome of reducing the Epsilon (ε) privacy budget from 8.0 down to 0.5?",
    options: [
      "Model safety diminishes because the noise distribution curves expand uncontrollably.",
      "Data privacy protection increases significantly, reducing memorization exploits, but model prediction accuracy typically degrades.",
      "The system becomes vulnerable to legacy deserialization exploits since formatting standards must be scaled back.",
      "Database read write operational overhead scales up geometrically."
    ],
    correctIndex: 1,
    explanation: "The Epsilon (ε) budget measures privacy loss. Decreasing ε strictly limits the model's capacity to memorize individual data points, increasing overall privacy protection, but the added noise typically degrades model utility.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_4_9",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "Which pattern represents a common compliance threat associated with 'Memorization' in generative deep learning models?",
    options: [
      "The model failing to converge on suitable local optima during epochs.",
      "Verbatim reproduction of copyrighted training literature, credit card details, or health documents when provided with target triggering prompts.",
      "An increase in API latency due to vector search indexing delays.",
      "The automatic deletion of old checkpoints due to local storage limits."
    ],
    correctIndex: 1,
    explanation: "LLMs can fail to generalize and instead memorize training samples. When prompted with specific sequences, the model may output verbatim PII, SSNs, or copyrighted materials, creating massive compliance and data leakage risks.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_4_10",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "Why does standard federated learning require a 'Secure Aggregation' (SecAgg) protocol to protect local client endpoints?",
    options: [
      "To compress network payloads to fit within browser payload sizes.",
      "To ensure gradients are aggregated collectively and securely without exposing individual client updates directly to the centralized server.",
      "To enforce standard multi-turn conversation memory buffers.",
      "To decrypt model weights before loading legacy PyTorch checkpoints."
    ],
    correctIndex: 1,
    explanation: "SecAgg processes gradients via secure multi-party computation. It aggregates client model updates cryptographically, allowing the central server to see only the combined sum of all updates and preventing gradient leakage from individual devices.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_4_11",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "A team wants to legally trace and identify instances where their proprietary LLM weights have been stolen and deployed on third-party commercial portals. What technique should they use?",
    options: [
      "Embedding model watermarking triggers inside the trained model weights.",
      "Enabling strict firewall block rules on the API gateways.",
      "Encrypting the model weight checkpoints using SHA-512 signatures.",
      "Increasing the differential privacy budget (Epsilon) to exactly 10.0."
    ],
    correctIndex: 0,
    explanation: "Model Watermarking embeds specific, non-perceptible deterministic response patterns or triggers into weights. If a competitor steals and deploys the weights, the owner can query the competitor's API with specific triggers and verify the watermark to prove theft.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_4_12",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "During a vulnerability test, a security engineer discovers that an LLM outputs confidential system configurations when queried with its validation set perplexity targets. What structural error is being exploited here?",
    options: [
      "Model overfitting and memorize metrics disclosure.",
      "Buffer overflow in the GPU execution cores.",
      "Insecure Direct Object References in the model database keys.",
      "Cross-Site Scripting via model terminal logging outputs."
    ],
    correctIndex: 0,
    explanation: "Overfitting causes the model directory to memorize raw data sequences. These memorized strings can be triggered by specific search prompts, leading to unintentional confidential disclosure.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_4_13",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "A clinical database architect wants to anonymize medical files. They plan to truncate clinical records so that each patient sequence is indistinguishable from at least k-1 other records in the database. What standard is being deployed here?",
    options: [
      "Differential Privacy.",
      "k-Anonymity.",
      "Homomorphic Encryption.",
      "Verifiable Credentials."
    ],
    correctIndex: 1,
    explanation: "This is the definition of k-Anonymity. It ensures that any individual's record cannot be distinguished from at least k-1 other records in the released dataset, preventing direct re-identification.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_4_14",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "What is 'Gradient Clipping' in the context of DP-SGD training implementations?",
    options: [
      "Restricting high weight updates during training to avoid hardware storage overflows.",
      "Bounding the maximum influence (L2 norm) that any single training sample's gradient update can have on model parameter optimization steps.",
      "Removing invalid words from input token sequences prior to optimization runs.",
      "Stripping off excess layers to accelerate model runtime speeds."
    ],
    correctIndex: 1,
    explanation: "Gradient Clipping bounds the gradient of each sample to a maximum value (such as a predefined threshold C). This ensures that no single outlier or highly sensitive record can excessively alter model decision boundaries.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_4_15",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "Which risk scenario is most characteristic of 'Sensitive Data Disclosure' (OWASP LLM06) in an LLM RAG setup?",
    options: [
      "The server falling offline due to high-throughput token flooding.",
      "The vector store returning document embeddings belonging to another tenant's account because metadata filters are missing query constraints.",
      "Attackers downloading model weight files after exploiting weak root credentials on SSH connections.",
      "A script running dynamic database drops because SQL parameters are unsanitized."
    ],
    correctIndex: 1,
    explanation: "OWASP LLM06 relates to Sensitive Data Disclosure. In RAG pipelines, this commonly manifests when missing metadata access filters allow vector similarity queries to return unauthorized tenant documentation segments.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_4_16",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "How does Homomorphic Encryption enhance ML model inference security?",
    options: [
      "By translating Python scripts to secure WebAssembly flags prior to compile steps.",
      "By allowing the host cloud server to execute model predictions directly on encrypted user data inputs without decrypting them first, preserving client privacy.",
      "By encrypting the physical machine's GPU memory arrays fromTiming-based attacks.",
      "By enforcing strict rate-limits on API queries using token bucket thresholds."
    ],
    correctIndex: 1,
    explanation: "Homomorphic Encryption is a cryptographic method that enables mathematical computations directly on ciphertext. This allows AI servers to process secure inputs and supply predictions to users without ever gaining access to the raw data.",
    difficulty: "Expert"
  },
  {
    id: "q_pr_4_17",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "A financial developer is scrubbing raw ledger records. They replace names, credit card digits, and SSNs with placeholder strings like '[REDACTED_NAME]' and '[REDACTED_SSN]'. What data security process have they conducted?",
    options: [
      "Differential Privacy budgeting.",
      "Personally Identifiable Information (PII) Sanitization and Redaction.",
      "Gradient obfuscation via SecAgg routing.",
      "Zero-Knowledge proving validation."
    ],
    correctIndex: 1,
    explanation: "This is PII Sanitization/Redaction. Replacing raw, high-value sensitive identifiers with dynamic placeholder tags prevents the model from memorizing and leaking this data.",
    difficulty: "Associate"
  },
  {
    id: "q_pr_4_18",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "An AI company discovers that a competitor is query-scraping their diagnostic model to build a clone service. If the developer wants to block this model extraction dynamically, what pattern should they implement?",
    options: [
      "Deploying a rate-limiting and query semantic entropy checker to block abnormally rapid, systematic variations of prompts.",
      "Rewriting system prompts in alternative languages like Latin or Klingon.",
      "Changing the model weights format from Safetensors back to PyTorch .pt weights.",
      "Replacing their model parameters with randomized Gaussian weight variables."
    ],
    correctIndex: 0,
    explanation: "By deploying query pattern checks (such as analyzing request distributions for systematic coordinate probing) and combining them with sliding-window user rate-limits, you block the high-volume query-scraping needed to copy a model.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_4_19",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "How can a model auditor estimate if a public model is highly vulnerable to Membership Inference Attacks without possessing the model weights?",
    options: [
      "By measuring model performance on a list of validation dataset items and comparing the confidence distributions against entirely unique holdout data samples.",
      "By submitting PyTorch deserialize scripts into the client website chat form.",
      "By testing server susceptibility to standard SQL injection techniques.",
      "By verifying that model outputs are delivered within JSON structures."
    ],
    correctIndex: 0,
    explanation: "A model's vulnerability to MIA corresponds to over-fitting. Auditors can evaluate this by checking if the model displays disproportionately high confidence (low loss) when queried with dataset candidates versus completely unique holdout samples.",
    difficulty: "Professional"
  },
  {
    id: "q_pr_4_20",
    domainId: "domain_2",
    domainName: "Module 4: Model Security and Privacy",
    question: "When deploying a cloud ML assistant, which layered architecture represents the most secure setup for privacy and intellectual property safeguarding under a zero-trust model?",
    options: [
      "Configuring a simple system prompt and deploying the API on a public network port without proxy routing.",
      "Running the model within a hardware secure enclave (TEE), standardizing a low differential privacy budget (DP-SGD) during pre-training, sanitizing dynamic PII context, and quantizing confidence scores returned by public API gateway filters.",
      "Encrypting model weights with AES-256 keys and sharing the decryption logic dynamically in the user's web browser cookies.",
      "Configuring the model to run on an absolute offline container with no capability to utilize context database RAG indexing."
    ],
    correctIndex: 1,
    explanation: "Zero-trust model privacy requires defense-in-depth: combining isolated hardware runtimes (TEEs), privacy guarantees (DP-SGD), cleaning sensitive training inputs (PII redaction), and restricting egress information leaks (score quantization).",
    difficulty: "Expert"
  }
];
