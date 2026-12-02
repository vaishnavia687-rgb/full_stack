
import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const initialFormData = {
    title: "",
    description: "",
    priority: "low",
    status: "pending"
};

const Task = () => {

    const [tasks, setTasks] = useState([]);
    const [formData, setFormData] = useState(initialFormData);
    const [editing, setEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    // Add or Update Task
    const onSubmit = (e) => {
        e.preventDefault();

        if (editing) {
            setTasks((prevTasks) =>
                prevTasks.map((task) =>
                    task.id === editId
                        ? { ...formData, id: editId }
                        : task
                )
            );

            setEditing(false);
            setEditId(null);

        } else {
            const newTask = {
                ...formData,
                id: Date.now()
            };

            setTasks((prevTasks) => [...prevTasks, newTask]);
        }

        setFormData(initialFormData);
    };

    // Edit Task
    const onEdit = (task) => {
        setFormData({
            title: task.title,
            description: task.description,
            priority: task.priority,
            status: task.status
        });

        setEditing(true);
        setEditId(task.id);
    };

    // Delete Task
    const onDelete = (id) => {
        setTasks((prevTasks) =>
            prevTasks.filter((task) => task.id !== id)
        );
    };

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-8">

            <h1 className="text-3xl font-bold">
                Task Management
            </h1>

            <div className="border rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">
                    {editing ? "Edit Task" : "Create New Task"}
                </h2>

                <TaskForm
                    formData={formData}
                    setFormData={setFormData}
                    onSubmit={onSubmit}
                    editing={editing}
                />
            </div>

            <TaskList
                tasks={tasks}
                onEdit={onEdit}
                onDelete={onDelete}
            />

        </div>
    );
};

export default Task;
