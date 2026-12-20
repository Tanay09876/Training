import React, { useState, useMemo } from 'react';

const EventManager = () => {
  const [events, setEvents] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [filter, setFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('');
  const [editIndex, setEditIndex] = useState(null);

  const handleAddOrEdit = () => {
    if (!name || !date) return;

    const newEvent = { name, description, date };

    if (editIndex !== null) {
      const updated = [...events];
      updated[editIndex] = newEvent;
      setEvents(updated);
      setEditIndex(null);
    } else {
      setEvents([...events, newEvent]);
    }

    setName('');
    setDescription('');
    setDate('');
  };

  const handleDelete = (index) => {
    setEvents(events.filter((_, i) => i !== index));
    if (editIndex === index) setEditIndex(null);
  };

  const handleEdit = (index) => {
    const event = events[index];
    setName(event.name);
    setDescription(event.description || '');
    setDate(event.date);
    setEditIndex(index);
  };

  const filteredEvents = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(new Date().getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    let result = events;

    if (filter === 'Today') result = result.filter(e => e.date === today);
    else if (filter === 'Tomorrow') result = result.filter(e => e.date === tomorrowStr);

    if (sortOrder) {
      result = [...result].sort((a, b) =>
        sortOrder === 'asc'
          ? new Date(a.date) - new Date(b.date)
          : new Date(b.date) - new Date(a.date)
      );
    }

    return result;
  }, [events, filter, sortOrder]);

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white shadow rounded space-y-4">
      <h2 className="text-xl font-bold flex items-center gap-2">
        <span>📅</span> Event Manager
      </h2>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Event Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 px-3 py-2 border rounded"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="px-3 py-2 border rounded"
        />
      </div>

      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full px-3 py-2 border rounded resize-none"
        rows={3}
      />

      <button
        onClick={handleAddOrEdit}
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
      >
        {editIndex !== null ? 'Update Event' : 'Add Event'}
      </button>

      <div className="flex gap-2">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="flex-1 border px-3 py-2 rounded"
        >
          <option value="All">All</option>
          <option value="Today">Today</option>
          <option value="Tomorrow">Tomorrow</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="flex-1 border px-3 py-2 rounded"
        >
          <option value="" disabled>Sort by Date</option>
          <option value="asc">Old → New</option>
          <option value="desc">New → Old</option>
        </select>
      </div>

      {filteredEvents.length === 0 ? (
        <p className="text-gray-500 text-center">No events found.</p>
      ) : (
        <ul className="space-y-2">
          {filteredEvents.map((e, i) => (
            <li
              key={i}
              className="border px-3 py-2 rounded"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-semibold  ">{e.name}</div>
                  {e.description && (
                    <div className="text-sm text-gray-600 mt-1 whitespace-pre-line">{e.description}</div>
                  )}
                  <div className="text-sm text-gray-400">{e.date}</div>
                </div>
                <div className="flex flex-col gap-1 text-sm">
                  <button
                    onClick={() => handleEdit(events.indexOf(e))}
                    className="text-blue-500 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(events.indexOf(e))}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EventManager;
