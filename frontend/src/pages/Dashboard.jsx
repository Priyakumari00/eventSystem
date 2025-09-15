import React, { useEffect, useState } from 'react';
import { getMyRegistrations, cancelRegistration } from '../api';

export default function Dashboard(){
  const [regs, setRegs] = useState([]);
  useEffect(()=>{ getMyRegistrations().then(setRegs); },[]);
  const cancel = async (id) => {
    const res = await cancelRegistration(id);
    if (res.reg) {
      setRegs(regs.map(r => r._id === id ? {...r, status:'cancelled'} : r));
      alert('Cancelled');
    } else alert(res.message || 'Error');
  };
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Registrations</h1>
      <div className="grid gap-3">
        {regs.map(r => (
          <div key={r._id} className="bg-white p-4 rounded shadow flex justify-between">
            <div>
              <div className="font-semibold">{r.event.title}</div>
              <div className="text-sm">{new Date(r.event.date).toLocaleString()}</div>
              <div className="text-sm text-gray-600">Status: {r.status}</div>
            </div>
            <div>
              {r.status === 'registered' && <button onClick={()=>cancel(r._id)} className="bg-red-500 text-white px-3 py-1 rounded">Cancel</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
