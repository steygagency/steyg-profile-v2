'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { ParsedPage } from '../utils/content-parser';

// Define the shape of the context data
interface LookbookContextState {
  pages: ParsedPage[];
  currentPageIndex: number;
  isAnimating: boolean;
  soundEnabled: boolean;
  goToPage: (pageIndex: number) => void;
  setSoundEnabled: (enabled: boolean) => void;
}

// Create the context with a default undefined value
const LookbookContext = createContext<LookbookContextState | undefined>(undefined);

// Create the provider component
interface LookbookProviderProps {
  children: ReactNode;
  value: LookbookContextState;
}

export function LookbookProvider({ children, value }: LookbookProviderProps) {
  return (
    <LookbookContext.Provider value={value}>
      {children}
    </LookbookContext.Provider>
  );
}

// Create a custom hook for easy access to the context
export function useLookbook() {
  const context = useContext(LookbookContext);
  if (context === undefined) {
    throw new Error('useLookbook must be used within a LookbookProvider');
  }
  return context;
}