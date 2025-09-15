import React, { useState } from 'react';
import { login as apiLogin } from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email:'', password:'' });
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    const res = await apiLogin(form);
    if (res.token) {
      localStorage.setItem('token', res.token);
      localStorage.setItem('user', JSON.stringify(res.user));
      onLogin && onLogin(res.user);
      navigate('/');
    } else {
      alert(res.message || 'Invalid credentials');
    }
  };
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <input required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" />
        <input required type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Password" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
      </form>
    </div>
  );
}
