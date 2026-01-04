import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Layout from './components/Layout/Layout';
import Tasks from './pages/Tasks';
import TaskDetail from './pages/TaskDetail';
import CreateTask from './pages/CreateTask';
import EditTask from './pages/EditTask';
import About from './pages/About';
import NotFound from './pages/NotFound';
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="tasks/:id" element={<TaskDetail />} />
        <Route path="tasks/create" element={<CreateTask />} />
        <Route path="tasks/edit/:id" element={<EditTask />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} /> *
      </Route>
    </Routes>
  );
}

export default App;