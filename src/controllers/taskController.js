const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

/**
 * Get all tasks
 * GET /api/tasks
 * Admin: gets all tasks
 * User: gets tasks assigned to them OR tasks with no userId (visible to all users)
 */
const getAllTasks = async (req, res, next) => {
  try {
    const { user } = req;

    // Build query based on user role
    let tasks;
    if (user.role === 'ADMIN') {
      // Admin sees all tasks
      tasks = await prisma.task.findMany({
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      });
    } else {
      // Users see tasks assigned to them OR tasks with no userId (visible to all)
      // Use reliable approach: Get all tasks and filter in memory
      // This ensures we catch all tasks regardless of Prisma query limitations
      const allTasks = await prisma.task.findMany({
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      });
      
      console.log(`[getAllTasks] Total tasks in database: ${allTasks.length}`);
      allTasks.forEach(task => {
        console.log(`[getAllTasks] All Task - ID: ${task.id}, Title: ${task.title}, userId: ${task.userId}`);
      });
      
      // Filter tasks: assigned to user OR userId is null (visible to all)
      tasks = allTasks.filter(task => {
        const isAssigned = task.userId === user.id;
        const isPublic = task.userId === null;
        return isAssigned || isPublic;
      });
      
      console.log(`[getAllTasks] Filtered tasks for user ${user.email} (ID: ${user.id}): ${tasks.length} tasks`);
      tasks.forEach(task => {
        console.log(`[getAllTasks] Visible Task - ID: ${task.id}, Title: ${task.title}, userId: ${task.userId}`);
      });
    }

    // Debug logging (remove in production)
    console.log(`[getAllTasks] User: ${user.email}, Role: ${user.role}, Tasks found: ${tasks.length}`);
    if (user.role !== 'ADMIN') {
      console.log(`[getAllTasks] Tasks breakdown:`);
      tasks.forEach(task => {
        console.log(`  - Task ID: ${task.id}, Title: ${task.title}, userId: ${task.userId}, status: ${task.status}`);
      });
    }

    // Ensure tasks is an array
    if (!Array.isArray(tasks)) {
      console.error('[getAllTasks] Tasks is not an array!', tasks);
      tasks = [];
    }

    res.json({
      success: true,
      message: 'Tasks retrieved successfully',
      data: tasks,
    });
  } catch (error) {
    console.error('[getAllTasks] Error:', error);
    next(error);
  }
};

/**
 * Get a single task by ID
 * GET /api/tasks/:id
 */
const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { user } = req;

    const taskId = parseInt(id);
    if (isNaN(taskId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID',
      });
    }

    const task = await prisma.task.findUnique({
      where: { id: taskId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Users can access tasks assigned to them OR tasks with no userId (visible to all)
    if (user.role !== 'ADMIN') {
      if (task.userId !== null && task.userId !== user.id) {
        return res.status(403).json({
          success: false,
          message: 'Access denied. You can only view tasks assigned to you.',
        });
      }
    }

    res.json({
      success: true,
      message: 'Task retrieved successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new task
 * POST /api/tasks
 * Admin only: Can create tasks (visible to all users)
 * Users cannot create tasks
 */
const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const { user } = req;

    // Only admins can create tasks
    if (user.role !== 'ADMIN') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Only admins can create tasks.',
      });
    }

    // Explicitly set userId to null - ignore any userId from request body
    // This ensures tasks are visible to all users
    const task = await prisma.task.create({
      data: {
        title,
        description: description || null,
        status: status || 'pending',
        userId: null, // Explicitly set to null - visible to all users
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    // Debug logging
    console.log(`[createTask] Task created - ID: ${task.id}, Title: ${task.title}, userId: ${task.userId}, Admin: ${user.email}`);

    res.status(201).json({
      success: true,
      message: 'Task created successfully. All users can see this task.',
      data: task,
    });
  } catch (error) {
    console.error('[createTask] Error:', error);
    next(error);
  }
};

/**
 * Update a task
 * PUT /api/tasks/:id
 * Users: Can only update status (complete tasks)
 * Admin: Can update all fields
 */
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const { user } = req;

    const taskId = parseInt(id);
    if (isNaN(taskId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID',
      });
    }

    // Check if task exists
    const existingTask = await prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Build update data
    const updateData = {};
    
    if (user.role === 'ADMIN') {
      // Admin can update all fields
      if (title !== undefined) updateData.title = title;
      if (description !== undefined) updateData.description = description;
      if (status !== undefined) updateData.status = status;
    } else {
      // Users can only update status (to complete tasks)
      // Users can update tasks assigned to them OR tasks with no userId (visible to all)
      if (existingTask.userId !== null && existingTask.userId !== user.id) {
        return res.status(403).json({
          success: false,
          message: 'Access denied. You can only update tasks assigned to you.',
        });
      }
      
      if (status !== undefined) {
        updateData.status = status;
        // If task has no userId, assign it to the user when they complete it
        if (existingTask.userId === null && status === 'completed') {
          updateData.userId = user.id;
        }
      } else {
        return res.status(403).json({
          success: false,
          message: 'You can only update the task status (complete tasks).',
        });
      }
    }

    const task = await prisma.task.update({
      where: { id: taskId },
      data: updateData,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    res.json({
      success: true,
      message: user.role === 'ADMIN' ? 'Task updated successfully' : 'Task completed successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a task (Admin only)
 * DELETE /api/tasks/:id
 */
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { user } = req;

    const taskId = parseInt(id);
    if (isNaN(taskId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID',
      });
    }

    // Check if task exists
    const existingTask = await prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Admin can delete any task (middleware ensures only admins can access this route)
    await prisma.task.delete({
      where: { id: taskId },
    });

    res.json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all users (Admin only)
 * GET /api/users
 * Returns list of all users for admin to assign tasks
 */
const getAllUsers = async (req, res, next) => {
  try {
    const { user } = req;

    // Only admins can get all users
    if (user.role !== 'ADMIN') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Only admins can view all users.',
      });
    }

    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json({
      success: true,
      message: 'Users retrieved successfully',
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getAllUsers,
};

