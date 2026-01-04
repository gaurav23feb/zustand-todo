import { useState, type FC, type MouseEvent } from "react";
import type { ITaskForm } from "../types/task.types";
import { useTaskStore } from "../zustand";

const TaskForm:FC<ITaskForm> = ({editingTask,onCancel}) => {
  const [title, setTitle] = useState(editingTask?.title || '');
  const [description, setDescription] = useState(editingTask?.description || '');
  
  const addTask = useTaskStore((state)=> state.addTask)
  const updateTask = useTaskStore((state)=> state.updateTask)

  const handleSubmit = (e:MouseEvent)=>{
    e.preventDefault();
    if(!title.trim() || !description.trim()){
      alert("Both title and description is needed...")
      return
    }
    if(editingTask){
      updateTask(editingTask.id, editingTask)
    }
  
    if(onCancel) 
      onCancel();

    else{
      addTask(title, description);
    }
    setTitle('');
    setDescription('');
  }

 
  return(
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h1 className="text-4xl font-bold text-center text-gray-800">
        { editingTask ? 'Edit Task' : 'Add new Task'}
      </h1>

      <div className="mb-4">
        <label htmlFor="task-title">Task Title</label>
        <input 
          type="text"
          placeholder="Enter your task title"
          value={title}
          onChange={(e)=> setTitle(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
         />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Task ki details likho..."
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex gap-3">
        <button 
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
        >
          {editingTask ? 'Update Task' : 'Add new Task'}
        </button>

        {
          editingTask && onCancel && 
          (
            <button 
              onClick={onCancel}
              className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 transition-colors"
            >
              Cancel
            </button>
          )
        }
      </div>

    </div>
  )
}

export default TaskForm