
export interface Skill {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  problem: string;
  thinking: string;
  solution: string;
  flow: string[];
  tags: string[];
}

export interface Strength {
  id: string;
  title: string;
  description: string;
  icon: string;
}
