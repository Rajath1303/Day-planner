import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopTimeRangePicker } from "@mui/x-date-pickers-pro/DesktopTimeRangePicker";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { PickerRangeValue } from "@mui/x-date-pickers/internals";

dayjs.extend(customParseFormat);

export default function SpinnerTimeInput({
  initialStartTime,
  initialEndTime,
  handleTimePickerChange,
}: {
  initialStartTime: string;
  initialEndTime: string;
  handleTimePickerChange: (e: PickerRangeValue) => void;
}) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DesktopTimeRangePicker
        ampm={false}
        defaultValue={[
          dayjs(initialStartTime, "HH:mm"),
          dayjs(initialEndTime, "HH:mm"),
        ]}
        sx={{
          width: "100%",
          marginBottom: 1,
        }}
        slotProps={{
          popper: {
            sx: {
              "& .MuiMultiSectionDigitalClock-root": {
                maxHeight: 150,
              },
            },
          },
        }}
        value={[
          dayjs(initialStartTime, "HH:mm"),
          dayjs(initialEndTime, "HH:mm"),
        ]}
        onChange={handleTimePickerChange}
      />
    </LocalizationProvider>
  );
}
