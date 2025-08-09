import React from 'react';
import { render, screen } from '@testing-library/react';
import { LookbookProvider, useLookbook } from './LookbookContext';
import { ParsedPage } from '../utils/content-parser';

const mockPages: ParsedPage[] = [
  { id: 1, type: 'cover', data: {} },
  { id: 2, type: 'page', data: {} },
];

const mockContextValue = {
  pages: mockPages,
  currentPageIndex: 0,
  isAnimating: false,
  soundEnabled: true,
  goToPage: jest.fn(),
  setSoundEnabled: jest.fn(),
};

const TestComponent = () => {
  const context = useLookbook();
  return (
    <div>
      <span data-testid="page-count">{context.pages.length}</span>
      <span data-testid="current-page">{context.currentPageIndex}</span>
    </div>
  );
};

describe('LookbookContext', () => {
  it('provides the correct context value to children', () => {
    render(
      <LookbookProvider value={mockContextValue}>
        <TestComponent />
      </LookbookProvider>
    );

    expect(screen.getByTestId('page-count')).toHaveTextContent('2');
    expect(screen.getByTestId('current-page')).toHaveTextContent('0');
  });

  it('throws an error if useLookbook is used outside of a LookbookProvider', () => {
    // Suppress console.error for this test
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    
    expect(() => render(<TestComponent />)).toThrow('useLookbook must be used within a LookbookProvider');

    consoleErrorSpy.mockRestore();
  });
});