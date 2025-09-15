import React, { useState, useEffect } from 'react';
import { createEvent, fetchEvents, getEventRegistrations } from '../api';

export default function AdminPanel(){
  const [form, setForm] = useState({ title:'', description:'', location:'', date:'', capacity:0 });
  const [events, setEvents] = useState([]);
  const [selectedRegs, setSelectedRegs] = useState([]);

  const load = ()=> fetchEvents().then(setEvents);
  useEffect(load, []);

  const submit = async (e) => {
    e.preventDefault();
    const res = await createEvent({...form, date: new Date(form.date) });
    if (res._id) {
      alert('Event created');
      load();
    } else alert(res.message || 'Error');
  };

  const viewRegs = async (eventId) => {
    const regs = await getEventRegistrations(eventId);
    setSelectedRegs(regs);
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-2">Create Event</h2>
        <form onSubmit={submit} className="flex flex-col gap-2">
          <input required placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
          <input placeholder="Location" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/>
          <input required type="datetime-local" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
          <input type="number" placeholder="Capacity" value={form.capacity} onChange={e=>setForm({...form,capacity:parseInt(e.target.value||0)})}/>
          <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
          <button className="bg-blue-600 text-white px-3 py-1 rounded">Create</button>
        </form>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-2">My Events</h2>
        <div className="space-y-2">
          {events.map(ev => (
            <div key={ev._id} className="border p-2 rounded flex justify-between items-center">
              <div>
                <div className="font-semibold">{ev.title}</div>
                <div className="text-sm">{new Date(ev.date).toLocaleString()}</div>
              </div>
              <div>
                <button onClick={()=>viewRegs(ev._id)} className="text-sm underline">View Registrations</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-2 bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-2">Selected Event Registrations</h2>
        <div>
          {selectedRegs.length===0 && <div className="text-sm text-gray-600">No registrations selected</div>}
          {selectedRegs.map(r => (
            <div key={r._id} className="border p-2 rounded mb-2">
              <div>{r.user.name} ({r.user.email})</div>
              <div className="text-sm">Status: {r.status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
