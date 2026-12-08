import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NavBar from './components/navbar/NavBar';
import Footer from './components/footer/Footer';
import App from './App';
import { filterDonations, validateDonation } from './utils/donations';

test('navbar links point to existing routes and logo loads from public/pictures', () => {
  render(
    <MemoryRouter>
      <NavBar />
    </MemoryRouter>
  );
  expect(screen.getByText('Add Donation').getAttribute('href')).toBe('/Add_Donation');
  expect(screen.getByText('Donations Search').getAttribute('href')).toBe('/Donations_Search');
  expect(screen.getByAltText('Site logo').getAttribute('src')).toBe(
    `${import.meta.env.BASE_URL}pictures/icon.jpg`
  );
  expect(screen.getByAltText('Site logo').closest('a').getAttribute('href')).toBe('/');
});

test('footer shows the current year', () => {
  render(<Footer />);
  expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument();
});

describe('donations flow', () => {
  beforeEach(() => localStorage.clear());

  test('add a donation and find it in search', () => {
    render(
      <MemoryRouter initialEntries={['/Add_Donation']}>
        <App />
      </MemoryRouter>
    );
    const set = (label, value) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } });
    set('Title', 'Winter coat');
    set('Category', 'Clothing');
    set('City', 'Haifa');
    set('Contact (phone or email)', '050-1234567');
    fireEvent.click(screen.getByText('Publish'));

    expect(screen.getByText('Winter coat')).toBeInTheDocument();
    fireEvent.change(screen.getByPlaceholderText(/search by title/i), {
      target: { value: 'tel aviv' },
    });
    expect(screen.getByText('No donations found.')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('donations'))).toHaveLength(1);
  });

  test('validation shows an error for missing fields', () => {
    render(
      <MemoryRouter initialEntries={['/Add_Donation']}>
        <App />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByText('Publish'));
    expect(screen.getByRole('alert')).toHaveTextContent('title');
  });

  test('utils', () => {
    const list = [
      { title: 'Sofa', description: '', city: 'Haifa', category: 'Furniture' },
      { title: 'Books', description: 'kids', city: 'Eilat', category: 'Books' },
    ];
    expect(filterDonations(list, 'kids', '')).toHaveLength(1);
    expect(filterDonations(list, '', 'Furniture')[0].title).toBe('Sofa');
    expect(validateDonation({ title: 'x', category: 'Food', city: 'y', contact: 'z' })).toBeNull();
  });
});
