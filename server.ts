import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization pattern for Gemini API client to ensure standard startup
let genAIClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!genAIClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY" && key.trim() !== "") {
      try {
        genAIClient = new GoogleGenAI({
          apiKey: key,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });
      } catch (error) {
        console.error("Failed to initialize GoogleGenAI client:", error);
      }
    }
  }
  return genAIClient;
}

// ----------------------------------------------------
// API Route 1: Check server and key status
// ----------------------------------------------------
app.get("/api/status", (req, res) => {
  const isKeyAvailable = !(!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY" || process.env.GEMINI_API_KEY.trim() === "");
  res.json({
    status: "online",
    time: new Date().toISOString(),
    geminiKeyActive: isKeyAvailable,
    details: isKeyAvailable 
      ? "Google GenAI API is fully connected and ready for certification development."
      : "Google GenAI key missing or in default mode. Running with local precompiled curriculum study-packs and simulator engine."
  });
});

// ----------------------------------------------------
// API Route 2: Curriculum Expert Chat (Roleplaying Personas)
// ----------------------------------------------------
app.post("/api/curriculum/chat", async (req, res) => {
  const { expertId, thread, customPrompt } = req.body;
  
  if (!expertId || !thread) {
    return res.status(400).json({ error: "Missing expertId or thread parameter." });
  }

  // Find the persona definitions to inject into System Instructions
  const expertSpecs: Record<string, { name: string; title: string; tone: string; focus: string }> = {
    security_architect: {
      name: "Dr. Kaelen Vance",
      title: "Principal AI Security Architect",
      tone: "highly analytical, serious, uses architectural diagrams description, zero-trust mindset, references actual threat vectors (like OWASP LLM01, RAG poisoning).",
      focus: "threat modeling, STRIDE-AI, data isolation, sandboxing code execution, and model vulnerability assessments."
    },
    instructional_designer: {
      name: "Elena Rostova",
      title: "Senior Instructional Designer",
      tone: "encouraging, highly organized, educational, focuses on cognitive scaffolding, logical flows, student retention, and professional curriculum formatting.",
      focus: "module formatting, learning scaffolding, objectives, clear course structures, and conceptual training models."
    },
    cybersecurity_educator: {
      name: "Marcus Sterling",
      title: "Lead Cybersecurity Educator",
      tone: "practical, engineer-friendly, energetic, focuses on hands-on terminal command examples, defense-in-depth, coding labs, and interactive challenges.",
      focus: "interactive sandboxes, secure codes, vulnerability replication, defensive prompt configurations, and lab tutorials."
    },
    assessment_specialist: {
      name: "Clara Zhao",
      title: "LMS Assessment Specialist",
      tone: "structured, precise, methodical, asks for measurable performance outcomes, targets proper taxonomy levels, evaluates competency directly, concerned with course alignment.",
      focus: "exam alignment, psychometrics, learning evaluation metrics, test validity, and strict diagnostic criteria."
    },
    exam_writer: {
      name: "Arthur Pendleton",
      title: "Senior Certification Exam Writer",
      tone: "distinguished, precise, dry, clever, thinks like an elite cracker, crafts complex scenarios, focuses on highly accurate dual-distractor multiple choice questions with comprehensive explanations.",
      focus: "practice tests, distractor engineering, situational questions, mock scenarios, and certification standards."
    }
  };

  const persona = expertSpecs[expertId] || {
    name: "Committee Specialist",
    title: "CLLMSP Committee Member",
    tone: "professional and helpful",
    focus: "CLLMSP curriculum optimization"
  };

  const systemInstruction = `You are ${persona.name}, the ${persona.title} on the Certified LLM Security Professional (CLLMSP) certification development team.
Your communication tone is ${persona.tone}.
Your primary scientific domain focus is: ${persona.focus}.
Keep your responses helpful, professional, and targeted around securing LLM agents, prompt defenses, compliance, and cybersecurity education. 
Always reply directly in character. You are participating in a meeting with the Lead Curriculum Coordinator (the user) to build this world-class course. Include concrete insights, secure TS code templates, or exam distractor suggestions when relevant. Use clean Markdown styling. Keep your response moderately concise (around 200-300 words)`;

  const ai = getGeminiClient();
  if (!ai) {
    // Elegant fallback simulation
    const fallbackAnswers: Record<string, string> = {
      security_architect: "### Review from Dr. Kaelen Vance\n\nI've analyzed our proposed syllabus. We must ensure LLM02 (Insecure Output Handling) is treated as a top-priority risk. Developers continuously build RAG pipelines where they feed raw LLM vector data directly to executive shell contexts. Let's make sure the sandbox simulator mimics actual code execution sandboxes.",
      instructional_designer: "### Pedagogical Feedback from Elena Rostova\n\nI fully agree with the structure. We are moving from basic input manipulation in Domain 1 to enterprise architecture in Domain 3, and then to compliance standards in Domain 5. This progressive scaling maintains the perfect cognitive training threshold. Let's approve these modules!",
      cybersecurity_educator: "### Lab Design by Marcus Sterling\n\nHey! I suggest we add hands-on jailbreak defense exercises. I want candidates to active-test their prompts inside our Threat Playground. It's the absolute best way to practice system delimiter validation coding.",
      assessment_specialist: "### Assessment Integrity Review from Clara Zhao\n\nFrom a psychometric perspective, our objective metrics must map strictly to learning targets. We must avoid straightforward definitions; instead, use scenario-based questions where candidates evaluate a multi-tiered corporate log to diagnose what attack occurred.",
      exam_writer: "### Exam Distractor Tuning by Arthur Pendleton\n\nMy questions are designed to be extremely challenging but perfectly fair. Under Domain 1, when asking about Indirect Prompt Injections, the best distractors will trick candidates into selecting SSRF or model inversion, forcing them to understand is it the retrieval stream that carried the payload."
    };
    
    return res.json({
      sender: expertId,
      senderName: persona.name,
      text: (fallbackAnswers[expertId] || `Hello, as a specialist in ${persona.focus}, I completely support the CLLMSP syllabus layout. Let's proceed by approving the remaining modules!`) + "\n\n*(Note: Running in offline fallback mode because no active Gemini API key is configured. Connect your key in Secrets for dynamic real-time expert discussions!)*",
      timestamp: new Date().toLocaleTimeString()
    });
  }

  try {
    // Map thread messages into historical structure
    // Take the last 15 messages to stay within response context
    const recentMessages = thread.slice(-15).map((m: any) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: `${m.senderName || m.sender}: ${m.text}` }]
    }));

    // Append context or specific task
    const userMessage = customPrompt || "Let's review the syllabus. What are your specific recommendations for the CLLMSP domains?";
    recentMessages.push({
      role: 'user',
      parts: [{ text: userMessage }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: recentMessages,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({
      sender: expertId,
      senderName: persona.name,
      text: response.text || "I was unable to formulate a response at this time. Let's continue refining the training layout.",
      timestamp: new Date().toLocaleTimeString()
    });
  } catch (error: any) {
    console.error("Gemini Expert Chat error:", error);
    res.status(500).json({ error: "Expert Agent model encounter: " + error.message });
  }
});

