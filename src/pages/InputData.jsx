import React, { useState } from 'react';
import '../index.css';
import BackButton from '../components/BackButton';

const InputData = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (editIndex !== null) {
      const updated = [...users];
      updated[editIndex] = form;
      setUsers(updated);
      setEditIndex(null);
    } else {
      setUsers([...users, form]);
    }
    setForm({ name: '', email: '', phone: '' });
  };

  const handleEdit = (user, index) => {
    setForm(user);
    setEditIndex(index);
  };

  const handleDelete = index => {
    const updated = users.filter((_, i) => i !== index);
    setUsers(updated);
  };

  return (
    <div className="center-container">
      <h1>User Input </h1>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
      <button onClick={handleSubmit}>{editIndex !== null ? 'Update' : 'Add'}</button>

      <h3>User List</h3>
      {users.map((user, i) => (
        <div key={i}>
          {user.name} - {user.email} - {user.phone}
          <button onClick={() => handleEdit(user, i)}>Edit</button>
          <button onClick={() => handleDelete(i)}>Delete</button>
        </div>
      ))}
      <BackButton/>
    </div>
  );
};

export default InputData;