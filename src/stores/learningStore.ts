import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WrongNote {
  id: string;
  subject: string;
  topic: string;
  question: string;
  answer: string;
  timestamp: number;
}

interface LearningStore {
  stepState: Record<string, number>;
  visitedTopics: Record<string, boolean>;
  wrongNotes: WrongNote[];

  setStep: (path: string, step: number) => void;
  getStep: (path: string) => number;
  markVisited: (path: string) => void;
  isVisited: (path: string) => boolean;
  addWrongNote: (note: Omit<WrongNote, 'id' | 'timestamp'>) => void;
  removeWrongNote: (id: string) => void;
  clearWrongNotes: () => void;
  resetProgress: () => void;
}

export const useLearningStore = create<LearningStore>()(
  persist(
    (set, get) => ({
      stepState: {},
      visitedTopics: {},
      wrongNotes: [],

      setStep: (path, step) =>
        set(s => ({ stepState: { ...s.stepState, [path]: step } })),
      getStep: (path) => get().stepState[path] ?? 0,

      markVisited: (path) =>
        set(s => ({ visitedTopics: { ...s.visitedTopics, [path]: true } })),
      isVisited: (path) => !!get().visitedTopics[path],

      addWrongNote: (note) =>
        set(s => ({
          wrongNotes: [
            ...s.wrongNotes,
            {
              ...note,
              id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
              timestamp: Date.now(),
            },
          ],
        })),
      removeWrongNote: (id) =>
        set(s => ({ wrongNotes: s.wrongNotes.filter(n => n.id !== id) })),
      clearWrongNotes: () => set({ wrongNotes: [] }),
      resetProgress: () => set({ stepState: {}, visitedTopics: {} }),
    }),
    { name: 'infosec-learning' }
  )
);
