import { GetTasksResponse } from "@/src/api/interfaces";
import { Box, Button, Modal, TextField } from "@mui/material";
import React, { ChangeEvent, MouseEvent, useEffect, useState } from "react";
import SpinnerTimeInput from "../SpinnerTimeInput";
import TodoInput from "../TodoInput";
import { GeneratedTask } from "@/src/interface";
import { PickerRangeValue } from "@mui/x-date-pickers/internals";
import { mutationHooks } from "@/src/api/mutationHooks";

const TaskEditModal = ({
  isOpen,
  onClose,
  data,
}: {
  isOpen: boolean;
  onClose: () => void;
  data: GetTasksResponse;
}) => {
  const [task, setTask] = useState({
    ...data,
    todos: data.todos.map((todo) => todo.title),
  });
  const { mutateAsync } = mutationHooks.usePatchTaskMutation();
  const handleTitleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement, Element>,
  ) => {
    setTask((prev) => ({ ...prev, ["title"]: e.target.value }));
  };

  const handleTimePickerChange = (e: PickerRangeValue) => {
    const startTime = e[0]?.format("HH:mm");
    const endTime = e[1]?.format("HH:mm");
    if (startTime && endTime)
      setTask((prev) => ({
        ...prev,
        ["start_time"]: startTime,
        ["end_time"]: endTime,
      }));
  };
  const handleChange = (
    index: number,
    value: string,
    todos: string[],
    setTodos: React.Dispatch<React.SetStateAction<string[]>>,
  ) => {
    const updated = [...todos];
    updated[index] = value;
    setTodos(updated);
    setTask((prev) => ({ ...prev, todos: updated }));
  };
  useEffect(() => {
    console.log(task);
  }, [task]);
  const removeTask = (
    index: number,
    todos: string[],
    setTodos: React.Dispatch<React.SetStateAction<string[]>>,
  ) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
    setTask((prev) => ({ ...prev, todos: updatedTodos }));
  };
  const handleClickConfirm = async () => {
    console.log({ task });
    await mutateAsync({ ...task, taskId: task.id });
    onClose();
  };
  const handleClickCancel = () => {
    onClose();
  };

  return (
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
        <Box sx={{ flex: 1, p: 1, height: 500 }}>
          <TextField
            label="Title"
            variant="outlined"
            sx={{
              width: "100%",
              marginBottom: 1,
            }}
            value={task.title}
            onChange={handleTitleChange}
          />
          <SpinnerTimeInput
            initialStartTime={task.start_time}
            initialEndTime={task.end_time}
            handleTimePickerChange={handleTimePickerChange}
          />
          <TodoInput
            task={task}
            handleChange={handleChange}
            removeTask={removeTask}
          />
        </Box>
        <Button
          size="large"
          sx={{
            backgroundColor: "#ce93d8",
            marginRight: 2,
          }}
          onClick={handleClickConfirm}
        >
          Confirm
        </Button>
        <Button
          size="large"
          sx={{
            marginRight: 2,
          }}
          color="error"
          onClick={handleClickCancel}
        >
          Cancel
        </Button>
      </Box>
    </Modal>
  );
};

export default TaskEditModal;
