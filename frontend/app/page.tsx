"use client";
import AddIcon from "@mui/icons-material/Add";
import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import TitleBar from "@/src/Components/TitleBar";
import DateTitleDisplay from "@/src/Components/DateTitleDisplay";
import MainTabs from "@/src/Components/MainTabs";
import AddTaskModal from "@/src/Components/AddTaskModal";
import { mutationHooks } from "@/src/api/mutationHooks";
import AuthProvider from "@/src/Providers/AuthProvider.tsx";

export default function Home() {
  const [dateTitle, setDateTitle] = useState<null | {
    title: string;
    year: number;
    date: string;
  }>(null);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const { mutate } = mutationHooks.useGenerateTasksMutation();
  useEffect(() => {
    const today = new Date();

    const title = today.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    const localDate =
      today.getFullYear() +
      "-" +
      String(today.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(today.getDate()).padStart(2, "0");

    const year = today.getFullYear();

    const dateObject = {
      title,
      year,
      date: localDate,
    };
    console.log(dateObject);
    setDateTitle((prev) => ({ ...prev, ...dateObject }));
  }, []);

  const handleAddButonClick = () => {
    setIsAddTaskModalOpen(true);
  };
  const handleAddTaskClose = () => {
    setIsAddTaskModalOpen(false);
  };

  return (
    <AuthProvider>
      <TitleBar />
      <div className="flex justify-between mr-5 items-center">
        <DateTitleDisplay
          year={String(dateTitle?.year) || ""}
          date={dateTitle?.title || ""}
        />
        <Button
          size="large"
          color="primary"
          startIcon={<AddIcon />}
          onClick={handleAddButonClick}
        >
          Add
        </Button>
      </div>
      <MainTabs date={dateTitle?.date} />

      {isAddTaskModalOpen && (
        <AddTaskModal
          isOpen={isAddTaskModalOpen}
          onClose={handleAddTaskClose}
          date={dateTitle?.date}
        />
      )}
    </AuthProvider>
  );
}
