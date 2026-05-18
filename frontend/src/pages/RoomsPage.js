import { useState, useEffect } from 'react';
import api from '../api/api';

const styles = {
  container: { padding: '24px', maxWidth: '900px', margin: '0 auto' },
  title: { fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', color: '#1a1a2e' },
  card: { background: '#fff', border: '1px solid #ddd', borderRadius: '8px', padding: '16px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  badge: (available) => ({ padding: '4px 10px', borderRadius: '12px', fontSize: '13px', fontWeight: '600', background: available ? '#d4edda' : '#f8d7da', color: available ? '#155724' : '#721c24' }),
  form: { background: '#f8f9fa', border: '1px solid #ddd', borderRadius: '8px', padding: '20px', marginBottom: '28px' },
  formTitle: { fontSize: '18px', fontWeight: '600', marginBottom: '14px' },
  row: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '12px' },
  input: { padding: '8px 12px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px', flex: 1, minWidth: '160px' },
  btn: { padding: '9px 20px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' },
  roomInfo: { display: 'flex', gap: '20px', alignItems: 'center' },
  roomName: { fontWeight: '600', fontSize: '16px' },
  roomMeta: { color: '#555', fontSize: '14px' },
  error: { color: 'red', marginBottom: '10px' },
  success: { color: 'green', marginBottom: '10px' },
};

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({ name: '', capacity: '', location: '', available: true });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchRooms = () => {
    api.get('/rooms').then(res => setRooms(res.data)).catch(() => setError('Failed to load rooms.'));
  };

  useEffect(() => { fetchRooms(); }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(''); setError('');
    api.post('/rooms', { ...form, capacity: parseInt(form.capacity) })
      .then(() => { setMessage('Room added successfully!'); setForm({ name: '', capacity: '', location: '', available: true }); fetchRooms(); })
      .catch(() => setError('Failed to add room.'));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Study Rooms</h2>

      <div style={styles.form}>
        <div style={styles.formTitle}>Add New Room</div>
        {message && <div style={styles.success}>{message}</div>}
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div style={styles.row}>
            <input style={styles.input} name="name" placeholder="Room Name (e.g. Library Room A)" value={form.name} onChange={handleChange} required />
            <input style={styles.input} name="capacity" type="number" placeholder="Capacity" value={form.capacity} onChange={handleChange} required />
            <input style={styles.input} name="location" placeholder="Location (e.g. Block B, Floor 2)" value={form.location} onChange={handleChange} required />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <input type="checkbox" name="available" checked={form.available} onChange={handleChange} id="available" />
            <label htmlFor="available" style={{ fontSize: '14px' }}>Available</label>
          </div>
          <button style={styles.btn} type="submit">Add Room</button>
        </form>
      </div>

      <div>
        {rooms.length === 0 && <p style={{ color: '#888' }}>No rooms found. Add one above.</p>}
        {rooms.map(room => (
          <div key={room.id} style={styles.card}>
            <div style={styles.roomInfo}>
              <div>
                <div style={styles.roomName}>{room.name}</div>
                <div style={styles.roomMeta}>{room.location} &nbsp;|&nbsp; {room.currentOccupancy ?? 0}/{room.capacity} occupied</div>
              </div>
            </div>
            <span style={styles.badge(room.available)}>{room.available ? 'Available' : 'Booked'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
