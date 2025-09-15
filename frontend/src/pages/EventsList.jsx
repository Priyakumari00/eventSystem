import React, { useEffect, useState } from 'react';
import { fetchEvents } from '../api';
import { Link } from 'react-router-dom';

export default function EventsList() {
  const [events, setEvents] = useState([]);
  useEffect(()=>{ fetchEvents().then(setEvents); },[]);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Events</h1>
      <div className="grid gap-4">
        {events.map(e => (
          <div key={e._id} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">{e.title}</h3>
                <p className="text-sm">{new Date(e.date).toLocaleString()}</p>
                <p className="text-sm">{e.location}</p>
              </div>
              <Link to={`/events/${e._id}`} className="text-sm underline">Details</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
