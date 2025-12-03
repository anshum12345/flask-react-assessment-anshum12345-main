import APIService from 'frontend/services/api.service';
import { AccessToken, ApiResponse } from 'frontend/types';
import { CreateTaskParams, PaginatedTasksResponse, Task, UpdateTaskParams } from 'frontend/types/task';
import { JsonObject } from 'frontend/types/common-types';

export default class TaskService extends APIService {
  createTask = async (
    accountId: string,
    userAccessToken: AccessToken,
    params: CreateTaskParams,
  ): Promise<ApiResponse<Task>> => {
    const response = await this.apiClient.post<JsonObject>(
      `/accounts/${accountId}/tasks`,
      {
        title: params.title,
        description: params.description,
      },
      {
        headers: {
          Authorization: `Bearer ${userAccessToken.token}`,
        },
      },
    );
    return new ApiResponse(new Task(response.data));
  };

  getTask = async (
    accountId: string,
    taskId: string,
    userAccessToken: AccessToken,
  ): Promise<ApiResponse<Task>> => {
    const response = await this.apiClient.get<JsonObject>(
      `/accounts/${accountId}/tasks/${taskId}`,
      {
        headers: {
          Authorization: `Bearer ${userAccessToken.token}`,
        },
      },
    );
    return new ApiResponse(new Task(response.data));
  };

  getTasks = async (
    accountId: string,
    userAccessToken: AccessToken,
    page: number = 1,
    size: number = 10,
  ): Promise<ApiResponse<PaginatedTasksResponse>> => {
    const response = await this.apiClient.get<JsonObject>(
      `/accounts/${accountId}/tasks?page=${page}&size=${size}`,
      {
        headers: {
          Authorization: `Bearer ${userAccessToken.token}`,
        },
      },
    );
    const data = response.data as JsonObject;
    return new ApiResponse({
      items: ((data.items as JsonObject[]) || []).map((item) => new Task(item)),
      pagination_params: data.pagination_params as PaginatedTasksResponse['pagination_params'],
      total_count: data.total_count as number,
      total_pages: data.total_pages as number,
    });
  };

  updateTask = async (
    accountId: string,
    taskId: string,
    userAccessToken: AccessToken,
    params: UpdateTaskParams,
  ): Promise<ApiResponse<Task>> => {
    const response = await this.apiClient.patch<JsonObject>(
      `/accounts/${accountId}/tasks/${taskId}`,
      {
        title: params.title,
        description: params.description,
      },
      {
        headers: {
          Authorization: `Bearer ${userAccessToken.token}`,
        },
      },
    );
    return new ApiResponse(new Task(response.data));
  };

  deleteTask = async (
    accountId: string,
    taskId: string,
    userAccessToken: AccessToken,
  ): Promise<ApiResponse<void>> => {
    await this.apiClient.delete(`/accounts/${accountId}/tasks/${taskId}`, {
      headers: {
        Authorization: `Bearer ${userAccessToken.token}`,
      },
    });
    return new ApiResponse<void>(undefined);
  };
}

