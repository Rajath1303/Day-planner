import {
  Box,
  Button,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  TextField,
} from "@mui/material";
import React, { ChangeEvent, useEffect, useState } from "react";
import SpinnerTimeInput from "../SpinnerTimeInput";
import TodoInput from "../TodoInput";
import { GeneratedTask } from "@/src/interface";
import { PickerRangeValue } from "@mui/x-date-pickers/internals";
import CancelIcon from "@mui/icons-material/Cancel";
import AddIcon from "@mui/icons-material/Add";
import { ENTER_TASK_TITLE } from "@/src/constants";

const ReviewAndEditTasks = ({
  tasks,
  setTasks,
}: {
  tasks: GeneratedTask[];
  setTasks: React.Dispatch<React.SetStateAction<GeneratedTask[]>>;
}) => {
  const [selectedId, setSelectedId] = useState(0);
  const handleTitleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement, Element>,
  ) => {
    setTasks((prev) =>
      prev.map((item, i) =>
        i === selectedId ? { ...item, ["title"]: e.target.value } : item,
      ),
    );
  };
  const handleTimePickerChange = (e: PickerRangeValue) => {
    const startTime = e[0]?.format("HH:mm");
    const endTime = e[1]?.format("HH:mm");
    if (startTime && endTime)
      setTasks((prev) =>
        prev.map((item, i) =>
          i === selectedId
            ? { ...item, ["start_time"]: startTime, ["end_time"]: endTime }
            : item,
        ),
      );
  };

  const handleRemoveTask = (index: number) => {
    setTasks((prev) => prev.filter((_, i) => i !== index));
  };
  const handleAddTask = () => {
    setTasks((prev) => [...prev, { title: "", start_time: "", end_time: "" }]);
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
    setTasks((prev) =>
      prev.map((item, i) =>
        i == selectedId ? { ...item, ["todos"]: [...updated] } : item,
      ),
    );
  };

  const removeTask = (
    index: number,
    todos: string[],
    setTodos: React.Dispatch<React.SetStateAction<string[]>>,
  ) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
    setTasks((prev) =>
      prev.map((item, i) =>
        i === selectedId ? { ...item, ["todos"]: updatedTodos } : item,
      ),
    );
  };
  useEffect(() => {
    console.log({ tasks });
  }, [tasks]);
  return (
    <Box
      sx={{
        display: "flex",
        height: 400,
        border: "1px solid #ddd",
        borderRadius: 2,
        overflow: "hidden",
        marginBottom: 1,
      }}
    >
      <Box sx={{ width: "35%" }}>
        <Box sx={{ overflow: "auto", height: "85%" }}>
          <List>
            {tasks.map((task, index) => (
              <ListItemButton
                key={index}
                selected={index === selectedId}
                onClick={() => setSelectedId(index)}
              >
                <ListItemText
                  primary={task.title.length ? task.title : ENTER_TASK_TITLE}
                />
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveTask(index);
                  }}
                >
                  <CancelIcon />
                </Button>
              </ListItemButton>
            ))}
          </List>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            backgroundColor: "#1d1d1d",
            p: 1,
          }}
        >
          <Button onClick={handleAddTask}>
            <AddIcon />
          </Button>
        </Box>
      </Box>

      <Divider orientation="vertical" flexItem />

      {tasks.length ? (
        <Box sx={{ flex: 1, p: 1 }}>
          <TextField
            label="Title"
            variant="outlined"
            sx={{
              width: "100%",
              marginBottom: 1,
            }}
            value={tasks[selectedId].title}
            onChange={handleTitleChange}
          />
          <SpinnerTimeInput
            initialStartTime={tasks[selectedId].start_time}
            initialEndTime={tasks[selectedId].end_time}
            handleTimePickerChange={handleTimePickerChange}
          />
          <TodoInput
            task={tasks[selectedId]}
            handleChange={handleChange}
            removeTask={removeTask}
          />
        </Box>
      ) : (
        <Box sx={{ flex: 1, p: 1 }}>Empty</Box>
      )}
    </Box>
  );
};

export default ReviewAndEditTasks;
