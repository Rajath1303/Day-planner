import { Tab, Tabs } from "@mui/material";
import React, { SyntheticEvent, useState } from "react";
import Carousel from "../Carousel";
import { GetTaskRequestStatusEnum } from "@/src/api/interfaces";

function TabPanel({
  children,
  value,
  index,
}: {
  children: React.ReactNode;
  value: number;
  index: number;
}) {
  return (
    <div hidden={value !== index}>
      {value === index && <div>{children}</div>}
    </div>
  );
}

const MainTabs = ({ date }: { date?: string }) => {
  const [value, setValue] = useState(0);
  const handleChange = (
    event: SyntheticEvent<Element, Event>,
    newValue: number,
  ) => {
    setValue(newValue);
  };
  return (
    <>
      <Tabs
        value={value}
        onChange={handleChange}
        textColor="primary"
        indicatorColor="secondary"
      >
        <Tab label="Upcoming" />
        <Tab label="All" />
        <Tab label="Completed" />
      </Tabs>

      <TabPanel value={value} index={0}>
        <Carousel status={GetTaskRequestStatusEnum.UPCOMING} />
      </TabPanel>

      <TabPanel value={value} index={1}>
        <Carousel date={date} />
      </TabPanel>

      <TabPanel value={value} index={2}>
        <Carousel status={GetTaskRequestStatusEnum.COMPLETED} date={date} />
      </TabPanel>
    </>
  );
};

export default MainTabs;
