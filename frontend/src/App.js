import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import RoomsPage from './pages/RoomsPage';
import BookingPage from './pages/BookingPage';
import BookingListPage from './pages/BookingListPage';

const navStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  background: '#1a1a2e',
  padding: '0 24px',
  height: '56px',
};

const logoStyle = {
  color: '#fff',
  fontWeight: 'bold',
  fontSize: '18px',
  marginRight: '24px',
  letterSpacing: '0.5px',
};

const linkStyle = ({ isActive }) => ({
  color: isActive ? '#f0c040' : '#ccc',
  textDecoration: 'none',
  padding: '6px 14px',
  borderRadius: '5px',
  fontSize: '14px',
  fontWeight: isActive ? '600' : '400',
  background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
});

export default function App() {
  return (
    <Router>
      <nav style={navStyle}>
        <span style={logoStyle}>SSRBS</span>
        <NavLink to="/" style={linkStyle} end>Rooms</NavLink>
        <NavLink to="/book" style={linkStyle}>Book a Room</NavLink>
        <NavLink to="/bookings" style={linkStyle}>All Bookings</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<RoomsPage />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="/bookings" element={<BookingListPage />} />
      </Routes>
    </Router>
  );
}
