
const Task = require('../models/Task');

// CREATE TASK
const createTask = async (req, res, next) => {
    try {
        const { title, description, status, priority } = req.body;

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            user: req.user.id
        });

        res.status(201).json({
            msg: "Task created successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// GET ALL TASKS OF LOGGED-IN USER
const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find({
            user: req.user.id
        });

        res.status(200).json({
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};

// GET TASK BY ID
const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                msg: "No task matching ID"
            });
        }

        res.status(200).json({
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// UPDATE TASK
const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                msg: "No task matching ID"
            });
        }

        res.status(200).json({
            msg: "Task updated successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// DELETE TASK
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                msg: "No task matching ID"
            });
        }

        res.status(200).json({
            msg: "Task deleted successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};
