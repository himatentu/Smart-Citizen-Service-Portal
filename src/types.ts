export interface MultilingualText {
  en: string;
  te: string;
}

export interface Service {
  id: string;
  name: MultilingualText;
  description: MultilingualText;
  shortDescription: MultilingualText;
  eligibility: MultilingualText[];
  timeRequired: MultilingualText;
  fee: MultilingualText;
  requiredDocuments: string[]; // Document IDs
  category: MultilingualText;
  popular?: boolean;
}

export interface GovDocument {
  id: string;
  name: MultilingualText;
  description: MultilingualText;
  icon: string; // Lucide icon identifier
}

export interface FAQ {
  id: string;
  question: MultilingualText;
  answer: MultilingualText;
}

export interface FeedbackSubmission {
  serviceId: string;
  rating: number;
  comments: string;
  userName: string;
  timestamp: string;
}
