import {
  Box,
  Button,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Modal,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import SpinnerTimeInput from "../SpinnerTimeInput";
import TodoInput from "../TodoInput";
import { steps } from "@/src/constants";
import GenerateTaskStep from "./GenerateTaskStep";
import { mutationHooks } from "@/src/api/mutationHooks";
import ReviewAndEditTasks from "./ReviewAndEditTasks";
import { GeneratedTask } from "@/src/interface";

const AddTaskModal = ({
  onClose,
  isOpen,
  date,
}: {
  onClose: () => void;
  isOpen: boolean;
  date?: string;
}) => {
  const [activeState, setActiveState] = useState(0);
  const [tasks, setTasks] = useState<GeneratedTask[]>([]);
  const [prompt, setPrompt] = useState<string | null>(null);
  const { mutateAsync: extraTaskMutateAsync } =
    mutationHooks.useGenerateTasksMutation();
  const { mutateAsync: postTaskMutateAsync } =
    mutationHooks.usePostTasksMutation();
  const handleClickNext = async () => {
    if (prompt?.length) {
      const result = await extraTaskMutateAsync({ text: prompt, date: date });

      if (result && result.length) {
        setTasks(result);
      }
    }
    setActiveState(1);
  };
  const handleTaskSubmit = async () => {
    await postTaskMutateAsync({
      date,
      tasks,
    });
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
          width: "60%",
          bgcolor: "background.paper",
          boxShadow: 24,
          p: 3,
          borderRadius: 2,
        }}
      >
        <div className="mb-3">
          <Typography variant="h5">ADD TASK</Typography>
        </div>
        <Stepper
          activeStep={activeState}
          alternativeLabel
          sx={{ marginBottom: 2 }}
        >
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        {!activeState ? (
          <GenerateTaskStep
            onClose={onClose}
            prompt={prompt}
            setPrompt={setPrompt}
          />
        ) : (
          <ReviewAndEditTasks tasks={tasks} setTasks={setTasks} />
        )}

        {!activeState ? (
          <Button
            size="large"
            sx={{
              backgroundColor: "#ce93d8",
              marginRight: 2,
            }}
            onClick={handleClickNext}
          >
            Next
          </Button>
        ) : (
          <Button
            size="large"
            sx={{
              backgroundColor: "#ce93d8",
              marginRight: 2,
            }}
            onClick={handleTaskSubmit}
          >
            Add
          </Button>
        )}
        <Button
          size="large"
          sx={{
            backgroundColor: "#3b3b3b",
          }}
          onClick={onClose}
        >
          Cancel
        </Button>
      </Box>
    </Modal>
  );
};

export default AddTaskModal;
