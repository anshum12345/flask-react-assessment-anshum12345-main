import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { Button, VerticalStackLayout, HorizontalStackLayout, H2 } from 'frontend/components';
import { ButtonType, ButtonKind } from 'frontend/types/button';
import { TaskService } from 'frontend/services';
import { Task, AsyncError } from 'frontend/types';
import { PaginatedTasksResponse } from 'frontend/types/task';
import { useAccountContext } from 'frontend/contexts';
import { getAccessTokenFromStorage } from 'frontend/utils/storage-util';
import routes from 'frontend/constants/routes';

import TaskForm from './task-form';
import TaskCard from './task-card';

const Tasks: React.FC = () => {
  const { accountDetails } = useAccountContext();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const taskService = new TaskService();

  const loadTasks = async (page: number = 1) => {
    setIsLoading(true);
    try {
      const accessToken = getAccessTokenFromStorage();
      if (!accessToken) {
        navigate(routes.LOGIN);
        return;
      }

      const response = await taskService.getTasks(accountDetails.id, accessToken, page, 10);
      if (response.data) {
        setTasks(response.data.items);
        setCurrentPage(page);
        setTotalPages(response.data.total_pages);
      }
    } catch (error) {
      const err = error as AsyncError;
      toast.error(err.message || 'Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreateTask = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      const accessToken = getAccessTokenFromStorage();
      if (!accessToken) {
        navigate(routes.LOGIN);
        return;
      }

      await taskService.deleteTask(accountDetails.id, taskId, accessToken);
      toast.success('Task deleted successfully');
      loadTasks(currentPage);
    } catch (error) {
      const err = error as AsyncError;
      toast.error(err.message || 'Failed to delete task');
    }
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleFormSuccess = () => {
    setIsFormOpen(false);
    setEditingTask(null);
    loadTasks(currentPage);
  };

  return (
    <div className="p-6">
      <VerticalStackLayout gap={6}>
        <HorizontalStackLayout gap={4} alignItems="center" justifyContent="between">
          <H2>Tasks</H2>
          <Button
            type={ButtonType.BUTTON}
            kind={ButtonKind.PRIMARY}
            onClick={handleCreateTask}
          >
            + Add Task
          </Button>
        </HorizontalStackLayout>

        {isFormOpen && (
          <TaskForm
            task={editingTask}
            onClose={handleFormClose}
            onSuccess={handleFormSuccess}
          />
        )}

        {isLoading ? (
          <div className="text-center py-8">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No tasks found. Create your first task!
          </div>
        ) : (
          <>
            <VerticalStackLayout gap={4}>
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                />
              ))}
            </VerticalStackLayout>

            {totalPages > 1 && (
              <HorizontalStackLayout gap={2} justifyContent="center">
                <Button
                  type={ButtonType.BUTTON}
                  kind={ButtonKind.SECONDARY}
                  onClick={() => loadTasks(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <span className="px-4 py-2">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  type={ButtonType.BUTTON}
                  kind={ButtonKind.SECONDARY}
                  onClick={() => loadTasks(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </HorizontalStackLayout>
            )}
          </>
        )}
      </VerticalStackLayout>
    </div>
  );
};

export default Tasks;

