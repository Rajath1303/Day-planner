export const getDuration = (startTime: string, endTime: string) => {
    const formatStartTime = startTime.split(":").slice(0, 2).join(":");
    const formatEndTime = endTime.split(":").slice(0, 2).join(":");
    return formatStartTime + " - " + formatEndTime;
  };