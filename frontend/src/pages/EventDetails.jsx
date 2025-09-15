import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchEvent, registerForEvent } from '../api';

export default function EventDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  useEffect(()=>{ fetchEvent(id).then(setData); },[id]);

  const doRegister = async () => {
    const res = await registerForEvent(id);
    if (res._id) alert('Registered successfully');
    else alert(res.message || 'Could not register');
  };

  if (!data) return <div>Loading...</div>;
  const { event, registered } = data;
  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-2">{event.title}</h2>
      <p className="text-sm text-gray-600">{new Date(event.date).toLocaleString()}</p>
      <p className="mt-4">{event.description}</p>
      <p className="mt-2">Location: {event.location}</p>
      <p className="mt-2">Capacity: {event.capacity || 'No limit'}</p>
      <p className="mt-2">Registered: {registered}</p>
      <div className="mt-4">
        <button onClick={doRegister} className="bg-green-600 text-white px-4 py-2 rounded">Register</button>
      </div>
    </div>
  );
}
