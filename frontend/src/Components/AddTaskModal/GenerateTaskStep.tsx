import { steps } from "@/src/constants";
import { Button, Step, StepLabel, Stepper, TextField } from "@mui/material";
import { ChangeEvent } from "react";

const GenerateTaskStep = ({
  onClose,
  prompt,
  setPrompt,
}: {
  onClose: () => void;
  prompt: string | null;
  setPrompt: React.Dispatch<React.SetStateAction<string | null>>;
}) => {
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement, Element>,
  ) => {
    setPrompt(e.target.value);
  };
  return (
    <div>
      <TextField
        fullWidth
        multiline
        minRows={6}
        maxRows={6}
        label="Enter your prompt"
        variant="outlined"
        value={prompt}
        onChange={handleChange}
        sx={{ marginBottom: 4 }}
      />
    </div>
  );
};

export default GenerateTaskStep;
