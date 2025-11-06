const TaskList = ({ tasks, onEdit, onDelete, onComplete, isAdmin }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <p className="text-gray-500 text-lg">
          {isAdmin ? 'No tasks found. Create a task that will be visible to all users!' : 'No tasks available yet. Admin will create tasks for you to complete.'}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <ul className="divide-y divide-gray-200">
        {tasks.map((task) => (
          <li key={task.id} className="px-6 py-4 hover:bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-medium text-gray-900 truncate">
                    {task.title}
                  </p>
                  <span
                    className={`ml-4 px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                      task.status
                    )}`}
                  >
                    {task.status}
                  </span>
                </div>
                {task.description && (
                  <p className="mt-1 text-sm text-gray-500">{task.description}</p>
                )}
                <div className="mt-2 flex items-center text-sm text-gray-500">
                  {isAdmin ? (
                    <>
                      {task.userId ? (
                        <span>Assigned to: <strong>{task.user?.name || 'Unknown'}</strong> ({task.user?.email})</span>
                      ) : (
                        <span>Available to: <strong>All Users</strong></span>
                      )}
                      <span className="ml-4">
                        {new Date(task.createdAt).toLocaleDateString()}
                      </span>
                      {task.status === 'completed' && task.userId && (
                        <span className="ml-4 px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                          ✓ Completed by {task.user?.name || 'User'}
                        </span>
                      )}
                    </>
                  ) : (
                    <>
                      <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
                      {task.status === 'completed' ? (
                        <span className="ml-4 px-2 py-1 text-xs bg-green-100 text-green-800 rounded font-semibold">
                          ✓ You completed this task
                        </span>
                      ) : (
                        <span className="ml-4 px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded font-semibold">
                          ⏳ Pending - Click "Complete Task" when done
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>
              <div className="ml-4 flex items-center space-x-2">
                {isAdmin ? (
                  <>
                    <button
                      onClick={() => onEdit(task)}
                      className="px-3 py-1 text-sm font-medium text-indigo-600 hover:text-indigo-900 focus:outline-none"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(task.id)}
                      className="px-3 py-1 text-sm font-medium text-red-600 hover:text-red-900 focus:outline-none"
                    >
                      Delete
                    </button>
                  </>
                ) : (
                  task.status !== 'completed' && (
                    <button
                      onClick={() => onComplete(task)}
                      className="px-3 py-1 text-sm font-medium text-green-600 hover:text-green-900 focus:outline-none bg-green-50 rounded"
                    >
                      Complete Task
                    </button>
                  )
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;

