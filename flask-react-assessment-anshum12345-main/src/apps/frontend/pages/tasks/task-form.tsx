import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

import { Task } from 'frontend/types';
import { Button, VerticalStackLayout, FormControl, Input } from 'frontend/components';
import { ButtonType, ButtonKind } from 'frontend/types/button';
import { TaskService } from 'frontend/services';
import { AsyncError } from 'frontend/types';
import { CreateTaskParams, UpdateTaskParams } from 'frontend/types/task';
import { useAccountContext } from 'frontend/contexts';
import { getAccessTokenFromStorage } from 'frontend/utils/storage-util';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import routes from 'frontend/constants/routes';

interface TaskFormProps {
  task?: Task | null;
  onClose: () => void;
  onSuccess: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ task, onClose, onSuccess }) => {
  const { accountDetails } = useAccountContext();
  const navigate = useNavigate();
  const taskService = new TaskService();
  const isEditing = !!task;

  const validationSchema = Yup.object({
    title: Yup.string().required('Title is required'),
    description: Yup.string().required('Description is required'),
  });

  const formik = useFormik<CreateTaskParams>({
    initialValues: {
      title: task?.title || '',
      description: task?.description || '',
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const accessToken = getAccessTokenFromStorage();
        if (!accessToken) {
          navigate(routes.LOGIN);
          return;
        }

        if (isEditing && task) {
          await taskService.updateTask(accountDetails.id, task.id, accessToken, values as UpdateTaskParams);
          toast.success('Task updated successfully');
        } else {
          await taskService.createTask(accountDetails.id, accessToken, values);
          toast.success('Task created successfully');
        }
        onSuccess();
      } catch (error) {
        const err = error as AsyncError;
        toast.error(err.message || `Failed to ${isEditing ? 'update' : 'create'} task`);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const getFormikError = (field: 'title' | 'description') =>
    formik.touched[field] && formik.errors[field] ? formik.errors[field] : '';

  return (
    <div className="border border-stroke rounded-lg p-6 bg-white">
      <VerticalStackLayout gap={5}>
        <h3 className="text-xl font-semibold">{isEditing ? 'Edit Task' : 'Create New Task'}</h3>

        <form onSubmit={formik.handleSubmit}>
          <VerticalStackLayout gap={5}>
            <FormControl label="Title" error={getFormikError('title')}>
              <Input
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter task title"
                error={getFormikError('title')}
                disabled={formik.isSubmitting}
              />
            </FormControl>

            <FormControl label="Description" error={getFormikError('description')}>
              <textarea
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter task description"
                rows={5}
                className={`w-full rounded-lg border bg-white p-4 outline-none focus:border-primary focus-visible:shadow-none ${
                  getFormikError('description') ? 'border-red-500' : 'border-stroke'
                }`}
                disabled={formik.isSubmitting}
              />
              {getFormikError('description') && (
                <div className="flex items-center text-xs font-medium tracking-wide text-red-500 mt-1">
                  {getFormikError('description')}
                </div>
              )}
            </FormControl>

            <HorizontalStackLayout gap={2} justifyContent="end">
              <Button
                type={ButtonType.BUTTON}
                kind={ButtonKind.SECONDARY}
                onClick={onClose}
                disabled={formik.isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type={ButtonType.SUBMIT}
                kind={ButtonKind.PRIMARY}
                isLoading={formik.isSubmitting}
              >
                {isEditing ? 'Update' : 'Create'}
              </Button>
            </HorizontalStackLayout>
          </VerticalStackLayout>
        </form>
      </VerticalStackLayout>
    </div>
  );
};

export default TaskForm;

