import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">About Task Manager</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Technologies Used</h2>
        <ul className="space-y-2 text-gray-700">
          <li>⚛️ React 18 with TypeScript</li>
          <li>🐻 Zustand for State Management</li>
          <li>🛣️ React Router DOM v6 for Routing</li>
          <li>🎨 Tailwind CSS for Styling</li>
          <li>⚡ Vite for Build Tool</li>
          <li>💾 LocalStorage for Data Persistence</li>
        </ul>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-semibold mb-4">Features</h2>
        <ul className="space-y-2 text-gray-700">
          <li>✅ Create, Read, Update, Delete Tasks</li>
          <li>✅ Filter Tasks by Status</li>
          <li>✅ Persistent Storage</li>
          <li>✅ Responsive Design</li>
          <li>✅ Type-Safe with TypeScript</li>
          <li>✅ Clean Code Architecture</li>
        </ul>
      </div>

      <div className="mt-6">
        <Link
          to="/"
          className="text-blue-500 hover:underline"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default About;