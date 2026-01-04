import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTaskStore } from '../zustand';


const CreateTask: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const addTask = useTaskStore
  ((state) => state.addTask);
  const navigate = useNavigate();

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert('Title and description are required!');
      return;
    }

    addTask(title, description);
    navigate('/tasks');
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <Link
        to="/tasks"
        className="text-blue-500 hover:underline mb-4 inline-block"
      >
        ← Back to Tasks
      </Link>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Create New Task</h1>

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Task Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description..."
            rows={5}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors font-semibold"
          >
            Create Task
          </button>
          <Link
            to="/tasks"
            className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CreateTask;