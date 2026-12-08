import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NavBar from './Components/NavBar/NavBar';
import Footer from './Components/Footer/Footer';

test('navbar links point to existing routes and logo loads from public/pictures', () => {
  render(
    <MemoryRouter>
      <NavBar />
    </MemoryRouter>
  );
  expect(screen.getByText('Add Donation').getAttribute('href')).toBe('/Add_Donation');
  expect(screen.getByText('Donations Search').getAttribute('href')).toBe('/Donations_Search');
  expect(screen.getByAltText('Site logo').getAttribute('src')).toBe('/pictures/icon.jpg');
  expect(screen.getByAltText('Site logo').closest('a').getAttribute('href')).toBe('/');
});

test('footer shows the current year', () => {
  render(<Footer />);
  expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument();
});
