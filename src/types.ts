export interface SubTopic {
  id: string;
  title: string;
  description: string;
  formulas: { latex: string; explanation: string }[];
  keySteps: string[];
  workedExample: {
    problem: string;
    steps: { title: string; derivation: string }[];
    finalAnswer: string;
  };
}

export interface Topic {
  id: string;
  title: string;
  category: "Differential" | "Integral" | "Vector" | "Applications";
  description: string;
  subtopics: SubTopic[];
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FormulaItem {
  id: string;
  category: string;
  name: string;
  latex: string;
  meaning: string;
}
