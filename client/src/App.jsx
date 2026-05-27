import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5000/api/records';

function App() {
  const [records, setRecords] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const fetchRecords = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    setRecords(data);
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const resetForm = () => {
    setName('');
    setEmail('');
    setAge('');
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = { name, email, age: Number(age) };
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `${API_URL}/${editingId}` : API_URL;

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.json();
      setMessage(error.message || 'Request failed');
      return;
    }

    const result = await response.json();
    setMessage(editingId ? 'Record updated' : 'Record created');
    resetForm();
    fetchRecords();
  };

  const handleEdit = (record) => {
    setEditingId(record._id);
    setName(record.name);
    setEmail(record.email);
    setAge(record.age.toString());
    setMessage('Editing record, submit to save changes');
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    setMessage('Record deleted');
    fetchRecords();
  };

  return (
    <div className="app-container">
      <h1>MERN CRUD with Mongoose</h1>

      <form className="record-form" onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label>Age</label>
          <input type="number" value={age} onChange={(e) => setAge(e.target.value)} required min="0" />
        </div>
        <button type="submit">{editingId ? 'Update' : 'Create'} Record</button>
        {editingId && <button type="button" onClick={resetForm}>Cancel</button>}
      </form>

      {message && <p className="message">{message}</p>}

      <div className="records-list">
        <h2>Saved Records</h2>
        {records.length === 0 ? (
          <p>No records found yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record._id}>
                  <td>{record.name}</td>
                  <td>{record.email}</td>
                  <td>{record.age}</td>
                  <td>
                    <button onClick={() => handleEdit(record)}>Edit</button>
                    <button className="delete-button" onClick={() => handleDelete(record._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;
