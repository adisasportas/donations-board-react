import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './NavBar.css';

export default function NavBar() {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div>
      <nav className="navbar">
        <div className="time">
          <span className="current-time">{currentTime}</span>
        </div>
        <ul className="nav-menu">
          <li className="Home_Page_nav-item">
            <Link to="/" className="nav-link">
              Home Page
            </Link>
          </li>
          <li className="About_Me_nav-item">
            <Link to="/About_Me" className="nav-link">
              About Me
            </Link>
          </li>
          <li className="icon_nav-item">
            <Link to="/">
              <img
                src={`${process.env.PUBLIC_URL}/pictures/icon.jpg`}
                alt="Site logo"
                style={{ width: '100px', height: 'auto' }}
              />
            </Link>
          </li>
          <li className="Add_Donation_nav-item">
            <Link to="/Add_Donation" className="nav-link">
              Add Donation
            </Link>
          </li>
          <li className="Donations_Search_nav-item">
            <Link to="/Donations_Search" className="nav-link">
              Donations Search
            </Link>
          </li>
          <li className="ConnectUs-nav-item">
            <Link to="/Connect_Us" className="nav-link">
              Contact Us
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
