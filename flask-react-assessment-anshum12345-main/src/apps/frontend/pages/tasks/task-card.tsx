import React from 'react';

import { Task } from 'frontend/types';
import { Button, HorizontalStackLayout, VerticalStackLayout } from 'frontend/components';
import { ButtonType, ButtonKind } from 'frontend/types/button';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete }) => {
  return (
    <div className="border border-stroke rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
      <VerticalStackLayout gap={3}>
        <HorizontalStackLayout gap={2} alignItems="start" justifyContent="between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
              {task.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
              {task.description}
            </p>
          </div>
        </HorizontalStackLayout>
        <HorizontalStackLayout gap={2} justifyContent="end">
          <Button
            type={ButtonType.BUTTON}
            kind={ButtonKind.SECONDARY}
            onClick={() => onEdit(task)}
          >
            Edit
          </Button>
          <Button
            type={ButtonType.BUTTON}
            kind={ButtonKind.SECONDARY}
            onClick={() => onDelete(task.id)}
            className="text-red-500 hover:text-red-600"
          >
            Delete
          </Button>
        </HorizontalStackLayout>
      </VerticalStackLayout>
    </div>
  );
};

export default TaskCard;

