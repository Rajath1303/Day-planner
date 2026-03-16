import { GeneratedTask } from "@/src/interface"
import { AxiosRequestConfig } from "axios";

export interface GenerateTasksRequest {
    text: string,
    date?: string
}
export interface PostTasksRequest {
    date?: string,
    tasks: GeneratedTask[]
}
export enum GetTaskRequestStatusEnum {
    COMPLETED = "completed",
    UPCOMING = "upcoming"
}
export interface AbortInterface {
    signal?: AbortSignal
}
export interface GetTasksRequest extends AbortInterface {
    date?: string
    status?: GetTaskRequestStatusEnum
}
export enum TodoStatus {
    COMPLETED = "completed",
    PENDING = "pending"
}
export interface Todo {
    id: number,
    title: string,
    status_name: TodoStatus
}
export enum PriorityEnum {
    MEDIUM = "medium",
    HIGH = "high",
    LOW = "low",
}
export interface GetTasksResponse {
    id: number,
    title: string,
    date: string,
    start_time: string,
    end_time: string,
    status_name: string,
    priority_name: PriorityEnum,
    todos: Todo[]
}

export interface PatchTodoStatusRequest {
    taskId: number
    todoId: number
    status_name: TodoStatus
}
export interface PatchTaskStatusRequest {
    taskId: number
    status_name: TaskStatus
}
export interface PatchTaskRequest {
    taskId: number
    title: string
    start_time: string
    end_time: string
    todos: string[]
}
export enum TaskStatus {
    COMPLETED = "completed",
    PENDING = "pending"
}
export interface PatchTaskPriorityRequest {
    taskId: number
    taskPrioirty: PriorityEnum
}
export interface DeleteTaskByIdRequest {
    taskId: number
}
export interface authLoginRequest {
    identifier: string
    password: string
}

export type AuthAxiosConfig = AxiosRequestConfig & {
  skipAuth?: boolean;
};

export interface authSignupRequest {
    username: string
    name: string
    email: string
    password: string
    confirm_password: string
}