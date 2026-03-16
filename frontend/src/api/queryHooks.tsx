import { useQuery } from "@tanstack/react-query";
import { GetTasksRequest } from "./interfaces";
import { getTasks } from "./taskApis";

export const queryHooks = {
  useGetTasksQuery: (req: GetTasksRequest) =>
    useQuery({
      queryKey: ["GetTasksQuery", req],
      queryFn: async ({ signal }) => getTasks({ ...req, signal }),
    }),
};
