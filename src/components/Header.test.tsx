import { render, screen } from '@testing-library/react';
import Header from './Header';

describe('Header', () => {
  it('renders the logo and navigation', () => {
    render(<Header />);

    const logo = screen.getByText('STEYG');
    expect(logo).toBeInTheDocument();

    const navigation = screen.getByRole('navigation');
    expect(navigation).toBeInTheDocument();
  });
});