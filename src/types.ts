export interface StudyModule {
  id: string;
  title: string;
  objective: string;
  approved: boolean;
  concepts: string[];
  lessonContent?: string; // Cache dynamic lesson markdown here
}

export interface StudyDomain {
  id: string;
  name: string;
  description: string;
  approved: boolean;
  modules: StudyModule[];
}

export type ExpertRole = 
  | 'security_architect'
  | 'instructional_designer'
  | 'cybersecurity_educator'
  | 'assessment_specialist'
  | 'exam_writer';

export interface ExpertMember {
  id: ExpertRole;
  name: string;
  title: string;
  description: string;
  initialMessage: string;
  avatar: string; // Tailwind color or emoji or icon name
  strength: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | ExpertRole;
  senderName: string;
  text: string;
  timestamp: string;
}

export interface PracticeQuestion {
  id: string;
  domainId: string;
  domainName: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'Associate' | 'Professional' | 'Expert';
}

export interface SandboxPreset {
  id: string;
  title: string;
  description: string;
  userPromptTemplate: string;
  systemPrompt: string;
  activeDefense: string;
}
