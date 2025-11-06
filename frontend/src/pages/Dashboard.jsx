import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import axios from 'axios';

const Dashboard = () => {
  const { user, logout, isAdmin } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

  useEffect(() => {
    fetchTasks();
  }, []);

  // Refresh tasks when user changes
  useEffect(() => {
    if (user) {
      fetchTasks();
    }
  }, [user]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get(`${API_BASE_URL}/api/tasks`);
      console.log('[Dashboard] Tasks fetched:', response.data);
      console.log('[Dashboard] Tasks data:', response.data.data);
      console.log('[Dashboard] Number of tasks:', response.data.data?.length || 0);
      
      // Ensure we have an array
      const tasksData = response.data.data || [];
      if (!Array.isArray(tasksData)) {
        console.error('[Dashboard] Tasks data is not an array:', tasksData);
        setTasks([]);
        setError('Invalid data format received from server');
        return;
      }
      
      setTasks(tasksData);
      console.log('[Dashboard] Tasks set successfully:', tasksData.length, 'tasks');
    } catch (error) {
      console.error('[Dashboard] Error fetching tasks:', error);
      console.error('[Dashboard] Error response:', error.response);
      setError(error.response?.data?.message || error.message || 'Failed to fetch tasks');
      setTasks([]); // Clear tasks on error
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handleTaskSaved = () => {
    fetchTasks();
    handleFormClose();
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await axios.delete(`${API_BASE_URL}/api/tasks/${taskId}`);
      fetchTasks();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete task');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">Task Manager</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-700">
                <span className="font-medium">{user?.name}</span>
                <span className="ml-2 px-2 py-1 text-xs bg-indigo-100 text-indigo-800 rounded">
                  {user?.role}
                </span>
              </div>
              <button
                onClick={logout}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-900">
              {isAdmin ? 'All Tasks' : 'My Tasks'}
            </h2>
            {isAdmin && (
              <button
                onClick={handleCreateTask}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                + Create Task
              </button>
            )}
          </div>
          
          {/* Role-based message */}
          {isAdmin ? (
            <div className="mb-4 bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded">
              <p className="font-medium">Admin View:</p>
              <p className="text-sm">You can create tasks that will be visible to all users. Users can complete these tasks.</p>
            </div>
          ) : (
            <div className="mb-4 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded">
              <p className="font-medium">User View:</p>
              <p className="text-sm">You can view all tasks created by admin and mark them as completed by clicking "Complete Task".</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-4 bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {/* Task List */}
          {loading ? (
            <div className="text-center py-12">
              <div className="text-xl text-gray-500">Loading tasks...</div>
            </div>
          ) : (
            <TaskList
              tasks={tasks}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onComplete={handleEditTask}
              isAdmin={isAdmin}
            />
          )}
        </div>
      </div>

      {/* Task Form Modal */}
      {showForm && (
        <TaskForm
          task={editingTask}
          onClose={handleFormClose}
          onSave={handleTaskSaved}
        />
      )}
    </div>
  );
};

export default Dashboard;