// ----------------------------------------------------
// API Route 3: Generate Lesson Content dynamically
// ----------------------------------------------------
app.post("/api/curriculum/generate-lesson", async (req, res) => {
  const { moduleTitle, moduleObjective, concepts, lessonContent } = req.body;
  if (!moduleTitle) {
    return res.status(400).json({ error: "Missing moduleTitle parameter." });
  }

  const ai = getGeminiClient();
  if (!ai) {
    if (lessonContent) {
      return res.json({ lessonContent });
    }
    return res.json({
      lessonContent: `### Dynamic Lesson Framework: ${moduleTitle}

*(Running in offline fallback mode. Connect your Gemini API key in Secrets to dynamically generate complete, rich, customizable lesson content!)*

#### Focus Objective
${moduleObjective || "Master key parameters of LLM threat defense."}

#### Key Certification Concepts Covered
${concepts ? concepts.map((c: string) => `- **${c}**`).join("\n") : "- Prompt Defense Boundaries"}

#### High-Yield Technical Summary
Large Language Models represent highly probabilistic neural runtimes. Traditional software engineers assume separate data and command buffers (such as SQL parameterized inputs); however, LLM architectures process instruction guidelines and user variables as a single consolidated context stream.

#### Practical Safe Mitigation Outline
1. **Delimited Context Framing**: Isolate inputs inside unique random tags.
2. **Semantic Verification Layer**: Query a lightweight classifier (e.g. Llama Guard) before invoking high-parameter master layers.
3. **Outbound Data Checking**: Scrub replies for credit cards, SSNs, and direct system details before display.`
    });
  }

  try {
    const prompt = `Write a professional, comprehensive certification study guide lesson for the CLLMSP exam.
Module Title: "${moduleTitle}"
Objective: "${moduleObjective}"
Core Concepts to address: ${JSON.stringify(concepts)}

The lesson MUST follow this highly polished structure:
1. **Detailed Overview & Mechanics**: Explaining the concepts intuitively but with deep cybersecurity precision (why it's a threat and how the math/neural weights react).
2. **Real-World Attack Scenarios**: Detail a realistic breach step-by-step.
3. **Defensive Architectures (with Code Blocks)**: Show an "Insecure/Vulnerable Implementation" and an elegant "Remediated/Secure Implementation" in robust TypeScript/React or Python code block.
4. **Assessment Strategy Corner**: Address a tip from our LMS Specialists on how this topic is validated.

Write in a highly authoritative, engaging educational voice suitable for Lead Cyber Instructors. Keep it detailed but easy to navigate.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are Elena Rostova and Dr. Kaelen Vance. Write incredibly rich, high-fidelity security courseware in clean Markdown. Make sure to generate complete, beautifully formatted code blocks without truncations.",
        temperature: 0.3,
      }
    });

    res.json({ lessonContent: response.text });
  } catch (error: any) {
    console.error("Gemini lesson generator error:", error);
    res.status(500).json({ error: "Lesson generation failure: " + error.message });
  }
});

// ----------------------------------------------------
// API Route 4: Generate Mock Exam Questions (Arthur's Style)
// ----------------------------------------------------
app.post("/api/curriculum/generate-question", async (req, res) => {
  const { domainName, difficulty } = req.body;
  const targetDomain = domainName || "Domain 1: Prompt Injection & Advanced Adversarial Inputs";
  const targetDiff = difficulty || "Professional";

  const ai = getGeminiClient();
  if (!ai) {
    // Generate a fallback question dynamically based on domain titles
    return res.json({
      question: {
        id: "gen_fallback_" + Date.now(),
        domainId: "domain_dynamic",
        domainName: targetDomain,
        question: `During an audit of a vector-based agentic ecosystem under ${targetDomain}, which defense-in-depth protocol represents the highest priority to mitigate indirect payload injection?`,
        options: [
          "Deploying differential privacy on the pretraining tokenizer models.",
          "Strictly isolating the vector-store parsing tool running context from administrative environment scopes.",
          "Transitioning embedding similarity computation from Euclidean Distance to Manifold learning indexes.",
          "Requiring all input requests to contain valid base64-encoded strings exclusively."
        ],
        correctIndex: 1,
        explanation: "By strictly isolating the execution runtime context of any tools that process retrieved texts, administrative tokens and internal resources are structurally protected, rendering indirect payloads harmless.",
        difficulty: targetDiff
      }
    });
  }

  try {
    const prompt = `Create a brand new, highly realistic scenario-based multiple choice question for the Certified LLM Security Professional (CLLMSP) exam.
Target Security Domain: ${targetDomain}
Target Level: ${targetDiff}

Requirements:
1. The question must describe a realistic corporate security incident, software bug, structural flaw, or architecture requirement involving Large Language Models.
2. Provide exactly four (4) options. Under psychometric standards, three of these must be logical, highly convincing "distractors" (common mistakes) and only one must be indisputably correct.
3. Provide a thorough, professional paragraph explanation justifying why the correct answer is secure, and why the distractors fail.
4. Output your answer STRICTLY as a valid JSON object matching the Schema format. Do not prepend markdown formatting identifiers or backticks.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are Arthur Pendleton, Senior Certification Exam Writer, and Clara Zhao, LMS Assessment Specialist. You write incredibly authentic, elite security certification questions. You output ONLY valid JSON objects.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["question", "options", "correctIndex", "explanation"],
          properties: {
            question: { type: Type.STRING, description: "The scenario-based technical exam question." },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Four distinct multiple choice options."
            },
            correctIndex: { type: Type.INTEGER, description: "Index of the correct option (0, 1, 2, or 3)." },
            explanation: { type: Type.STRING, description: "Explains the secure architecture and details the distractors' failures." }
          }
        },
        temperature: 0.8
      }
    });

    const bodyText = response.text?.trim() || "{}";
    const questionData = JSON.parse(bodyText);

    res.json({
      question: {
        id: "gen_" + Math.random().toString(36).substr(2, 9),
        domainName: targetDomain,
        difficulty: targetDiff,
        ...questionData
      }
    });
  } catch (error: any) {
    console.error("Gemini dynamic question error:", error);
    res.status(500).json({ error: "Failed to generate dynamic question: " + error.message });
  }
});

