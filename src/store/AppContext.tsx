import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import type { AppState, FactItem, QaItem, FactStatus } from '@/types';
import { saveToStorage, loadFromStorage, generateId } from '@/utils/storage';

const defaultCheckList = [
  { id: '1', label: '数字核对', description: '所有引用的数据、百分比、时间点是否准确', checked: false },
  { id: '2', label: '称谓确认', description: '涉及的人员、机构、部门名称是否正确', checked: false },
  { id: '3', label: '责任表述', description: '责任归属表述是否准确，不推诿不越权', checked: false },
  { id: '4', label: '情绪措辞', description: '语气是否恰当，避免情绪化或过度承诺', checked: false },
];

const defaultState: AppState = {
  facts: [],
  qaList: [],
  reminder: {
    eventTime: null,
    checkList: defaultCheckList,
  },
};

interface AppContextValue {
  state: AppState;
  addFact: (content: string, status: FactStatus) => void;
  updateFact: (id: string, content: string, status: FactStatus) => void;
  deleteFact: (id: string) => void;
  addQa: (question: string, answer: string) => void;
  updateQa: (id: string, question: string, answer: string) => void;
  deleteQa: (id: string) => void;
  setEventTime: (time: number | null) => void;
  toggleCheckItem: (id: string) => void;
  resetCheckList: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => loadFromStorage(defaultState));

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  const addFact = useCallback((content: string, status: FactStatus) => {
    setState(prev => ({
      ...prev,
      facts: [
        { id: generateId(), content, status, createdAt: Date.now() },
        ...prev.facts,
      ],
    }));
  }, []);

  const updateFact = useCallback((id: string, content: string, status: FactStatus) => {
    setState(prev => ({
      ...prev,
      facts: prev.facts.map(f => f.id === id ? { ...f, content, status } : f),
    }));
  }, []);

  const deleteFact = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      facts: prev.facts.filter(f => f.id !== id),
    }));
  }, []);

  const addQa = useCallback((question: string, answer: string) => {
    setState(prev => ({
      ...prev,
      qaList: [
        { id: generateId(), question, answer, createdAt: Date.now() },
        ...prev.qaList,
      ],
    }));
  }, []);

  const updateQa = useCallback((id: string, question: string, answer: string) => {
    setState(prev => ({
      ...prev,
      qaList: prev.qaList.map(q => q.id === id ? { ...q, question, answer } : q),
    }));
  }, []);

  const deleteQa = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      qaList: prev.qaList.filter(q => q.id !== id),
    }));
  }, []);

  const setEventTime = useCallback((time: number | null) => {
    setState(prev => ({
      ...prev,
      reminder: { ...prev.reminder, eventTime: time },
    }));
  }, []);

  const toggleCheckItem = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      reminder: {
        ...prev.reminder,
        checkList: prev.reminder.checkList.map(c =>
          c.id === id ? { ...c, checked: !c.checked } : c
        ),
      },
    }));
  }, []);

  const resetCheckList = useCallback(() => {
    setState(prev => ({
      ...prev,
      reminder: {
        ...prev.reminder,
        checkList: prev.reminder.checkList.map(c => ({ ...c, checked: false })),
      },
    }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        addFact,
        updateFact,
        deleteFact,
        addQa,
        updateQa,
        deleteQa,
        setEventTime,
        toggleCheckItem,
        resetCheckList,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return ctx;
};
