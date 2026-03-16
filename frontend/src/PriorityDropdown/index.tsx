import {
  FormControl,
  Select,
  MenuItem,
  Box,
  SelectChangeEvent,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import RemoveIcon from "@mui/icons-material/Remove";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { PriorityEnum } from "../api/interfaces";
import { ChangeEvent, useState } from "react";
import { mutationHooks } from "../api/mutationHooks";

export default function PriorityDropdown({
  priority,
  taskId,
}: {
  priority: PriorityEnum;
  taskId: number;
}) {
  const [value, setValue] = useState(priority);
  const { mutateAsync } = mutationHooks.usePatchTaskPriorityMutation();

  const getIcon = (val: string) => {
    switch (val) {
      case "high":
        return <KeyboardArrowUpIcon />;
      case "medium":
        return <RemoveIcon />;
      case "low":
        return <KeyboardArrowDownIcon />;
      default:
        return null;
    }
  };
  const handleChange = async (event: SelectChangeEvent<PriorityEnum>) => {
    event.preventDefault();
    const updatedPriority = event.target.value as PriorityEnum;

    const previousValue = value;

    setValue(updatedPriority);

    try {
      await mutateAsync({
        taskId,
        taskPrioirty: updatedPriority,
      });
    } catch (err) {
      setValue(previousValue);
    }
  };

  return (
    <FormControl
      sx={{ width: 100 }}
      size="small"
      onClick={(e) => e.stopPropagation()}
    >
      <Select
        value={value}
        onChange={handleChange}
        renderValue={(selected) => (
          <Box display="flex" justifyContent="center">
            {getIcon(selected)}
          </Box>
        )}
        sx={{
          borderRadius: 2,
          backgroundColor: "#424242",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#e0e0e0",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#1976d2",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#1976d2",
          },
        }}
      >
        <MenuItem value={PriorityEnum.HIGH}>High</MenuItem>
        <MenuItem value={PriorityEnum.MEDIUM}>Medium</MenuItem>
        <MenuItem value={PriorityEnum.LOW}>Low</MenuItem>
      </Select>
    </FormControl>
  );
}
