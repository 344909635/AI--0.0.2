export interface VisionRecord {
  date: string;
  leftEye: number;
  rightEye: number;
  leftDiopter: number; // e.g., -1.50
  rightDiopter: number; // e.g., -1.25
}

export interface StudentProfile {
  id: string;
  name: string;
  age: number;
  school: string;
  avatarUrl: string;
}

export interface Hospital {
  id: string;
  name: string;
  distance: string;
  rating: number;
  tags: string[];
  slots: string[];
}

export interface AIAnalysisResult {
  status: string;
  severity: 'Normal' | 'Warning' | 'Critical';
  summary: string;
  advice: string[];
}

export enum Tab {
  REPORT = 'report',
  CARE = 'care',
  PROFILE = 'profile'
}