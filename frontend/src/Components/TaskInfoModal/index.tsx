import { GetTasksResponse, TodoStatus } from "@/src/api/interfaces";
import {
  Box,
  Button,
  Checkbox,
  ListItem,
  ListItemIcon,
  ListItemText,
  Modal,
  Typography,
} from "@mui/material";
import { ChangeEvent, useEffect, useState } from "react";
import EditIcon from "@mui/icons-material/Edit";
import { getDuration } from "@/src/utils";
import { mutationHooks } from "@/src/api/mutationHooks";
import TaskEditModal from "../TaskEditModal";

const TaskInfoModal = ({
  isOpen,
  onClose,
  data,
}: {
  isOpen: boolean;
  onClose: () => void;
  data: GetTasksResponse;
}) => {
  const [task, setTask] = useState(data);
  const { mutateAsync } = mutationHooks.usePatchTodoStatusMutation();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  useEffect(() => {
    setTask(data);
  }, [data]);
  const handleTodoCheckBox = async (
    e: ChangeEvent<HTMLInputElement, Element>,
    checked: boolean,
    index: number,
    taskId: number,
    todoId: number,
  ) => {
    try {
      const updatedStatus = checked ? TodoStatus.COMPLETED : TodoStatus.PENDING;
      e.preventDefault();
      await mutateAsync({ todoId, taskId, status_name: updatedStatus });
      setTask((prev) => ({
        ...prev,
        todos: prev.todos.map((todo, i) =>
          i === index
            ? {
                ...todo,
                status_name: updatedStatus,
              }
            : todo,
        ),
      }));
    } catch (err) {
      return err;
    }
  };
  const handleEditIconClick = () => {
    setIsEditModalOpen(true);
  };
  const handleEditModalClose = () => {
    setIsEditModalOpen(false);
  };
  return (
    <>
      <Modal open={isOpen} onClose={onClose}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "40%",
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 3,
            borderRadius: 2,
          }}
        >
          <Box className="flex justify-between items-center mb-4">
            <Typography variant="h5">{task.title}</Typography>
            <Button
              startIcon={<EditIcon />}
              sx={{
                backgroundColor: "#ce93d8",
              }}
              size="large"
              onClick={handleEditIconClick}
            >
              Edit
            </Button>
          </Box>
          <Box className="mb-4 flex justify-between">
            <Typography variant="h6" className="mb-4">
              {getDuration(task.start_time, task.end_time)}
            </Typography>
            <Typography variant="h6" className="mb-4">
              {task.priority_name}
            </Typography>
            <Typography variant="h6" className="mb-4">
              {task.status_name}
            </Typography>
          </Box>
          <Box
            sx={{
              border: "1px solid #ddd",
              height: 400,
              borderRadius: 1,
              backgroundColor: "#000000",
            }}
          >
            {task.todos.map((todo, index) => (
              <ListItem key={index} dense>
                <ListItemIcon>
                  <Checkbox
                    checked={todo.status_name === "completed"}
                    color="secondary"
                    onChange={(e, checked) =>
                      handleTodoCheckBox(e, checked, index, task.id, todo.id)
                    }
                  />
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography fontSize={18} fontWeight={500}>
                      {todo.title}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </Box>
        </Box>
      </Modal>
      {isEditModalOpen && (
        <TaskEditModal
          isOpen={isEditModalOpen}
          onClose={handleEditModalClose}
          data={task}
        />
      )}
    </>
  );
};

export default TaskInfoModal;
