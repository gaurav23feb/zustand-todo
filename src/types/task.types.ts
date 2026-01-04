export interface Task 
{
    id: string
    title: string
    description: string
    tStatus: 'pending' | 'completed'
    createdAt: string
}

export type TaskStatus = 'pending' | 'completed' | 'all'

export interface ITaskForm
{
    editingTask?: Task; 
    onCancel?: ()=> void
}

export interface ITaskItem
{
    task: Task
    onEdit: (task: Task)=> void
}