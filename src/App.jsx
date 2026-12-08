import { Routes, Route } from 'react-router-dom';
import { DonationsProvider } from './context/DonationsContext';
import NavBar from './components/navbar/NavBar';
import Footer from './components/footer/Footer';
import HomePage from './components/screens/HomePage';
import AboutMe from './components/screens/AboutMe';
import AddDonation from './components/screens/AddDonation';
import ContactUs from './components/screens/ContactUs';
import DonationsSearch from './components/screens/DonationsSearch';

export default function App() {
  return (
    <DonationsProvider>
      <div className="d-flex flex-column min-vh-100">
        <NavBar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/About_Me" element={<AboutMe />} />
            <Route path="/Add_Donation" element={<AddDonation />} />
            <Route path="/Connect_Us" element={<ContactUs />} />
            <Route path="/Donations_Search" element={<DonationsSearch />} />
            <Route path="*" element={<h3 className="Eror_Page">404 - page not found!</h3>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </DonationsProvider>
  );
}
