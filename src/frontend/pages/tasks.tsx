import React, { useEffect, useState } from 'react';
import TaskCard from '../components/TaskCard';
import { fetchTasks } from '../services/taskService'; // Assuming you have a service to fetch tasks

const TasksPage = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadTasks = async () => {
            try {
                const fetchedTasks = await fetchTasks();
                setTasks(fetchedTasks);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadTasks();
    }, []);

    if (loading) {
        return <div>Loading tasks...</div>;
    }

    if (error) {
        return <div>Error loading tasks: {error}</div>;
    }

    return (
        <div>
            <h1>User Tasks</h1>
            <div>
                {tasks.map(task => (
                    <TaskCard key={task.id} task={task} />
                ))}
            </div>
        </div>
    );
};

export default TasksPage;