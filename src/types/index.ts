export type FactStatus = 'confirmed' | 'verifying' | 'confidential';

export interface FactItem {
  id: string;
  content: string;
  status: FactStatus;
  createdAt: number;
}

export interface QaItem {
  id: string;
  question: string;
  answer: string;
  createdAt: number;
}

export interface CheckItem {
  id: string;
  label: string;
  description: string;
  checked: boolean;
}

export interface ReminderState {
  eventTime: number | null;
  checkList: CheckItem[];
}

export interface AppState {
  facts: FactItem[];
  qaList: QaItem[];
  reminder: ReminderState;
}
