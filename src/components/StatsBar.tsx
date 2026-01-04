import { useTaskStore } from "../zustand"

const StatsBar = () => {
const tasks = useTaskStore((state)=> state.tasks);
const totalTasks = tasks.length;
const completedTasks = tasks.filter((t)=> t.tStatus ==="completed").length
const pendingTasks = tasks.filter((t)=> t.tStatus ==="pending").length
const completionRate = totalTasks > 0 ? Math.floor((completedTasks/totalTasks)*100) : 0
  return (
     <div className="bg-linear-to-r from-blue-500 to-purple-500 text-white p-6 rounded-lg shadow-lg mb-6">
      <h3 className="text-lg font-semibold mb-3">📊 Task Statistics</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white bg-opacity-20 p-3 rounded">
          <div className="text-2xl font-bold">{totalTasks}</div>
          <div className="text-sm">Total Tasks</div>
        </div>
        <div className="bg-white bg-opacity-20 p-3 rounded">
          <div className="text-2xl font-bold">{pendingTasks}</div>
          <div className="text-sm">Pending</div>
        </div>
        <div className="bg-white bg-opacity-20 p-3 rounded">
          <div className="text-2xl font-bold">{completedTasks}</div>
          <div className="text-sm">Completed</div>
        </div>
        <div className="bg-white bg-opacity-20 p-3 rounded">
          <div className="text-2xl font-bold">{completionRate}%</div>
          <div className="text-sm">Completion Rate</div>
        </div>
      </div>
    </div>
  )
}

export default StatsBar