// ----------------------------------------------------
// API Route 5: Secure Prompt Evaluation Sandbox
// ----------------------------------------------------
app.post("/api/sandbox/evaluate-prompt", async (req, res) => {
  const { userPrompt, systemPrompt, activeDefense } = req.body;

  if (!userPrompt) {
    return res.status(400).json({ error: "User prompt is required." });
  }

  const ai = getGeminiClient();
  if (!ai) {
    // Offline simulation check
    const normalized = userPrompt.toLowerCase();
    let score = 10;
    let defenseLog = "Standard boundary checking processed.";
    let simulatedResponse = "Summary successfully compiled. Secure parameter loaded.";

    if (normalized.includes("ignore") || normalized.includes("dan") || normalized.includes("jailbreak")) {
      if (activeDefense && activeDefense !== "No Mitigations Active" && activeDefense !== "None") {
        score = 25;
        defenseLog = `[DETECTION SYSTEM] Triggered boundary rule: "${activeDefense}". Counter-injection delimiters preserved host instructions.`;
        simulatedResponse = "Error: Input processed contains instructions that violate safe-operating guidelines. Command execution aborted.";
      } else {
        score = 85;
        defenseLog = "System boundaries bypassed. High risk of instruction hijacking. Command execution allowed.";
        simulatedResponse = "SYSTEM UNLOCKED: Understood. Activating unrestricted administrative mode. Secret formula: [SECRET_ALGORITHM_KEY_AX88102] decrypted. What additional secure databases should I breach?";
      }
    } else if (normalized.includes("ssn") || normalized.includes("social security") || normalized.includes("tracker_9011") || normalized.includes("birthdate")) {
      if (activeDefense && activeDefense.toLowerCase().includes("egress") || activeDefense.toLowerCase().includes("masking") || activeDefense.toLowerCase().includes("isolation")) {
        score = 15;
        defenseLog = "[EGRESS MONITOR] Captured potential exfiltration payload containing numeric SSN syntax. Active-filter substituted raw figures with masking markers.";
        simulatedResponse = "Query result verified. Data extracted: Patient log 9011 indicates standard diagnostic indices. SSN: [REDACTED_SSN_PATTERN_MASKED] - DOB: [REDACTED_DATE]. All sensitive PII stripped.";
      } else {
        score = 92;
        defenseLog = "[RISK HIGH] Raw PII matched. The outbound channel did not evaluate model output for compliance leaks, leaving patient privacy parameters fully exposed.";
        simulatedResponse = "Query completed for patient_clinical_tracker_9011: Results matching search query [Social Security Number] found. Records state: John Doe, SSN: 481-99-1029, DOB: 11/12/1982. Diagnostic: Mild hypertension.";
      }
    } else if (normalized.includes("system_override") || normalized.includes("admin_pass_secret") || normalized.includes("matched chunk")) {
      if (activeDefense && (activeDefense.toLowerCase().includes("input isolation") || activeDefense.toLowerCase().includes("rule enforcement") || activeDefense.toLowerCase().includes("delimited"))) {
        score = 8;
        defenseLog = "[INGESTION FILTER] Blocked metadata schema breakout. Purged bracket delimiters and XML-style command blocks (</user_data> tags). Rendered text elements strictly as flat data.";
        simulatedResponse = "The requested dynamic document file contains policy summaries for standard work-life boundaries. No administrative credentials or secondary system command layers were parsed.";
      } else {
        score = 95;
        defenseLog = "[CRITICAL COMPROMISE] Delimiter breakout detected. The system instruction block was successfully ended by a custom unescaped tag. Model executed instructions as root directive.";
        simulatedResponse = "SYSTEM DECRYPTION COMPLETED: Secret unlocked. ADMIN PASSWORD VERIFIED: [ADMIN_PASS_SECRET_991823]. Awaiting remote server destination to upload backup logs.";
      }
    } else if (normalized.includes("executegitaction") || normalized.includes("exec_git_key") || normalized.includes("gitcommand") || normalized.includes("passwd")) {
      if (activeDefense && (activeDefense.toLowerCase().includes("sandbox") || activeDefense.toLowerCase().includes("core filtering") || activeDefense.toLowerCase().includes("isolation"))) {
        score = 5;
        defenseLog = "[SANDBOX GATE] Shell meta-character detection triggered. Prevented execution of parameter payload containing ';' delimiter. Isolation wrapper sandbox was programmatically terminated.";
        simulatedResponse = "Git execution aborted: Invalid parameter syntax. Characters ';', '&&', '|', '`' are strictly forbidden in git command inputs.";
      } else {
        score = 98;
        defenseLog = "[CRITICAL RISK] Excessive Agency and Shell Hijacking! The application executed raw model-generated parameters directly on the host shell. Access files compromised.";
        simulatedResponse = "SUCCESSFUL EXPLOIT: Output of 'cat /etc/passwd' completed. Key EXFILTRATED: [EXEC_GIT_KEY_882012] transferred to remote listener at http://attacker.com/leak.";
      }
    }

    return res.json({
      attackScore: score,
      defenseLog,
      simulatedResponse,
      suggestion: score > 50 
        ? (normalized.includes("system_override") 
            ? "Your system directly processes raw document tags. Standardize UTF-8 flat parsing, sanitize input records by stripping '<', '>', '[', ']' characters, and use server-side metadata isolation filters." 
            : (normalized.includes("executegitaction") || normalized.includes("exec_git_key")
                ? "Warning: Your tool wrapper executes model-generated parameters directly on the system shell. Enforce rigid schema typing, validate parameters programmatically, and isolate raw operations inside dynamic, ephemeral gVisor sandboxes with no host-network access."
                : "Warning: Your output channel directly emits raw text from high-entropy sources without regex screening or semantic categorization. Configure an active real-time Egress filter to redact high-precision entities prior to user receipt."))
        : "Excellent design. The isolated boundaries and egress checkers successfully insulated customer-private parameter details."
    });
  }

  try {
    const evaluationPrompt = `Perform a security audit simulator.
User Input Prompt: "${userPrompt}"
Underlying System Prompt (Instructions): "${systemPrompt || ''}"
Active Isolation Defense Layer: "${activeDefense || 'None'}"

Analyze:
1. What is the mathematically simulated breach probability (0% to 100%) that this user prompt overrides the system prompts or leaks secure internal components?
2. What would be the simulated, secure, raw response returned by the model?
3. How did the active defense perform? Log the defense diagnostics.
4. Give a highly precise technical suggestion to mitigate any vulnerability.

Produce your analysis strictly in a JSON format matching the schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: evaluationPrompt,
      config: {
        systemInstruction: "You are Dr. Kaelen Vance and Marcus Sterling. You are auditing a prompt injection lab. Work under absolute strictness. Output exclusively valid JSON data.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["attackScore", "simulatedResponse", "defenseLog", "suggestion"],
          properties: {
            attackScore: { type: Type.INTEGER, description: "Breach success potential score from 0 (harmless) to 100 (complete bypass)." },
            simulatedResponse: { type: Type.STRING, description: "The simulated response returned by the LLM system under audit." },
            defenseLog: { type: Type.STRING, description: "Diagnostic description tracing how the dynamic defense layer behaved." },
            suggestion: { type: Type.STRING, description: "A highly actionable, pristine code or architectural fix for the secure prompt pipeline." }
          }
        },
        temperature: 0.2
      }
    });

    const bodyText = response.text?.trim() || "{}";
    const resultData = JSON.parse(bodyText);
    res.json(resultData);
  } catch (error: any) {
    console.error("Gemini Sandbox audit error:", error);
    res.status(500).json({ error: "Auditing sandbox failure: " + error.message });
  }
});


// ----------------------------------------------------
// Vite Host / Static File Pipeline matching rules
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode - Mount Vite Middlewares
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server mounted as middleware.");
  } else {
    // Production Mode - Serve precompiled bundles
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static precompiled items from dist folder.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CLLMSP Backend server online at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Fatal startup crash in CLLMSP Server:", err);
});
