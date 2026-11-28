// eslint-disable react-hooks/exhaustive-deps
// import { clockSeprator } from "@helperFunction";
import moment from "moment";
import { useEffect, useState } from "react";
import DatePicker from "react-multi-date-picker";
import TimePicker from "react-multi-date-picker/plugins/time_picker";

import { clockSeprator } from "@helperFunction";

function CustomTimePicker({
  value,
  format = "HH:mm",
  onChange,
  onBlur,
  customHandleOnChange,
  hideSeconds = false,
  touched = false,
  errorMsg = "",
  placeholder = "",
  // haveMinuteStep = true,
  minuteStep = 15,
}) {
  //#region ---------- State
  const [currentValue, setCurrentValue] = useState("00:00");
  const unifiedInputClasses = `
    w-full h-[41px]   p-3 text-right bg-background dark:bg-input/30 text-sm
    border-[1px] border-input  transition-colors duration-200 ease-in-out
    rounded-md placeholder:text-muted-foreground/80 placeholder:text-[13px] outline-none ring-0
  `;
  //#endregion

  //#region ---------- Hooks
  useEffect(() => {
    if (value) {
      setCurrentValue(clockSeprator(value));
    } else {
      //   var nowDate = new Date();
      setCurrentValue(null);
      //   ChangeHandler(nowDate);
    }
  }, [value]);
  //#endregion

  //#region ---------- Handler
  const handleDateChange = (date) => {
    let formattedTime = "";
    if (date && date.hour !== null && date.minute !== null) {
      const dateObj = new Date();
      dateObj.setHours(date.hour);
      dateObj.setMinutes(Math.round(date?.minute / minuteStep) * minuteStep);
      dateObj.setSeconds(hideSeconds ? 0 : date.second || 0);
      // console.log(
      //   "dateObj.toTimeString()",
      //   moment(moment(dateObj.toTimeString(), "HH:mm:ss"))?.format("HH:mm:ss")
      // );

      // استخراج رشته زمان (مثلاً 14:30)
      formattedTime = moment(
        moment(dateObj.toTimeString(), "HH:mm:ss"),
      )?.format("HH:mm:ss");
    }
    //  update rhf
    onChange(formattedTime);
    // run custom on change handler function
    if (customHandleOnChange) {
      customHandleOnChange(formattedTime);
    }
    // setCurrentValue(formattedTime);
  };
  //#endregion

  //#region ---------- JSX
  return (
    <>
      <DatePicker
        inputClass={`${unifiedInputClasses  } z-3`}
        // ${isError ? "border-red-500" : "border-gray-300"}
        disableDayPicker
        containerClassName="w-full"
        format={format}
        // value={currentValue}
        value={currentValue}
        onChange={handleDateChange}
        onBlur={onBlur}
        plugins={[<TimePicker hideSeconds={hideSeconds} mStep={minuteStep} />]}
        placeholder={placeholder}
      />
      {touched && errorMsg ? (
        <div className="text-danger text-end">{errorMsg}</div>
      ) : null}
    </>
  );
  //#endregion
}

export default CustomTimePicker;
