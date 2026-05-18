import { useState, useEffect } from 'react';
import api from '../api/api';

const styles = {
  container: { padding: '24px', maxWidth: '1000px', margin: '0 auto' },
  title: { fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', color: '#1a1a2e' },
  table: { width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' },
  th: { background: '#1a1a2e', color: '#fff', padding: '12px 14px', textAlign: 'left', fontSize: '14px' },
  td: { padding: '11px 14px', borderBottom: '1px solid #eee', fontSize: '14px' },
  cancelBtn: { padding: '5px 12px', background: '#dc3545', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '8px', fontSize: '13px' },
  releaseBtn: { padding: '5px 12px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '13px' },
  badge: (released) => ({ padding: '3px 9px', borderRadius: '10px', fontSize: '12px', fontWeight: '600', background: released ? '#d4edda' : '#fff3cd', color: released ? '#155724' : '#856404' }),
  empty: { textAlign: 'center', padding: '30px', color: '#888' },
};

export default function BookingListPage() {
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState({});

  const fetchData = () => {
    api.get('/rooms').then(res => {
      const map = {};
      res.data.forEach(r => { map[r.id] = r.name; });
      setRooms(map);
    });
    api.get('/bookings').then(res => setBookings(res.data));
  };

  useEffect(() => { fetchData(); }, []);

  const handleCancel = (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    api.delete(`/bookings/${id}`).then(() => fetchData());
  };

  const handleRelease = (id) => {
    api.put(`/bookings/${id}`).then(() => fetchData());
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>All Bookings</h2>
      {bookings.length === 0 ? (
        <div style={styles.empty}>No bookings found.</div>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Student Name</th>
              <th style={styles.th}>Student ID</th>
              <th style={styles.th}>Room</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, i) => (
              <tr key={b.id} style={{ background: i % 2 === 0 ? '#fafafa' : '#fff' }}>
                <td style={styles.td}>{i + 1}</td>
                <td style={styles.td}>{b.studentName}</td>
                <td style={styles.td}>{b.studentId}</td>
                <td style={styles.td}>{rooms[b.roomId] || b.roomId}</td>
                <td style={styles.td}>{b.bookingDate}</td>
                <td style={styles.td}><span style={styles.badge(b.released)}>{b.released ? 'Released' : 'Active'}</span></td>
                <td style={styles.td}>
                  <button style={styles.cancelBtn} onClick={() => handleCancel(b.id)}>Cancel</button>
                  <button style={styles.releaseBtn} onClick={() => handleRelease(b.id)}>Release</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
