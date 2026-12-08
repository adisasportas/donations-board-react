import { Link, NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/', label: 'Home Page', end: true },
  { to: '/Add_Donation', label: 'Add Donation' },
  { to: '/Donations_Search', label: 'Donations Search' },
  { to: '/About_Me', label: 'About Me' },
  { to: '/Connect_Us', label: 'Contact Us' },
];

export default function NavBar() {
  return (
    <nav className="navbar navbar-expand bg-white border-bottom shadow-sm mb-3">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2 fw-semibold" to="/">
          <img
            src={`${import.meta.env.BASE_URL}pictures/icon.jpg`}
            alt="Site logo"
            style={{ height: 40, width: 'auto' }}
          />
          Donations Board
        </Link>
        <ul className="navbar-nav ms-auto flex-wrap">
          {LINKS.map(({ to, label, end }) => (
            <li className="nav-item" key={to}>
              <NavLink to={to} end={end} className="nav-link">
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
