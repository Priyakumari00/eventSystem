import React, { useState } from 'react';
import { register as apiRegister } from '../api';
import { useNavigate } from 'react-router-dom';

export default function Register({ onRegister }) {
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'user' });
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    const res = await apiRegister(form);
    if (res.token) {
      localStorage.setItem('token', res.token);
      localStorage.setItem('user', JSON.stringify(res.user));
      onRegister && onRegister(res.user);
      navigate('/');
    } else {
      alert(res.message || 'Error');
    }
  };
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" />
        <input required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" />
        <input required type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Password" />
        <label className="text-sm">Role:
          <select value={form.role} onChange={e=>setForm({...form,role:e.target.value})} className="ml-2">
            <option value="user">User</option>
            <option value="organizer">Organizer</option>
          </select>
        </label>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Register</button>
      </form>
    </div>
  );
}
