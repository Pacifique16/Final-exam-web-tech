import { useState, useEffect } from 'react';
import api from '../api/api';

const styles = {
  container: { padding: '24px', maxWidth: '600px', margin: '0 auto' },
  title: { fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', color: '#1a1a2e' },
  form: { background: '#f8f9fa', border: '1px solid #ddd', borderRadius: '8px', padding: '24px' },
  label: { display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '4px', color: '#333' },
  input: { width: '100%', padding: '9px 12px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px', marginBottom: '14px', boxSizing: 'border-box' },
  select: { width: '100%', padding: '9px 12px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px', marginBottom: '14px', boxSizing: 'border-box', background: '#fff' },
  btn: { width: '100%', padding: '11px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '15px', fontWeight: '600' },
  success: { background: '#d4edda', color: '#155724', padding: '10px 14px', borderRadius: '6px', marginBottom: '14px' },
  error: { background: '#f8d7da', color: '#721c24', padding: '10px 14px', borderRadius: '6px', marginBottom: '14px' },
};

export default function BookingPage() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({ studentName: '', studentId: '', roomId: '', bookingDate: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadRooms = () => {
    api.get('/rooms').then(res => {
      const available = res.data.filter(r => r.available && r.currentOccupancy < r.capacity);
      setRooms(available);
      if (available.length > 0) setForm(prev => ({ ...prev, roomId: available[0].id }));
    });
  };

  useEffect(() => { loadRooms(); }, []);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    api.post('/bookings', form)
      .then(() => {
        setMessage('Room booked successfully!');
        setForm({ studentName: '', studentId: '', roomId: '', bookingDate: '' });
        loadRooms();
      })
      .catch(err => {
        const msg = err.response?.data || 'Failed to create booking.';
        setError(msg);
      });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Book a Study Room</h2>
      <div style={styles.form}>
        {message && <div style={styles.success}>{message}</div>}
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Student Full Name</label>
          <input style={styles.input} name="studentName" placeholder="e.g. Samuel KWIZERA" value={form.studentName} onChange={handleChange} required />

          <label style={styles.label}>Student ID</label>
          <input style={styles.input} name="studentId" placeholder="e.g. 27002" value={form.studentId} onChange={handleChange} required />

          <label style={styles.label}>Select Room</label>
          <select style={styles.select} name="roomId" value={form.roomId} onChange={handleChange} required>
            {rooms.length === 0 && <option value="">No available rooms</option>}
            {rooms.map(room => (
              <option key={room.id} value={room.id}>
                {room.name} — {room.location} ({room.currentOccupancy}/{room.capacity} occupied)
              </option>
            ))}
          </select>

          <label style={styles.label}>Booking Date</label>
          <input style={styles.input} type="date" name="bookingDate" value={form.bookingDate} min={new Date().toISOString().split('T')[0]} onChange={handleChange} required />

          <button style={styles.btn} type="submit" disabled={rooms.length === 0}>Book Room</button>
        </form>
      </div>
    </div>
  );
}
