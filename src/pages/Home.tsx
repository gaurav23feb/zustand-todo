import React from 'react';
import { Link } from 'react-router-dom';
import { useTaskStore } from '../zustand';

const Home: React.FC = () => {
  const tasks = useTaskStore((state) => state.tasks);
  const completedTasks = tasks.filter(t => t.tStatus === 'completed').length;
  const pendingTasks = tasks.filter(t => t.tStatus === 'pending').length;

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-purple-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Welcome to Task Manager 📝
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Manage your tasks efficiently with Zustand state management
          </p>
          <Link
            to="/tasks"
            className="bg-blue-500 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-600 transition-colors inline-block"
          >
            View All Tasks →
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl font-bold text-blue-500 mb-2">
              {tasks.length}
            </div>
            <div className="text-gray-600">Total Tasks</div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl font-bold text-yellow-500 mb-2">
              {pendingTasks}
            </div>
            <div className="text-gray-600">Pending Tasks</div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl font-bold text-green-500 mb-2">
              {completedTasks}
            </div>
            <div className="text-gray-600">Completed Tasks</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/tasks/create"
              className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
            >
              ➕ Create New Task
            </Link>
            <Link
              to="/tasks"
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
            >
              📋 View All Tasks
            </Link>
            <Link
              to="/about"
              className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
            >
              ℹ️ About
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;