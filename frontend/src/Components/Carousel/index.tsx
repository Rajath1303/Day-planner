"use client";

import {
  ChangeEvent,
  MouseEvent,
  useCallback,
  useEffect,
  useState,
} from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  IconButton,
  Checkbox,
  Button,
} from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { queryHooks } from "@/src/api/queryHooks";
import { GetTaskRequestStatusEnum, TaskStatus } from "@/src/api/interfaces";
import TaskInfoModal from "../TaskInfoModal";
import { getDuration } from "@/src/utils";
import { mutationHooks } from "@/src/api/mutationHooks";
import CloseIcon from "@mui/icons-material/Close";
import PriorityDropdown from "@/src/PriorityDropdown";
import DeleteConfirmationModal from "../DeleteConfirmationModal";

export default function Carousel({
  status,
  date,
}: {
  status?: GetTaskRequestStatusEnum;
  date?: string;
}) {
  const [isTaskInfoModalOpen, setIsTaskInfoModalOpen] = useState(false);
  const [taskDeleteSelectedId, setTaskDeleteSelectedId] = useState<
    number | null
  >(null);
  const [isDeleteConfirmationModalOpen, setIsDeleteConfirmationModalOpen] =
    useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
  });
  const { mutateAsync: deleteTaskMutateAsync } =
    mutationHooks.useDeleteTaskByIdMutation();

  const scrollPrev = useCallback(() => {
    emblaApi && emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi && emblaApi.scrollNext();
  }, [emblaApi]);
  const { data, isLoading } = queryHooks.useGetTasksQuery({
    ...(status ? { status } : {}),
    ...(date ? { date } : {}),
  });
  const { mutateAsync } = mutationHooks.usePatchTaskStatusMutation();

  const handleTaskInfoModal = (index: number) => {
    setIsTaskInfoModalOpen(true);
    setSelectedTaskId(index);
  };
  const handleTaskInfoModalClose = () => {
    setIsTaskInfoModalOpen(false);
    setSelectedTaskId(null);
  };

  const handleTaskCheckBox = (
    e: ChangeEvent<HTMLInputElement, Element>,
    checked: boolean,
    index: number,
    taskId: number,
  ) => {
    e.preventDefault();
    const updatedStatus = checked ? TaskStatus.COMPLETED : TaskStatus.PENDING;
    mutateAsync({ taskId, status_name: updatedStatus });
  };

  const handleDeleteButtonClick = (
    e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>,
    taskId: number,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDeleteConfirmationModalOpen(true);
    setTaskDeleteSelectedId(taskId);
  };
  const handleOnConfirm = async () => {
    if (taskDeleteSelectedId)
      await deleteTaskMutateAsync({ taskId: taskDeleteSelectedId });
    setTaskDeleteSelectedId(null);
    setIsDeleteConfirmationModalOpen(false);
  };

  return (
    <>
      <Box
        sx={{
          position: "relative",
          py: 6,
        }}
      >
        <Box
          ref={emblaRef}
          sx={{
            overflow: "hidden",
            width: "80%",
            mx: "auto",
          }}
        >
          <Box sx={{ display: "flex", gap: 3 }}>
            {data?.map((item, index) => (
              <Card
                key={index}
                sx={{
                  minWidth: 300,
                  flex: "0 0 25%",
                  textAlign: "center",
                  p: 0,
                  borderRadius: 2,
                  ":hover": {
                    backgroundColor: "#424242",
                    cursor: "pointer",
                  },
                }}
                onClick={() => {
                  handleTaskInfoModal(item.id);
                }}
              >
                <div>
                  <Box
                    sx={{
                      backgroundColor: "#ce93d8",
                      color: "#000000",
                      borderEndEndRadius: 1,
                      display: "flex",
                      p: 1,
                      justifyContent: "space-between",
                      mb: 2,
                    }}
                  >
                    <Typography variant="h4">
                      {getDuration(item.start_time, item.end_time)}
                    </Typography>
                    <Button
                      onClick={(e) => handleDeleteButtonClick(e, item.id)}
                    >
                      <CloseIcon />
                    </Button>
                  </Box>

                  <Typography variant="h4">{item.title}</Typography>
                  <Box
                    sx={{
                      borderEndEndRadius: 1,
                      display: "flex",
                      p: 1,
                      justifyContent: "space-between",
                    }}
                  >
                    {/* <Typography variant="h5">{item.priority_name}</Typography> */}
                    <PriorityDropdown
                      priority={item.priority_name}
                      taskId={item.id}
                    />
                    <Checkbox
                      checked={item.status_name === "completed"}
                      color="secondary"
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e, checked) =>
                        handleTaskCheckBox(e, checked, index, item.id)
                      }
                    />
                  </Box>
                </div>
              </Card>
            ))}
          </Box>
        </Box>

        {/* Arrows */}
        <IconButton
          onClick={scrollPrev}
          sx={{
            position: "absolute",
            top: "50%",
            left: 20,
            transform: "translateY(-50%)",
            bgcolor: "black",
          }}
        >
          <ArrowBackIosNewIcon />
        </IconButton>

        <IconButton
          onClick={scrollNext}
          sx={{
            position: "absolute",
            top: "50%",
            right: 20,
            transform: "translateY(-50%)",
            bgcolor: "black",
          }}
        >
          <ArrowForwardIosIcon />
        </IconButton>
      </Box>
      {isTaskInfoModalOpen && selectedTaskId != null && data && (
        <TaskInfoModal
          isOpen={isTaskInfoModalOpen}
          onClose={handleTaskInfoModalClose}
          data={data.find((task) => task.id === selectedTaskId)!}
        />
      )}
      {isDeleteConfirmationModalOpen && (
        <DeleteConfirmationModal
          open={isDeleteConfirmationModalOpen}
          onClose={() => setIsDeleteConfirmationModalOpen(false)}
          onConfirm={handleOnConfirm}
        />
      )}
    </>
  );
}
