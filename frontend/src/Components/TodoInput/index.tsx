import { KeyboardEvent, useEffect, useState } from "react";
import { Box, Stack, TextField, IconButton } from "@mui/material";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import CloseIcon from "@mui/icons-material/Close";
import { GeneratedTask } from "@/src/interface";

export default function TodoInput({
  task,
  handleChange,
  removeTask,
}: {
  task: GeneratedTask;
  handleChange: (
    index: number,
    value: string,
    todos: string[],
    setTodos: React.Dispatch<React.SetStateAction<string[]>>,
  ) => void;
  removeTask: (
    index: number,
    todos: string[],
    setTodos: React.Dispatch<React.SetStateAction<string[]>>,
  ) => void;
}) {
  const [todos, setTodos] = useState(task.todos?.length ? task.todos : [""]);
  useEffect(() => {
    console.log({ task });
    console.log({ todos });
  }, [todos]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>, index: number) => {
    if (e.key === "Enter") {
      e.preventDefault();
      setTodos([...todos, ""]);
    }
  };

  return (
    <Box
      sx={{
        border: "1px solid #757575",
        boxSizing: "border-box",
        padding: 2,
        borderRadius: 1,
        height: "65%",
        overflow: "auto",
      }}
    >
      <Stack spacing={1}>
        {todos.map((task, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <FiberManualRecordIcon sx={{ fontSize: 10, color: "#888" }} />

            <TextField
              variant="standard"
              fullWidth
              value={task}
              onChange={(e) =>
                handleChange(index, e.target.value, todos, setTodos)
              }
              onKeyDown={(e) => handleKeyDown(e, index)}
              placeholder="Type a task..."
            />

            {todos.length > 1 && (
              <IconButton
                size="small"
                onClick={() => removeTask(index, todos, setTodos)}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
