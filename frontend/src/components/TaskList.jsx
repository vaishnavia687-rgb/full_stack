
const TaskList = ({ tasks, onEdit, onDelete }) => {
    return (
        <div className="space-y-4">

            <h2 className="text-xl font-semibold">
                Task List
            </h2>

            {tasks.length === 0 ? (
                <p className="text-gray-500">
                    No tasks available. Add your first task!
                </p>
            ) : (
                tasks.map((task) => (
                    <div
                        key={task.id}
                        className="border rounded-lg p-4 space-y-2"
                    >
                        <h3 className="font-semibold text-lg">
                            {task.title}
                        </h3>

                        <p className="text-sm text-gray-600">
                            {task.description}
                        </p>

                        <div className="flex gap-4 text-sm">
                            <span>
                                Priority: {task.priority}
                            </span>

                            <span>
                                Status: {task.status}
                            </span>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => onEdit(task)}
                                className="bg-blue-500 text-white px-3 py-1 rounded"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => onDelete(task.id)}
                                className="bg-red-500 text-white px-3 py-1 rounded"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))
            )}

        </div>
    );
};

export default TaskList;
