
export enum GameState {
  Home = 'HOME',
  Selection = 'SELECTION',
  Playing = 'PLAYING',
  Summary = 'SUMMARY',
}

export enum RiskCategory {
  Locativo = 'LOCATIVO',
  Visual = 'VISUAL',
  Biologico = 'BIOLOGICO',
}

export interface Question {
  text: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface Risk {
  id: number;
  name: string;
  description: string;
  prevention: string;
  position: {
    top: string;
    left: string;
  };
  question: Question;
}

export interface ScenarioData {
  scenarioTitle: string;
  backgroundImageUrl: string;
  risks: Risk[];
}

export interface RiskType {
  id: RiskCategory;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  promptTopic: string;
}
