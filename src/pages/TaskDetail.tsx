
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTaskStore } from '../zustand';
import type { FC } from 'react';

const TaskDetail:FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const task = useTaskStore((state) => 
    state.tasks.find((t) => t.id === id)
  );

  const deleteTask = useTaskStore((state) => state.deleteTask);
  const toggleTaskStatus = useTaskStore((state) => state.toggleTaskStatus);

  if (!task) { 
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Task Not Found</h1>
        <Link to="/tasks" className="text-blue-500 hover:underline">
          ← Back to Tasks
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
      navigate('/tasks');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      {/* ... baaki code same rahega ... */}
      
      <Link
        to="/tasks"
        className="text-blue-500 hover:underline mb-4 inline-block"
      >
        ← Back to Tasks
      </Link>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-4xl font-bold text-gray-800">{task.title}</h1>
          <span
            className={`px-4 py-2 rounded-full text-sm font-semibold ${
              task.tStatus === 'completed'
                ? 'bg-green-200 text-green-800'
                : 'bg-yellow-200 text-yellow-800'
            }`}
          >
            {task.tStatus}
          </span>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Description</h2>
          <p className="text-gray-600 text-lg">{task.description}</p>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Details</h2>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-600">
              <strong>Task ID:</strong> {task.id}
            </p>
            <p className="text-gray-600">
              {/* Date formatting mein error aa sakta hai agar createdAt string hai, toh new Date() zaroori hai */}
              <strong>Created:</strong> {new Date(task.createdAt).toLocaleString()}
            </p>
            <p className="text-gray-600">
              <strong>Status:</strong> {task.tStatus}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => toggleTaskStatus(task.id)}
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
          >
            {task.tStatus === 'pending' ? 'Mark as Completed' : 'Mark as Pending'}
          </button>
          
          {/* Edit Button Link Update */}
          <Link
            to={`/edit-task/${task.id}`} 
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Edit Task
          </Link>
          
          <button
            onClick={handleDelete}
            className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors"
          >
            Delete Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;