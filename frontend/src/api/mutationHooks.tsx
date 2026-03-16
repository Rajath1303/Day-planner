import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  DeleteTaskByIdRequest,
  GenerateTasksRequest,
  GetTasksResponse,
  PatchTaskPriorityRequest,
  PatchTaskRequest,
  PatchTaskStatusRequest,
  PatchTodoStatusRequest,
  PostTasksRequest,
} from "./interfaces";
import {
  deleteTaskById,
  generateTasks,
  patchTask,
  patchTaskPriority,
  patchTaskStatus,
  patchTodoStatus,
  postTasks,
} from "./taskApis";
import { authLogin, authSignup } from "./authApis";
import { AxiosError } from "axios";

export const mutationHooks = {
  useGenerateTasksMutation: () =>
    useMutation({
      mutationKey: ["generateTask"],
      mutationFn: generateTasks,
    }),
  usePostTasksMutation: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ["postTasks"],
      mutationFn: postTasks,
      onSuccess: async (req: PostTasksRequest) => {
        await queryClient.resetQueries({ queryKey: ["GetTasksQuery"] });
      },
    });
  },
  usePatchTodoStatusMutation: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ["patchTodoStatus"],
      mutationFn: (req: PatchTodoStatusRequest) => patchTodoStatus(req),
      onMutate: async (req: PatchTodoStatusRequest) => {
        await queryClient.cancelQueries({ queryKey: ["GetTasksQuery"] });

        const previousData = queryClient.getQueriesData({
          queryKey: ["GetTasksQuery"],
        });

        queryClient.setQueriesData(
          { queryKey: ["GetTasksQuery"] },
          (old: GetTasksResponse[]) => {
            if (!old) return old;

            return old.map((task) =>
              task.id === req.taskId
                ? {
                    ...task,
                    todos: task.todos.map((todo) =>
                      todo.id === req.todoId
                        ? { ...todo, status_name: req.status_name }
                        : todo,
                    ),
                  }
                : task,
            );
          },
        );

        return { previousData };
      },
      onError: (_err, _variables, context) => {
        if (context?.previousData) {
          context.previousData.forEach(([key, data]) => {
            queryClient.setQueryData(key, data);
          });
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries({
          queryKey: ["GetTasksQuery"],
        });
      },
    });
  },
  usePatchTaskStatusMutation: () => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationKey: ["patchTaskStatus"],
      mutationFn: (req: PatchTaskStatusRequest) => patchTaskStatus(req),

      onMutate: async (req: PatchTaskStatusRequest) => {
        await queryClient.cancelQueries({ queryKey: ["GetTasksQuery"] });

        const previousData = queryClient.getQueriesData({
          queryKey: ["GetTasksQuery"],
        });

        queryClient.setQueriesData(
          { queryKey: ["GetTasksQuery"] },
          (old: GetTasksResponse[]) => {
            if (!old) return old;

            return old.map((task) =>
              task.id === req.taskId
                ? { ...task, status_name: req.status_name }
                : task,
            );
          },
        );

        return { previousData };
      },
      onError: (_err, _variables, context) => {
        if (context?.previousData) {
          context.previousData.forEach(([key, data]) => {
            queryClient.setQueryData(key, data);
          });
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries({
          queryKey: ["GetTasksQuery"],
        });
      },
    });
  },
  usePatchTaskMutation: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ["patchTask"],
      mutationFn: (req: PatchTaskRequest) => patchTask(req),
      onSettled: () => {
        queryClient.invalidateQueries({
          queryKey: ["GetTasksQuery"],
        });
      },
    });
  },
  usePatchTaskPriorityMutation: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ["patchTaskPriority"],
      mutationFn: (req: PatchTaskPriorityRequest) => patchTaskPriority(req),
      onMutate: async (req: PatchTaskPriorityRequest) => {
        await queryClient.cancelQueries({ queryKey: ["GetTasksQuery"] });

        const previousData = queryClient.getQueriesData({
          queryKey: ["GetTasksQuery"],
        });

        queryClient.setQueriesData(
          { queryKey: ["GetTasksQuery"] },
          (old: GetTasksResponse[]) => {
            if (!old) return old;

            return old.map((task) =>
              task.id === req.taskId
                ? { ...task, priority_name: req.taskPrioirty }
                : task,
            );
          },
        );

        return { previousData };
      },
      onError: (_err, _variables, context) => {
        if (context?.previousData) {
          context.previousData.forEach(([key, data]) => {
            queryClient.setQueryData(key, data);
          });
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries({
          queryKey: ["GetTasksQuery"],
        });
      },
    });
  },
  useDeleteTaskByIdMutation: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ["deleteTaskById"],
      mutationFn: (req: DeleteTaskByIdRequest) => deleteTaskById(req),
      onMutate: async (req: DeleteTaskByIdRequest) => {
        await queryClient.cancelQueries({ queryKey: ["GetTasksQuery"] });

        const previousData = queryClient.getQueriesData({
          queryKey: ["GetTasksQuery"],
        });

        queryClient.setQueriesData(
          { queryKey: ["GetTasksQuery"] },
          (old: GetTasksResponse[]) => {
            if (!old) return old;

            return old.filter((task) => task.id === req.taskId);
          },
        );

        return { previousData };
      },
      onError: (_err, _variables, context) => {
        if (context?.previousData) {
          context.previousData.forEach(([key, data]) => {
            queryClient.setQueryData(key, data);
          });
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries({
          queryKey: ["GetTasksQuery"],
        });
      },
    });
  },
  useAuthSignin: () => {
    return useMutation({
      mutationFn: authLogin,

      onSuccess: (data) => {
        localStorage.setItem("token", data.access_token);
      },
    });
  },
  useAuthSignup: () => {
    return useMutation({
      mutationFn: authSignup,
    });
  },
};
