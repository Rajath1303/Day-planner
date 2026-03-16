import api from "./axiosClient"
import { DeleteTaskByIdRequest, GenerateTasksRequest, GetTasksRequest, GetTasksResponse, PatchTaskPriorityRequest, PatchTaskRequest, PatchTaskStatusRequest, PatchTodoStatusRequest, PostTasksRequest } from "./interfaces"

export const generateTasks = (req: GenerateTasksRequest)=> {
    return api.post("/tasks/extract", req).then((response)=> response.data?.tasks).catch((err)=>{throw err})
}
export const postTasks = (req: PostTasksRequest)=>{
    return api.post("/tasks", req).then((response)=> response.data).catch((err)=>{throw err})
}
export const getTasks = (req: GetTasksRequest): Promise<GetTasksResponse[]> => {
    const params = {
        date: req.date,
        status: req.status
    }
    return api.get("/tasks",{params, signal: req.signal}).then(res=> res.data).catch((err)=> {throw err})
}
export const patchTodoStatus = (req: PatchTodoStatusRequest) => {
    const body = {
        status_name: req.status_name
    } 
    return api.patch(`/tasks/${req.taskId}/todos/${req.todoId}/status`, body).then(res=> res.data).catch((err)=> {throw err})
}
export const patchTaskStatus = (req: PatchTaskStatusRequest) => {
    const body = {
        status_name: req.status_name
    }
    return api.patch(`/tasks/${req.taskId}/status`, body).then(res=> res.data).catch((err)=> {throw err})
}
export const patchTask = (req: PatchTaskRequest) => {
    const body = {
        title: req.title,
        start_time: req.start_time,
        end_time: req.end_time,
        todos: req.todos
    }
    return api.patch(`/tasks/${req.taskId}`, body).then(res=> res.data).catch((err)=> {throw err})
}
export const patchTaskPriority = (req: PatchTaskPriorityRequest)=> {
    const body = {
        task_priority : req.taskPrioirty
    }
    return api.patch(`/tasks/${req.taskId}/priority`, body).then(res=> res.data).catch((err)=> {throw err})
}
export const deleteTaskById = (req: DeleteTaskByIdRequest) => {
    return api.delete(`/tasks/${req.taskId}`).then(res=> res.data).catch((err)=> {throw err})
}