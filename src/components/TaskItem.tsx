import type { FC } from "react"
import type { ITaskItem } from "../types/task.types"
import { useTaskStore } from "../zustand"

const TaskItem:FC<ITaskItem>= ({task, onEdit}) => {
  const { deleteTask, toggleTaskStatus} = useTaskStore();
  return (
    <div className="bg-white p-6 rounded-lg shadow-md  mb-3 border-l-4 border-blue-500 hover:shadow-lg transition-shadow">
        <div className="flex justify-between items-start mb-2">
            <div className="flex-1">
                <h3 className={`text-xl font-semibold ${task.tStatus === 'completed' ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                    {task.title}
                </h3>
                <p className={`text-gray-600 mt-2 ${task.tStatus === 'completed' ? 'line-through' : ''}`}>
                    {task.description}
                </p>
                <p className="text-xs text-gray-400 mt-2">
                     Created: {new Date(task.createdAt).toLocaleString('en-IN')}
                </p>
            </div>
        </div>
        <span className={`px3 py-1 rounded-full text-sm font-semibold ${task.tStatus === 'completed' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}`}>
            {task.tStatus === 'completed' ? 'Completed' : 'Pending'}
        </span>

        <div className="flex gap-3 mt-3 flex-wrap">
            <button  
                onClick={()=> toggleTaskStatus(task.id)}
                className="bg-green-500 text-white px-3 py-1 rounded-md text-sm hover:bg-green-600 transition-colors"
            >
                {task.tStatus === 'pending' ? 'Complete Task' : 'Pending Task'}
            </button>
            <button 
                onClick={()=>onEdit(task)}
                className="bg-blue-500 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-600 transition-colors"
            >
                Edit
            </button>

            <button 
                onClick={()=> deleteTask(task.id)}
                className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600 transition-colors"
            >
                Delete
            </button>
        </div>
    </div>
  )
}

export default TaskItem